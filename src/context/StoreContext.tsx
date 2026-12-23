import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getProductById, type Product } from '../data/products'
import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
  STANDARD_SHIPPING,
} from '../lib/money'

export interface CartItem {
  key: string
  productId: string
  variant: string
  quantity: number
}

interface StoreContextValue {
  cart: CartItem[]
  cartCount: number
  cartOpen: boolean
  menuOpen: boolean
  searchOpen: boolean
  quickView: Product | null
  promoCode: string
  promoPercent: number
  subtotal: number
  discount: number
  shipping: number
  total: number
  freeShippingRemaining: number
  addToCart: (product: Product, variant?: string, quantity?: number) => void
  updateQuantity: (key: string, quantity: number) => void
  removeFromCart: (key: string) => void
  clearCart: () => void
  applyPromo: (code: string) => boolean
  setCartOpen: (open: boolean) => void
  setMenuOpen: (open: boolean) => void
  setSearchOpen: (open: boolean) => void
  openQuickView: (product: Product) => void
  closeQuickView: () => void
}

const StoreContext = createContext<StoreContextValue | null>(null)
const CART_KEY = 'pcos-cart'
const PROMO_KEY = 'pcos-promo'

function itemKey(productId: string, variant: string) {
  return `${productId}::${variant}`
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_KEY)
      return raw ? (JSON.parse(raw) as CartItem[]) : []
    } catch {
      return []
    }
  })
  const [promoCode, setPromoCode] = useState(() => localStorage.getItem(PROMO_KEY) ?? '')
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [quickView, setQuickView] = useState<Product | null>(null)

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem(PROMO_KEY, promoCode)
  }, [promoCode])

  useEffect(() => {
    const locked = cartOpen || menuOpen || searchOpen || Boolean(quickView)
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [cartOpen, menuOpen, searchOpen, quickView])

  const addToCart = useCallback((product: Product, variant = 'Default', quantity = 1) => {
    const key = itemKey(product.id, variant)
    setCart((current) => {
      const existing = current.find((item) => item.key === key)
      if (existing) {
        return current.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
        )
      }
      return [...current, { key, productId: product.id, variant, quantity }]
    })
    setCartOpen(true)
    setQuickView(null)
  }, [])

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setCart((current) =>
      quantity <= 0
        ? current.filter((item) => item.key !== key)
        : current.map((item) => (item.key === key ? { ...item, quantity } : item)),
    )
  }, [])

  const removeFromCart = useCallback((key: string) => {
    setCart((current) => current.filter((item) => item.key !== key))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])
  const closeQuickView = useCallback(() => setQuickView(null), [])

  const applyPromo = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase()
    if (!normalized) {
      setPromoCode('')
      return true
    }
    if (!PROMO_CODES[normalized]) return false
    setPromoCode(normalized)
    return true
  }, [])

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = getProductById(item.productId)
        return product ? sum + product.price * item.quantity : sum
      }, 0),
    [cart],
  )

  const promoPercent = PROMO_CODES[promoCode]?.percent ?? 0
  const discount = subtotal * (promoPercent / 100)
  const afterDiscount = Math.max(0, subtotal - discount)
  const shipping = cart.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING
  const total = afterDiscount + shipping
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount)

  const value: StoreContextValue = {
    cart,
    cartCount,
    cartOpen,
    menuOpen,
    searchOpen,
    quickView,
    promoCode,
    promoPercent,
    subtotal,
    discount,
    shipping,
    total,
    freeShippingRemaining,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyPromo,
    setCartOpen,
    setMenuOpen,
    setSearchOpen,
    openQuickView: setQuickView,
    closeQuickView,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used within StoreProvider')
  return context
}
