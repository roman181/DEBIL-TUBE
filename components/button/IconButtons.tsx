import { colors } from '@/lib/colors'
import AntDesign from '@react-native-vector-icons/ant-design'
import MaterialIcons from '@react-native-vector-icons/material-icons'
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons'
import { type ComponentProps, type ElementType } from 'react'
import { Pressable, useColorScheme } from 'react-native'
import { useTwColor } from '@/lib/theme'

type IconButtonProps<T extends ElementType> = Omit<ComponentProps<T>, 'style' | 'onPress'> & Omit<ComponentProps<typeof Pressable>, 'children'>

export const AntButton = ({ color, name, size = 24, style, ...props }: IconButtonProps<typeof AntDesign>) => {
  const tw = useTwColor()
  const colorScheme = useColorScheme()
  const isDark = colorScheme !== 'light'

  return (
    <Pressable
      className="h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100/80 dark:bg-indigo-500/[0.10] border border-indigo-200/70 dark:border-indigo-400/20 active:bg-indigo-200 dark:active:bg-indigo-500/[0.22]"
      style={(state) => (typeof style === 'function' ? style(state) : style)}
      {...props}
    >
      <AntDesign name={name} size={size} color={color ?? (isDark ? tw(colors.icon) : tw(colors.iconLightStrong))} />
    </Pressable>
  )
}

export const MaterialButton = ({ color, name, size = 24, style, ...props }: IconButtonProps<typeof MaterialIcons>) => {
  const tw = useTwColor()
  const colorScheme = useColorScheme()
  const isDark = colorScheme !== 'light'

  return (
    <Pressable
      className="h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100/80 dark:bg-indigo-500/[0.10] border border-indigo-200/70 dark:border-indigo-400/20 active:bg-indigo-200 dark:active:bg-indigo-500/[0.22]"
      style={(state) => (typeof style === 'function' ? style(state) : style)}
      {...props}
    >
      <MaterialIcons name={name} size={size} color={color ?? (isDark ? tw(colors.icon) : tw(colors.iconLightStrong))} />
    </Pressable>
  )
}

export const MaterialCommunityButton = ({ color, name, size = 24, style, ...props }: IconButtonProps<typeof MaterialCommunityIcons>) => {
  const tw = useTwColor()
  const colorScheme = useColorScheme()
  const isDark = colorScheme !== 'light'

  return (
    <Pressable
      className="h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100/80 dark:bg-indigo-500/[0.10] border border-indigo-200/70 dark:border-indigo-400/20 active:bg-indigo-200 dark:active:bg-indigo-500/[0.22]"
      style={(state) => (typeof style === 'function' ? style(state) : style)}
      {...props}
    >
      <MaterialCommunityIcons name={name} size={size} color={color ?? (isDark ? tw(colors.icon) : tw(colors.iconLightStrong))} />
    </Pressable>
  )
}
