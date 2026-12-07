import { useEffect, useState } from 'react'
import { OrderContext } from './order.js'
import { flavours as fallbackFlavours, products as fallbackProducts, sponges as fallbackSponges } from '../data/products.js'
import { fetchCustomizeOptions, fetchProductsWithVariants } from '../services/productService.js'

const KEY = 'cdc-order'
const initial = {
  productId: '', sizeIndex: 0, status: 'draft', id: '', reference: '',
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
  const [products, setProducts] = useState(fallbackProducts)
  const [sponges, setSponges] = useState(fallbackSponges)
  const [flavours, setFlavours] = useState(fallbackFlavours)
  const [rawOptions, setRawOptions] = useState([])
  const [loadingCatalog, setLoadingCatalog] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function loadCatalog() {
      try {
        const [apiProducts, customOpts] = await Promise.all([
          fetchProductsWithVariants(),
          fetchCustomizeOptions(),
        ])
        if (!isMounted) return

        setProducts(apiProducts)
        setSponges(customOpts.sponges)
        setFlavours(customOpts.flavours)
        setRawOptions(customOpts.rawOptions)

        // Jika productId belum dipilih atau tidak cocok dengan UUID dari backend, pilih produk pertama
        setOrder((prev) => {
          const exists = apiProducts.some((p) => p.id === prev.productId)
          if (exists || !apiProducts.length) return prev
          return { ...prev, productId: apiProducts[0].id, sizeIndex: 0 }
        })
      } catch (err) {
        console.error('Gagal memuat katalog produk:', err)
      } finally {
        if (isMounted) setLoadingCatalog(false)
      }
    }

    loadCatalog()
    return () => {
      isMounted = false
    }
  }, [])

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
  const size = product?.sizes?.[order.sizeIndex] ?? product?.sizes?.[0] ?? { label: '-', price: 0, detail: '' }
  const spongeExtra = sponges.find((s) => s.name === order.sponge)?.extra ?? 0
  const flavourExtra = flavours.find((f) => f.name === order.flavour)?.extra ?? 0
  const estimate = size.price + spongeExtra + flavourExtra

  return (
    <OrderContext.Provider
      value={{
        order,
        update,
        product,
        size,
        sponges,
        flavours,
        rawOptions,
        products,
        loadingCatalog,
        spongeExtra,
        flavourExtra,
        estimate,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}