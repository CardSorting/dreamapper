// Re-export session management functions for compatibility
export {
  getCurrentSession,
  getCurrentUser,
  createSession,
  createUser,
  getOrCreateDefaultUser,
  initializeLocalSession,
  type LocalUser as User,
  type LocalSession as Session,
} from './session'

// Legacy compatibility functions
export async function getServerSession() {
  const { getCurrentSession } = await import('./session')
  return getCurrentSession()
}
