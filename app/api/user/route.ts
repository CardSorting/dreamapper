import { NextResponse } from 'next/server'
import { currentUser, userDownloads, userPurchases, userNotifications } from '@/lib/userData'

export async function GET() {
  try {
    return NextResponse.json({
      user: currentUser,
      downloads: userDownloads,
      purchases: userPurchases,
      notifications: userNotifications
    })
  } catch (error) {
    console.error('Error fetching user data:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
