import { useEffect, useRef, useState } from 'react'

/**
 * Altana XP's onboarding flow (create the wallet, set permissions, activate),
 * framed from this site's own domain. vercel.json rewrites /onboard to
 * xp.altana.network (and vocs.config.ts proxies it in dev), so the frame is
 * same origin with this page: that is what lets it create passkeys in every
 * browser, Safari included, which refuses passkey creation in a frame from
 * another origin. The flow itself lives in one place, the XP app; when it
 * finishes it points to Altana Desktop and the XP quests.
 *
 * The frame reports its height and is sized to match, so it never scrolls on
 * its own. It is asked again once this page listens and on every load,
 * because its first answer can come before this page has hydrated. It
 * follows the docs' light or dark theme by itself (styles.css gives the
 * frame element the matching color scheme, or the browser paints an opaque
 * backdrop behind it).
 */
export function OnboardFrame() {
  const ref = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState<number | null>(null)
  const measure = () =>
    ref.current?.contentWindow?.postMessage({ type: 'altana:onboard:measure' }, window.location.origin)

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== ref.current?.contentWindow) return
      const d = e.data as { type?: unknown; height?: unknown } | null
      if (d?.type === 'altana:onboard:height' && typeof d.height === 'number' && d.height > 0) {
        setHeight(Math.ceil(d.height))
      }
    }
    window.addEventListener('message', onMessage)
    measure()
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <div className="onboard-frame">
      <iframe
        ref={ref}
        src="/onboard"
        title="Get your Smart Agentic Wallet"
        loading="lazy"
        allow="publickey-credentials-create; publickey-credentials-get; clipboard-write"
        onLoad={measure}
        style={height ? { height } : undefined}
      />
    </div>
  )
}
