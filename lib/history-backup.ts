import { history$, type History } from '@/states/history'

export interface HistoryBackup {
  app: 'DEBIL-TUBE'
  type: 'history-backup'
  version: 1
  exportedAt: string
  history: History[]
}

export function exportHistoryJson(): string {
  const backup: HistoryBackup = {
    app: 'DEBIL-TUBE',
    type: 'history-backup',
    version: 1,
    exportedAt: new Date().toISOString(),
    history: history$.bookmarks.get(),
  }
  return JSON.stringify(backup, null, 2)
}

export function historyBackupFilename(): string {
  return `DEBIL-TUBE_verlauf_${Date.now()}.json`
}

export function parseHistoryBackup(text: string): History[] {
  const data = JSON.parse(text)
  const entries = Array.isArray(data) ? data : data?.history
  if (!Array.isArray(entries)) {
    throw new Error('Keine Verlaufsliste in der JSON-Datei gefunden')
  }
  return entries
    .filter((x) => x && typeof x.videoId === 'string' && typeof x.url === 'string')
    .map((x) => ({
      id: typeof x.id === 'string' && x.id ? x.id : `${x.videoId}-${x.updatedAt || Date.now()}`,
      videoId: x.videoId,
      url: x.url,
      title: typeof x.title === 'string' ? x.title : '',
      thumbnail: typeof x.thumbnail === 'string' ? x.thumbnail : undefined,
      duration: typeof x.duration === 'number' ? x.duration : 0,
      current: typeof x.current === 'number' ? x.current : 0,
      updatedAt: typeof x.updatedAt === 'number' ? x.updatedAt : Date.now(),
    }))
}

export function importHistoryJson(text: string): number {
  const entries = parseHistoryBackup(text)
  history$.restoreHistory(entries)
  return entries.length
}
