import { useState } from 'react'
import { OrderContext } from './order.js'
import { flavours, products, sponges } from '../data/products.js'

// Simulasi tanpa backend: pesanan disimpan di browser
const KEY = 'cdc-order'
const initial = {
  productId: 'midi', sizeIndex: 0, status: 'draft', id: '', reference: '',
  sponge: 'Vanilla', flavour: 'Cookies n Cream', theme: '', color: 'Cerah', text: '', files: [],
  date: '', time: '', method: 'Ambil Sendiri', address: '', note: '',
  name: '', whatsapp: '', email: '', payment: 'va',
}

function load() {
  try {
    return { ...initial, ...JSON.parse(localStorage.getItem(KEY)) }
  } catch {
    return initial
  }
}

export default function OrderProvider({ children }) {
  const [order, setOrder] = useState(load)

  const update = (patch) => {
    setOrder((prev) => {
      const next = { ...prev, ...patch }
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        // penyimpanan tidak tersedia
      }
      return next
    })
  }

  const product = products.find((p) => p.id === order.productId) ?? products[0]
  const size = product.sizes[order.sizeIndex] ?? product.sizes[0]
  const spongeExtra = sponges.find((s) => s.name === order.sponge)?.extra ?? 0
  const flavourExtra = flavours.find((f) => f.name === order.flavour)?.extra ?? 0
  const estimate = size.price + spongeExtra + flavourExtra

  return (
    <OrderContext.Provider value={{ order, update, product, size, spongeExtra, flavourExtra, estimate }}>
      {children}
    </OrderContext.Provider>
  )
}
