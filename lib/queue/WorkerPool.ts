import { EventEmitter } from 'events'
import { Worker } from './Worker'
import { WorkerPoolConfig, JobEvent } from './types'

export class WorkerPool extends EventEmitter {
  private workers: Map<string, Worker> = new Map()
  private config: WorkerPoolConfig
  private isRunning: boolean = false
  private healthCheckInterval?: NodeJS.Timeout
  private scalingInterval?: NodeJS.Timeout

  constructor(config: Partial<WorkerPoolConfig> = {}) {
    super()

    this.config = {
      minWorkers: config.minWorkers || 1,
      maxWorkers: config.maxWorkers || 3,
      idleTimeout: config.idleTimeout || 300000, // 5 minutes
      maxJobsPerWorker: config.maxJobsPerWorker || 100,
      healthCheckInterval: config.healthCheckInterval || 30000 // 30 seconds
    }
  }

  /**
   * Start the worker pool
   */
  async start(): Promise<void> {
    if (this.isRunning) return

    this.isRunning = true
    console.log(`🏭 Starting Worker Pool (min: ${this.config.minWorkers}, max: ${this.config.maxWorkers})`)

    // Start minimum number of workers
    for (let i = 0; i < this.config.minWorkers; i++) {
      await this.createWorker()
    }

    // Start health check and scaling intervals
    this.startHealthCheck()
    this.startAutoScaling()

    console.log(`✅ Worker Pool started with ${this.workers.size} workers`)
  }

