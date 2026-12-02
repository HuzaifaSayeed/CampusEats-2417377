import { useCallback, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import { CartContext } from './cart-context.js'

function UserCartProvider({ storageKey, children }) {
  const [cart, setCart] = useLocalStorage(storageKey, [])

  const count = cart.reduce((sum, line) => sum + line.qty, 0)

  const total = cart.reduce(
    (sum, line) => sum + line.item.price * line.qty,
    0
  )

  const addToCart = useCallback((item) => {
    setCart((previousCart) => {
      const existingLine = previousCart.find(
        (line) => line.item.id === item.id
      )

      if (existingLine) {
        return previousCart.map((line) =>
          line.item.id === item.id
            ? { ...line, qty: line.qty + 1 }
            : line
        )
      }

      return [...previousCart, { item, qty: 1 }]
    })
  }, [setCart])

  const changeQty = useCallback((itemId, delta) => {
    setCart((previousCart) =>
      previousCart
        .map((line) =>
          line.item.id === itemId
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }, [setCart])

  const removeFromCart = useCallback((itemId) => {
    setCart((previousCart) =>
      previousCart.filter((line) => line.item.id !== itemId)
    )
  }, [setCart])

  const updateNote = useCallback((itemId, note) => {
    setCart((previousCart) =>
      previousCart.map((line) =>
        line.item.id === itemId ? { ...line, note } : line
      )
    )
  }, [setCart])

  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  const value = useMemo(
    () => ({
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      updateNote,
      clearCart,
    }),
    [
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      updateNote,
      clearCart,
    ]
  )

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

function CartProvider({ children }) {
  const { user } = useAuth()
  const storageKey = user
    ? `campuseats-cart-${user.uid}`
    : 'campuseats-cart-guest'

  return (
    <UserCartProvider key={storageKey} storageKey={storageKey}>
      {children}
    </UserCartProvider>
  )
}

export default CartProvider