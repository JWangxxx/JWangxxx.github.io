import { useEffect, useState } from 'react'

const STORAGE_KEY = 'joanna-stitch-crt-dismissed'

export default function CrtLoader() {
  const [visible, setVisible] = useState(() =>
    typeof sessionStorage === 'undefined'
      ? true
      : !sessionStorage.getItem(STORAGE_KEY),
  )

  useEffect(() => {
    if (!visible) return
    const id = window.setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, '1')
      setVisible(false)
    }, 900)
    return () => window.clearTimeout(id)
  }, [visible])

  if (!visible) return null

  return <div className="crt-loader-overlay" aria-hidden />
}
