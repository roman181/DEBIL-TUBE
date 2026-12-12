import '@/lib/i18n'
import './global.css'

import { StatusBar } from 'expo-status-bar'
import { settings$ } from '@/states/settings'
import { AppState, Appearance, View, useColorScheme } from 'react-native'
import NouTubeViewModule from '@/modules/nou-tube-view'
import { useObserveEffect, useValue } from '@legendapp/state/react'
import { Slot } from 'expo-router'
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context'
import { useEffect } from 'react'
import { ui$ } from '@/states/ui'
import { nIf } from '@/lib/utils'
import { applyPalette, getDynamicPalette } from '@/lib/dynamic-palette'
import { dynamicPalette$ } from '@/lib/theme'
import { syncFeedNotificationTask } from '@/lib/feed-notifications'
import { useWindowControlsInsets } from '@/lib/hooks/useWindowControlsInsets'
import { Theme } from '@radix-ui/themes'
import '@radix-ui/themes/styles.css'

function RootLayoutContent() {
  const feedsEnabled = useValue(settings$.feedsEnabled)
  const feedNotificationsEnabled = useValue(settings$.feedNotificationsEnabled)
  useEffect(() => {
    const reconcile = () => {
      void syncFeedNotificationTask().catch((error) =>
        console.error('Feed background task registration failed:', error),
      )
    }
    reconcile()
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') reconcile()
    })
    return () => subscription.remove()
  }, [feedsEnabled, feedNotificationsEnabled])

  useObserveEffect(settings$.theme, ({ value }) => {
    Appearance.setColorScheme?.(value ?? 'unspecified')
  })

  const dynamicColor = useValue(settings$.dynamicColor)
  useEffect(() => {
    const update = () => {
      const palette = dynamicColor ? getDynamicPalette() : null
      if (JSON.stringify(palette) !== JSON.stringify(dynamicPalette$.peek())) {
        dynamicPalette$.set(palette)
        applyPalette(palette)
      }
    }
    update()
    // The wallpaper may have changed while the app was in the background.
    const sub = AppState.addEventListener('change', (state) => state === 'active' && update())
    return () => sub.remove()
  }, [dynamicColor])

  useEffect(() => {
    return () => {
      ;(NouTubeViewModule as any).exit?.()
    }
  }, [])

  const insets = useSafeAreaInsets()
  const colorScheme = useColorScheme()
  const isDark = colorScheme !== 'light'
  const pictureInPicture = useValue(ui$.pictureInPicture)
  const headerPosition = useValue(settings$.headerPosition)
  const windowControls = useWindowControlsInsets()
  // With the toolbar at the top, NouHeader moves its buttons right of the
  // iPadOS window controls; otherwise the page itself has to start below them.
  const topInset = insets.top + (headerPosition === 'top' ? 0 : windowControls.top)

  return (
    <View
      className="flex-1"
      style={{
        backgroundColor: isDark ? '#09040D' : '#FFF7FB',
        paddingLeft: pictureInPicture ? 0 : insets.left,
        paddingRight: pictureInPicture ? 0 : insets.right,
      }}
    >
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {nIf(
        !pictureInPicture,
        <View style={{ height: topInset, zIndex: 10, backgroundColor: isDark ? '#09040D' : '#FFF7FB' }} />,
      )}
      <Slot />
      {nIf(
        !pictureInPicture,
        <View style={{ height: insets.bottom, backgroundColor: isDark ? '#09040D' : '#FFF7FB' }} />,
      )}
    </View>
  )
}

export default function RootLayout() {
  const colorScheme = useColorScheme()
  return (
    <Theme
      appearance={colorScheme === 'dark' ? 'dark' : 'light'}
      accentColor="pink"
      grayColor="slate"
      style={{ display: 'flex', flex: 1, flexDirection: 'column', minHeight: '100vh' }}
    >
      <SafeAreaProvider>
        <RootLayoutContent />
      </SafeAreaProvider>
    </Theme>
  )
}
