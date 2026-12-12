import * as React from 'react'
import { NouTubeViewProps } from './NouTubeView.types'

type WebviewListener = (event: any) => void

export default React.forwardRef<any, NouTubeViewProps>(function NouTubeView(props, ref) {
  const [destination, setDestination] = React.useState(props.src || 'https://www.youtube.com/')
  const listenersRef = React.useRef(new Map<string, Set<WebviewListener>>())

  React.useEffect(() => {
    if (props.src) setDestination(props.src)
  }, [props.src])

  const emit = React.useCallback((type: string, extra: Record<string, unknown> = {}) => {
    const event = { type, url: destination, ...extra }
    listenersRef.current.get(type)?.forEach((listener) => listener(event))
  }, [destination])

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      emit('dom-ready')
      emit('did-finish-load')
      emit('did-stop-loading')
      emit('did-navigate')
      props.onLoad?.({ nativeEvent: { url: destination } })
    }, 0)
    return () => window.clearTimeout(timer)
  }, [destination, emit, props.onLoad])

  React.useImperativeHandle(ref, () => ({
    addEventListener: (type: string, listener: WebviewListener) => {
      const listeners = listenersRef.current.get(type) || new Set<WebviewListener>()
      listeners.add(listener)
      listenersRef.current.set(type, listeners)
    },
    removeEventListener: (type: string, listener: WebviewListener) => {
      listenersRef.current.get(type)?.delete(listener)
    },
    executeJavaScript: async () => undefined,
    getURL: () => destination,
    getTitle: () => destination || 'DEBIL-Tube',
    getUserAgent: () => props.useragent || navigator.userAgent,
    loadURL: async (url: string) => setDestination(url),
    loadUrl: async (url: string) => setDestination(url),
  }), [destination, props.useragent])

  const style = props.style as React.CSSProperties | undefined

  return (
    <div
      style={{
        ...style,
        display: 'grid',
        placeItems: 'center',
        boxSizing: 'border-box',
        width: '100%',
        height: '100%',
        minHeight: 240,
        padding: 24,
        background: '#fff8fc',
        color: '#20202a',
        fontFamily: 'system-ui, sans-serif',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 440 }}>
        <div
          aria-hidden="true"
          style={{
            display: 'grid',
            placeItems: 'center',
            width: 52,
            height: 52,
            margin: '0 auto 18px',
            borderRadius: 16,
            background: '#fce7f3',
            color: '#db2777',
            fontSize: 24,
            fontWeight: 800,
          }}
        >
          D
        </div>
        <h1 style={{ margin: '0 0 10px', fontSize: 22, fontWeight: 750 }}>DEBIL-Tube web preview</h1>
        <p style={{ margin: '0 0 22px', color: '#656575', fontSize: 14, lineHeight: 1.6 }}>
          Some sites block embedded browsing in this web preview. Open the page in a new tab; the full in-app browsing experience is available in the desktop app.
        </p>
        <a
          href={destination}
          target="_blank"
          rel="noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 42,
            padding: '0 18px',
            borderRadius: 12,
            background: '#db2777',
            color: '#fff',
            fontSize: 14,
            fontWeight: 700,
            textDecoration: 'none',
          }}
        >
          Open page in new tab
        </a>
      </div>
    </div>
  )
})
