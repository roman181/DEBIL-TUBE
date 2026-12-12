import type { MainClient } from './main-client'

function noOpResult(name: string): unknown {
  switch (name) {
    case 'getDownloadsPath':
    case 'selectFolder':
      return null
    case 'getDiscordStatus':
      return { connected: false }
    case 'checkForUpdate':
      return { updateAvailable: false }
    case 'fetchFeed':
      return { ok: false, status: 503, text: '' }
    case 'listFormats':
      return []
    default:
      return undefined
  }
}

export const mainClient = new Proxy({} as MainClient, {
  get(_target, name) {
    if (typeof name !== 'string') return undefined
    return async (..._args: any[]) => noOpResult(name)
  },
})
