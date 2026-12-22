import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
  const timestamp = new Date().toISOString()
  let dbStatus: 'ok' | 'error' = 'error'
  let authStatus: 'ok' | 'error' = 'error'

  try {
    await prisma.$queryRaw`SELECT 1`
    dbStatus = 'ok'
  } catch (err) {
    console.warn('Health check DB error:', err instanceof Error ? err.message.split('\n').pop() : err)
  }

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (supabaseUrl && supabaseKey) {
      const res = await fetch(`${supabaseUrl}/auth/v1/health`, {
        headers: { apikey: supabaseKey },
        cache: 'no-store',
      })
      if (res.ok) {
        authStatus = 'ok'
      }
    }
  } catch (err) {
    console.warn('Health check Auth error:', err instanceof Error ? err.message : err)
  }

  const ok = dbStatus === 'ok' && authStatus === 'ok'
  return NextResponse.json(
    { ok, db: dbStatus, auth: authStatus, timestamp },
    { status: ok ? 200 : 503 }
  )
}
