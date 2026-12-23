import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

export function OverlayReset() {
  const location = useLocation()
  const { setCartOpen, setMenuOpen, setSearchOpen, closeQuickView } = useStore()

  useEffect(() => {
    setCartOpen(false)
    setMenuOpen(false)
    setSearchOpen(false)
    closeQuickView()
    window.scrollTo(0, 0)
  }, [location.pathname, location.search, setCartOpen, setMenuOpen, setSearchOpen, closeQuickView])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setCartOpen(false)
      setMenuOpen(false)
      setSearchOpen(false)
      closeQuickView()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setCartOpen, setMenuOpen, setSearchOpen, closeQuickView])

  return null
}
