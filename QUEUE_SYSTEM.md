# Image Generation Queue System

This document describes the comprehensive in-memory queue system implemented for the text-to-image generator in DreamApps2.

## Overview

The queue system provides efficient, scalable image generation processing with the following key features:

- **Priority-based job queuing** - Jobs are processed based on priority levels
- **Worker pool management** - Dynamically managed pool of workers for concurrent processing
- **Real-time job monitoring** - Track job status, progress, and completion
- **Automatic database integration** - Completed images are automatically saved to the database
- **Health monitoring** - System health checks and automatic recovery
- **Resource management** - Memory usage tracking and cleanup

## Architecture

### Core Components

1. **QueueManager** (`/lib/queue/QueueManager.ts`)
   - Central coordinator for all queue operations
   - Manages job lifecycle and worker assignment
   - Handles database integration and cleanup

2. **PriorityQueue** (`/lib/queue/PriorityQueue.ts`)
   - Priority-based job ordering
   - Efficient insertion and retrieval
   - Job status tracking and filtering

3. **WorkerPool** (`/lib/queue/WorkerPool.ts`)
   - Dynamic worker scaling (1-3 workers by default)
   - Health monitoring and worker recycling
   - Load balancing and resource optimization

4. **Worker** (`/lib/queue/Worker.ts`)
   - Individual job processing units
   - Integration with DreamFast pipeline
   - Timeout handling and error recovery

5. **Types** (`/lib/queue/types.ts`)
   - TypeScript interfaces and enums
   - Job status definitions and configuration types

## API Endpoints

### Image Generation
- `POST /api/generate-image` - Submit image generation job
  - Set `useQueue: true` to use queue system
  - Set `priority` for job prioritization (1-4)
  - Returns `jobId` for tracking

### Job Management
- `GET /api/jobs/[id]` - Get job status and result
- `DELETE /api/jobs/[id]` - Cancel a job
- `GET /api/queue/jobs` - List user's jobs with filtering

### Queue Monitoring
- `GET /api/queue/status` - Queue health and statistics
- `GET /api/queue/workers` - Worker pool information
- `GET /api/generate-image` - Service status including queue info

## Job Lifecycle

1. **Submission** - Job added to priority queue
2. **Queuing** - Job waits for available worker
3. **Processing** - Worker executes image generation
4. **Completion** - Result saved to database automatically
5. **Cleanup** - Old jobs removed after 24 hours

## Job Priorities

- `URGENT (4)` - Highest priority, processed first
- `HIGH (3)` - High priority
- `NORMAL (2)` - Default priority
- `LOW (1)` - Lowest priority

## Configuration

Default configuration in `/lib/queue/index.ts`:

```typescript
{
  maxQueueSize: 500,           // Maximum jobs in queue
  defaultPriority: NORMAL,     // Default job priority
  maxRetries: 3,              // Maximum retry attempts
  retryDelay: 5000,           // Delay between retries (ms)
  jobTimeout: 300000,         // Job timeout (5 minutes)
  cleanupInterval: 300000,    // Cleanup interval (5 minutes)
  persistJobs: false          // In-memory only
}
```

Worker pool configuration:
```typescript
{
  minWorkers: 1,              // Minimum active workers
  maxWorkers: 3,              // Maximum workers
  idleTimeout: 300000,        // Worker idle timeout (5 minutes)
  maxJobsPerWorker: 100,      // Jobs before worker recycling
  healthCheckInterval: 30000  // Health check interval (30 seconds)
}
```

## Usage Examples

### Frontend Integration

```typescript
// Submit job to queue
const response = await fetch('/api/generate-image', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    prompt: "A beautiful landscape",
    useQueue: true,
    priority: 2
  })
})

const { jobId } = await response.json()

// Poll for completion
const checkStatus = async () => {
  const statusResponse = await fetch(`/api/jobs/${jobId}`)
  const job = await statusResponse.json()
  
  if (job.status === 'completed') {
    // Use job.result.imagePath
  } else if (job.status === 'processing') {
    // Continue polling
    setTimeout(checkStatus, 2000)
  }
}
```

### Queue Monitoring

```typescript
// Get queue statistics
const response = await fetch('/api/queue/status')
const { stats, health } = await response.json()

console.log(`Queue size: ${stats.pendingJobs}`)
console.log(`Active workers: ${stats.activeWorkers}`)
console.log(`Healthy: ${health.healthy}`)
```

## Features

### Automatic Database Integration
- Completed jobs are automatically saved to the database
- No manual intervention required
- Handles file path conversion for web serving

### Health Monitoring
- Worker health checks every 30 seconds
- Automatic worker recycling for memory management
- Queue size monitoring and alerts

### Error Handling
- Automatic job retry with exponential backoff
- Worker timeout protection
- Graceful failure handling with user feedback

### Resource Management
- Memory usage tracking
- Automatic cleanup of old jobs
- Worker pool scaling based on demand

### Real-time Updates
- Job status polling
- Progress tracking
- Event-driven architecture

## Performance Benefits

1. **Concurrent Processing** - Multiple workers process jobs simultaneously
2. **Resource Optimization** - Dynamic worker scaling based on demand
3. **Priority Handling** - Important jobs processed first
4. **Memory Management** - Automatic cleanup and worker recycling
5. **Error Recovery** - Robust retry mechanisms and timeout handling

## Monitoring and Debugging

### Queue Statistics
- Total jobs processed
- Success/failure rates
- Average processing times
- Queue throughput (jobs per minute)

### Worker Metrics
- Active/idle worker counts
- Memory usage per worker
- Jobs processed per worker
- Worker health status

### System Health
- Overall system health status
- Issue identification and reporting
- Performance metrics and trends

## Future Enhancements

Potential improvements for the queue system:

1. **Persistent Storage** - Redis or database-backed queue
2. **Advanced Scheduling** - Cron-like job scheduling
3. **Batch Processing** - Multiple image generation in single job
4. **WebSocket Updates** - Real-time job status updates
5. **Queue Partitioning** - Separate queues for different job types
6. **Advanced Metrics** - Detailed analytics and reporting
7. **Job Dependencies** - Job chaining and dependencies
8. **Resource Limits** - Per-user job limits and quotas

## Integration Notes

The queue system is designed to work seamlessly with the existing DreamApps2 infrastructure:

- **Session Management** - Integrates with user sessions
- **Database Schema** - Uses existing `generatedImages` table
- **File Storage** - Works with current image storage system
- **API Consistency** - Maintains existing API contracts

The system is production-ready and provides significant improvements in:
- Concurrent request handling
- Resource utilization
- User experience
- System reliability
- Monitoring capabilities