  /**
   * Stop the worker pool
   */
  async stop(): Promise<void> {
    if (!this.isRunning) return

    this.isRunning = false
    console.log('🛑 Stopping Worker Pool...')

    // Clear intervals
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval)
    }
    if (this.scalingInterval) {
      clearInterval(this.scalingInterval)
    }

    // Stop all workers
    const stopPromises = Array.from(this.workers.values()).map(worker => {
      return new Promise<void>((resolve) => {
        worker.stop()
        resolve()
      })
    })

    await Promise.all(stopPromises)
    this.workers.clear()

    console.log('✅ Worker Pool stopped')
  }

  /**
   * Create a new worker
   */
  private async createWorker(): Promise<Worker> {
    if (this.workers.size >= this.config.maxWorkers) {
      throw new Error('Maximum number of workers reached')
    }

    const workerId = this.generateWorkerId()
    const worker = new Worker(workerId)

    // Forward worker events
    worker.on('worker.started', (event) => this.emit('worker.started', event))
    worker.on('worker.stopped', (event) => this.emit('worker.stopped', event))
    worker.on('worker.idle', (event) => this.emit('worker.idle', event))
    worker.on('worker.busy', (event) => this.emit('worker.busy', event))
    worker.on('job.started', (event) => this.emit('job.started', event))
    worker.on('job.progress', (event) => this.emit('job.progress', event))
    worker.on('job.completed', (event) => this.emit('job.completed', event))
    worker.on('job.failed', (event) => this.emit('job.failed', event))
    worker.on('job.cancelled', (event) => this.emit('job.cancelled', event))

    this.workers.set(workerId, worker)
    worker.start()

    console.log(`👷 Created worker ${workerId} (total: ${this.workers.size})`)
    return worker
  }

  /**
   * Remove a worker
   */
  private async removeWorker(workerId: string): Promise<void> {
    const worker = this.workers.get(workerId)
    if (!worker) return

    console.log(`🗑️ Removing worker ${workerId}`)

    worker.stop()
    this.workers.delete(workerId)

    console.log(`Worker ${workerId} removed (remaining: ${this.workers.size})`)
  }

  /**
   * Get an available worker
   */
  getAvailableWorker(): Worker | null {
    for (const worker of this.workers.values()) {
      if (worker.isAvailable()) {
        return worker
      }
    }
    return null
  }

  /**
   * Get worker by job ID
   */
  getWorkerByJobId(jobId: string): Worker | null {
    for (const worker of this.workers.values()) {
      const currentJob = worker.getCurrentJob()
      if (currentJob && currentJob.id === jobId) {
        return worker
      }
    }
    return null
  }

  /**
   * Get all workers
   */
  getAllWorkers(): Worker[] {
    return Array.from(this.workers.values())
  }

  /**
   * Get worker by ID
   */
  getWorker(workerId: string): Worker | null {
    return this.workers.get(workerId) || null
  }

  /**
   * Get worker pool statistics
   */
  getStats() {
    const workers = Array.from(this.workers.values())
    const activeWorkers = workers.filter(w => !w.isAvailable()).length
    const idleWorkers = workers.filter(w => w.isAvailable()).length

    const totalJobsProcessed = workers.reduce((sum, w) => sum + w.getStats().totalJobsProcessed, 0)
    const totalSuccessfulJobs = workers.reduce((sum, w) => sum + w.getStats().totalSuccessfulJobs, 0)
    const totalFailedJobs = workers.reduce((sum, w) => sum + w.getStats().totalFailedJobs, 0)

    const averageProcessingTime = workers.length > 0 
      ? workers.reduce((sum, w) => sum + w.getStats().averageProcessingTime, 0) / workers.length
      : 0

    const totalMemoryUsage = workers.reduce((sum, w) => sum + w.getStats().memoryUsage, 0)

    return {
      totalWorkers: this.workers.size,
      activeWorkers,
      idleWorkers,
      totalJobsProcessed,
      totalSuccessfulJobs,
      totalFailedJobs,
      averageProcessingTime,
      totalMemoryUsage,
      successRate: totalJobsProcessed > 0 ? (totalSuccessfulJobs / totalJobsProcessed) * 100 : 0
    }
  }

  /**
   * Scale up the worker pool
   */
  async scaleUp(count: number = 1): Promise<number> {
    const currentSize = this.workers.size
    const maxPossible = this.config.maxWorkers - currentSize
    const actualCount = Math.min(count, maxPossible)

    console.log(`📈 Scaling up worker pool by ${actualCount} workers`)

    const promises = []
    for (let i = 0; i < actualCount; i++) {
      promises.push(this.createWorker())
    }

    await Promise.all(promises)
    return actualCount
  }

  /**
   * Scale down the worker pool
   */
  async scaleDown(count: number = 1): Promise<number> {
    const currentSize = this.workers.size
    const minRequired = this.config.minWorkers
    const maxPossible = currentSize - minRequired
    const actualCount = Math.min(count, maxPossible)

    if (actualCount <= 0) return 0

    console.log(`📉 Scaling down worker pool by ${actualCount} workers`)

    // Find idle workers to remove
    const idleWorkers = Array.from(this.workers.values())
      .filter(worker => worker.isAvailable())
      .slice(0, actualCount)

    const promises = idleWorkers.map(worker => this.removeWorker(worker.id))
    await Promise.all(promises)

    return idleWorkers.length
  }

  /**
   * Auto-scale based on demand
   */
  private autoScale(): void {
    if (!this.isRunning) return

    const stats = this.getStats()
    const currentSize = this.workers.size
    const idleWorkers = stats.idleWorkers
    const activeWorkers = stats.activeWorkers

    // Scale up if all workers are busy and we're below max
    if (idleWorkers === 0 && currentSize < this.config.maxWorkers) {
      console.log('🔥 All workers busy, scaling up')
      this.scaleUp(1)
    }
    // Scale down if too many idle workers and we're above min
    else if (idleWorkers > 1 && currentSize > this.config.minWorkers) {
      // Check if workers have been idle for a while
      const longIdleWorkers = Array.from(this.workers.values()).filter(worker => {
        if (!worker.isAvailable()) return false
        const stats = worker.getStats()
        const idleTime = Date.now() - stats.lastActiveAt.getTime()
        return idleTime > this.config.idleTimeout
      })

      if (longIdleWorkers.length > 0) {
        console.log(`💤 Found ${longIdleWorkers.length} long-idle workers, scaling down`)
        this.scaleDown(Math.min(longIdleWorkers.length, idleWorkers - 1))
      }
    }
  }

  /**
   * Start health check monitoring
   */
  private startHealthCheck(): void {
    this.healthCheckInterval = setInterval(() => {
      this.performHealthCheck()
    }, this.config.healthCheckInterval)
  }

  /**
   * Start auto-scaling monitoring
   */
  private startAutoScaling(): void {
    this.scalingInterval = setInterval(() => {
      this.autoScale()
    }, 60000) // Check every minute
  }

  /**
   * Perform health check on all workers
   */
  private performHealthCheck(): void {
    const unhealthyWorkers: string[] = []

    for (const [workerId, worker] of this.workers.entries()) {
      const health = worker.getHealth()
      if (!health.healthy) {
        console.warn(`⚠️ Unhealthy worker ${workerId}: ${health.issues.join(', ')}`)
        unhealthyWorkers.push(workerId)
      }

      // Check if worker has processed too many jobs
      const stats = worker.getStats()
      if (stats.totalJobsProcessed >= this.config.maxJobsPerWorker) {
        console.log(`🔄 Worker ${workerId} has processed ${stats.totalJobsProcessed} jobs, recycling`)
        unhealthyWorkers.push(workerId)
      }
    }

    // Replace unhealthy workers
    unhealthyWorkers.forEach(async (workerId) => {
      const worker = this.workers.get(workerId)
      if (worker && worker.isAvailable()) {
        await this.removeWorker(workerId)
        if (this.workers.size < this.config.minWorkers) {
          await this.createWorker()
        }
      }
    })
  }

  /**
   * Generate unique worker ID
   */
  private generateWorkerId(): string {
    return `worker_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`
  }

  /**
   * Get worker pool health status
   */
  getHealth(): { healthy: boolean; issues: string[] } {
    const issues: string[] = []
    
    if (!this.isRunning) {
      issues.push('Worker pool is not running')
    }
    
    if (this.workers.size < this.config.minWorkers) {
      issues.push(`Not enough workers: ${this.workers.size}/${this.config.minWorkers}`)
    }
    
    const stats = this.getStats()
    if (stats.successRate < 80 && stats.totalJobsProcessed > 10) {
      issues.push(`Low success rate: ${stats.successRate.toFixed(1)}%`)
    }
    
    if (stats.totalMemoryUsage > 2000) { // More than 2GB total
      issues.push(`High memory usage: ${stats.totalMemoryUsage}MB`)
    }
    
    // Check individual worker health
    let unhealthyWorkerCount = 0
    for (const worker of this.workers.values()) {
      const health = worker.getHealth()
      if (!health.healthy) {
        unhealthyWorkerCount++
      }
    }
    
    if (unhealthyWorkerCount > 0) {
      issues.push(`${unhealthyWorkerCount} unhealthy workers`)
    }
    
    return {
      healthy: issues.length === 0,
      issues
    }
  }

  /**
   * Get detailed worker information
   */
  getWorkerDetails(): Array<{
    id: string
    isAvailable: boolean
    currentJobId?: string
    stats: any
    health: any
  }> {
    return Array.from(this.workers.values()).map(worker => ({
      id: worker.id,
      isAvailable: worker.isAvailable(),
      currentJobId: worker.getCurrentJob()?.id,
      stats: worker.getStats(),
      health: worker.getHealth()
    }))
  }

  /**
   * Force restart a worker
   */
  async restartWorker(workerId: string): Promise<boolean> {
    const worker = this.workers.get(workerId)
    if (!worker) return false

    console.log(`🔄 Restarting worker ${workerId}`)
    
    // Only restart if worker is available (not processing a job)
    if (!worker.isAvailable()) {
      console.warn(`Cannot restart worker ${workerId} - currently processing a job`)
      return false
    }

    worker.stop()
    worker.start()
    
    return true
  }

  /**
   * Get load balancing information
   */
  getLoadBalancing() {
    const workers = Array.from(this.workers.values())
    const workersInfo = workers.map(worker => {
      const stats = worker.getStats()
      return {
        id: worker.id,
        isAvailable: worker.isAvailable(),
        jobsProcessed: stats.totalJobsProcessed,
        averageTime: stats.averageProcessingTime,
        memoryUsage: stats.memoryUsage,
        load: worker.isAvailable() ? 0 : 1
      }
    })

    const totalLoad = workersInfo.reduce((sum, w) => sum + w.load, 0)
    const averageLoad = workers.length > 0 ? totalLoad / workers.length : 0

    return {
      workers: workersInfo,
      totalLoad,
      averageLoad,
      utilizationRate: (totalLoad / this.config.maxWorkers) * 100
    }
  }
}
