import { GenerationJob, JobStatus, WorkerStats, JobEvent } from './types'
import { dreamfastBridge } from '../dreamfastBridge'
import { EventEmitter } from 'events'

export class Worker extends EventEmitter {
  public readonly id: string
  private isActive: boolean = false
  private currentJob: GenerationJob | null = null
  private stats: WorkerStats
  private healthCheckInterval?: NodeJS.Timeout
  private jobTimeout?: NodeJS.Timeout

  constructor(id: string) {
    super()
    this.id = id
    this.stats = {
      id,
      isActive: false,
      totalJobsProcessed: 0,
      totalSuccessfulJobs: 0,
      totalFailedJobs: 0,
      averageProcessingTime: 0,
      memoryUsage: 0,
      lastActiveAt: new Date(),
      createdAt: new Date()
    }

    // Start health monitoring
    this.startHealthCheck()
  }

  /**
   * Start the worker
   */
  start(): void {
    if (this.isActive) return

    this.isActive = true
    this.stats.isActive = true
    this.stats.lastActiveAt = new Date()

    this.emit('worker.started', {
      type: 'worker.started',
      workerId: this.id,
      timestamp: new Date()
    } as JobEvent)

    console.log(`🚀 Worker ${this.id} started`)
  }

  /**
   * Stop the worker
   */
  stop(): void {
    if (!this.isActive) return

    this.isActive = false
    this.stats.isActive = false

    // Cancel current job if any
    if (this.currentJob) {
      this.cancelCurrentJob('Worker stopped')
    }

    // Clear timeouts
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval)
    }
    if (this.jobTimeout) {
      clearTimeout(this.jobTimeout)
    }

    this.emit('worker.stopped', {
      type: 'worker.stopped',
      workerId: this.id,
      timestamp: new Date()
    } as JobEvent)

    console.log(`🛑 Worker ${this.id} stopped`)
  }

  /**
   * Process a job
   */
  async processJob(job: GenerationJob): Promise<void> {
    if (!this.isActive) {
      throw new Error('Worker is not active')
    }

    if (this.currentJob) {
      throw new Error('Worker is already processing a job')
    }

    this.currentJob = job
    job.status = JobStatus.PROCESSING
    job.metadata.startedAt = new Date()

    const startTime = Date.now()

    this.emit('worker.busy', {
      type: 'worker.busy',
      workerId: this.id,
      jobId: job.id,
      timestamp: new Date()
    } as JobEvent)

    this.emit('job.started', {
      type: 'job.started',
      workerId: this.id,
      jobId: job.id,
      timestamp: new Date()
    } as JobEvent)

    // Set job timeout
    const timeoutMs = 300000 // 5 minutes
    this.jobTimeout = setTimeout(() => {
      this.cancelCurrentJob('Job timeout')
    }, timeoutMs)

    try {
      console.log(`🎨 Worker ${this.id} starting job ${job.id}`)
      console.log(`📝 Prompt: ${job.params.prompt}`)

      // Process the job using DreamFast bridge
      const result = await dreamfastBridge.generateImage({
        prompt: job.params.prompt,
        negativePrompt: job.params.negativePrompt,
        width: job.params.width || 512,
        height: job.params.height || 512,
        samplingMethod: job.params.samplingMethod || 'Euler a',
        samplingSteps: job.params.samplingSteps || 20,
        cfgScale: job.params.cfgScale || 7,
        seed: job.params.seed
      })

      const processingTime = Date.now() - startTime

      if (result.success) {
        // Job completed successfully
        job.status = JobStatus.COMPLETED
        job.result = result
        job.metadata.completedAt = new Date()
        job.metadata.actualDuration = processingTime

        this.stats.totalSuccessfulJobs++
        this.updateAverageProcessingTime(processingTime)

        this.emit('job.completed', {
          type: 'job.completed',
          workerId: this.id,
          jobId: job.id,
          data: result,
          timestamp: new Date()
        } as JobEvent)

        console.log(`✅ Worker ${this.id} completed job ${job.id} in ${processingTime}ms`)

        // Call completion callback if provided
        if (job.onComplete) {
          job.onComplete(result)
        }
      } else {
        throw new Error(result.error || 'Generation failed')
      }

    } catch (error) {
      const processingTime = Date.now() - startTime
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'

      console.error(`❌ Worker ${this.id} failed job ${job.id}:`, errorMessage)

      job.status = JobStatus.FAILED
      job.result = {
        success: false,
        error: errorMessage
      }
      job.metadata.completedAt = new Date()
      job.metadata.actualDuration = processingTime

      this.stats.totalFailedJobs++
      this.updateAverageProcessingTime(processingTime)

      this.emit('job.failed', {
        type: 'job.failed',
        workerId: this.id,
        jobId: job.id,
        data: { error: errorMessage },
        timestamp: new Date()
      } as JobEvent)

      // Call error callback if provided
      if (job.onError) {
        job.onError(error instanceof Error ? error : new Error(errorMessage))
      }

    } finally {
      // Clean up
      this.currentJob = null
      this.stats.totalJobsProcessed++
      this.stats.lastActiveAt = new Date()

      if (this.jobTimeout) {
        clearTimeout(this.jobTimeout)
        this.jobTimeout = undefined
      }

      this.emit('worker.idle', {
        type: 'worker.idle',
        workerId: this.id,
        timestamp: new Date()
      } as JobEvent)
    }
  }

  /**
   * Cancel the current job
   */
  private cancelCurrentJob(reason: string): void {
    if (!this.currentJob) return

    console.log(`🚫 Worker ${this.id} cancelling job ${this.currentJob.id}: ${reason}`)

    this.currentJob.status = JobStatus.CANCELLED
    this.currentJob.result = {
      success: false,
      error: `Job cancelled: ${reason}`
    }
    this.currentJob.metadata.completedAt = new Date()

    this.emit('job.cancelled', {
      type: 'job.cancelled',
      workerId: this.id,
      jobId: this.currentJob.id,
      data: { reason },
      timestamp: new Date()
    } as JobEvent)

    this.currentJob = null
  }

  /**
   * Check if worker is available for work
   */
  isAvailable(): boolean {
    return this.isActive && this.currentJob === null
  }

  /**
   * Get current job
   */
  getCurrentJob(): GenerationJob | null {
    return this.currentJob
  }

  /**
   * Get worker statistics
   */
  getStats(): WorkerStats {
    this.updateMemoryUsage()
    return { ...this.stats }
  }

  /**
   * Update average processing time
   */
  private updateAverageProcessingTime(newTime: number): void {
    const totalJobs = this.stats.totalJobsProcessed
    if (totalJobs === 0) {
      this.stats.averageProcessingTime = newTime
    } else {
      this.stats.averageProcessingTime = 
        (this.stats.averageProcessingTime * totalJobs + newTime) / (totalJobs + 1)
    }
  }

  /**
   * Update memory usage stats
   */
  private updateMemoryUsage(): void {
    if (typeof process !== 'undefined' && process.memoryUsage) {
      const memUsage = process.memoryUsage()
      this.stats.memoryUsage = Math.round(memUsage.heapUsed / 1024 / 1024) // MB
    }
  }

  /**
   * Start health check monitoring
   */
  private startHealthCheck(): void {
    this.healthCheckInterval = setInterval(() => {
      this.updateMemoryUsage()
      
      // Check for stuck jobs (processing for too long)
      if (this.currentJob && this.currentJob.metadata.startedAt) {
        const processingTime = Date.now() - this.currentJob.metadata.startedAt.getTime()
        const maxProcessingTime = 600000 // 10 minutes
        
        if (processingTime > maxProcessingTime) {
          console.warn(`⚠️ Worker ${this.id} has been processing job ${this.currentJob.id} for ${processingTime}ms`)
          this.cancelCurrentJob('Job stuck - exceeded maximum processing time')
        }
      }
    }, 30000) // Check every 30 seconds
  }

  /**
   * Reset worker statistics
   */
  resetStats(): void {
    this.stats.totalJobsProcessed = 0
    this.stats.totalSuccessfulJobs = 0
    this.stats.totalFailedJobs = 0
    this.stats.averageProcessingTime = 0
    this.stats.createdAt = new Date()
  }

  /**
   * Get worker health status
   */
  getHealth(): { healthy: boolean; issues: string[] } {
    const issues: string[] = []
    
    if (!this.isActive) {
      issues.push('Worker is not active')
    }
    
    if (this.stats.memoryUsage > 1000) { // More than 1GB
      issues.push(`High memory usage: ${this.stats.memoryUsage}MB`)
    }
    
    const timeSinceLastActivity = Date.now() - this.stats.lastActiveAt.getTime()
    if (timeSinceLastActivity > 300000) { // 5 minutes
      issues.push('Worker has been inactive for too long')
    }
    
    return {
      healthy: issues.length === 0,
      issues
    }
  }
}
