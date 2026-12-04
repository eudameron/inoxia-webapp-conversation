import type { NextRequest } from 'next/server'
import { ChatClient } from 'dify-client'
import { v4 } from 'uuid'
import { APP_INFO } from '@/config'

const readEnv = (name: string) => process.env[name]?.trim() || ''

export const getAppId = () => readEnv('NEXT_PUBLIC_APP_ID')

export const getClient = () => {
  const apiKey = readEnv('DIFY_API_KEY') || readEnv('NEXT_PUBLIC_APP_KEY')
  const apiUrl = readEnv('DIFY_API_URL') || readEnv('NEXT_PUBLIC_API_URL')
  return new ChatClient(apiKey, apiUrl || undefined)
}

export const getInfo = (request: NextRequest) => {
  const sessionId = request.cookies.get('session_id')?.value || v4()
  const user = `user_${getAppId()}:${sessionId}`
  return {
    sessionId,
    user,
  }
}

export const setSession = (sessionId: string) => {
  if (APP_INFO.disable_session_same_site)
  { return { 'Set-Cookie': `session_id=${sessionId}; SameSite=None; Secure` } }

  return { 'Set-Cookie': `session_id=${sessionId}` }
}
