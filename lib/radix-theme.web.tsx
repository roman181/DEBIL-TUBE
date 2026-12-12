import '@radix-ui/themes/styles.css'
import { Theme } from '@radix-ui/themes'
import { useColorScheme } from 'react-native'
import type { PropsWithChildren } from 'react'

export function RadixTheme({ children }: PropsWithChildren) {
  const colorScheme = useColorScheme()
  return <Theme appearance={colorScheme === 'dark' ? 'dark' : 'light'}>{children}</Theme>
}
