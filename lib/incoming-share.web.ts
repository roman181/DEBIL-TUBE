import type { UseIncomingShareResult } from 'expo-sharing'

const empty: UseIncomingShareResult = {
  sharedPayloads: [],
  resolvedSharedPayloads: [],
  isResolving: false,
  error: null,
  clearSharedPayloads: () => {},
  refreshSharePayloads: async () => {},
}

export function useIncomingShare(): UseIncomingShareResult {
  return empty
}
