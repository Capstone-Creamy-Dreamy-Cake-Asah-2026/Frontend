import { useEffect, useState } from 'react'
import { OrderContext } from './order.js'
import { flavours as fallbackFlavours, products as fallbackProducts, sponges as fallbackSponges } from '../data/products.js'
import { fetchCustomizeOptions, fetchProductsWithVariants } from '../services/productService.js'

const KEY = 'cdc-order'

function createDefaultItem(productId = '') {
  return {
    uid: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    productId,
    sizeIndex: 0,
    quantity: 1,
    reference: '',
    referenceImage: '',
    referenceSource: '',
    sponge: 'Vanilla',
    flavour: 'Cookies n Cream',
    theme: '',
    color: 'Cerah',
    text: '',
    note: '',
    files: [],
  }
}

const initial = {
  items: [createDefaultItem('')],
  activeIndex: 0,
  isAddingNew: false,
  status: 'draft',
  id: '',
  date: '',
  time: '',
  method: 'Ambil Sendiri',
  address: '',
  note: '',
  name: '',
  whatsapp: '',
  email: '',
  payment: 'va',
}

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY))
    if (!parsed) return initial

    // Migrasi otomatis jika masih ada format data lama di localStorage
    const legacyRootNote = typeof parsed.note === 'string' ? parsed.note : ''
    const items = Array.isArray(parsed.items) && parsed.items.length
      ? parsed.items.map((it, idx) => ({
          ...createDefaultItem(),
          ...it,
          note: it.note ?? (idx === 0 ? legacyRootNote : ''),
          quantity: Math.max(1, Number(it.quantity) || 1),
        }))
      : [{
          ...createDefaultItem(parsed.productId || ''),
          sizeIndex: parsed.sizeIndex ?? 0,
          quantity: Math.max(1, Number(parsed.quantity) || 1),
          reference: parsed.reference ?? '',
          sponge: parsed.sponge ?? 'Vanilla',
          flavour: parsed.flavour ?? 'Cookies n Cream',
          theme: parsed.theme ?? '',
          color: parsed.color ?? 'Cerah',
          text: parsed.text ?? '',
          note: legacyRootNote,
          files: Array.isArray(parsed.files) ? parsed.files : [],
        }]

    const safeIndex = Math.max(0, Math.min(Number(parsed.activeIndex) || 0, items.length - 1))
    return { ...initial, ...parsed, note: '', items, activeIndex: safeIndex }
  } catch {
    return initial
  }
}

const ITEM_KEYS = ['productId', 'sizeIndex', 'quantity', 'reference', 'referenceImage', 'referenceSource', 'sponge', 'flavour', 'theme', 'color', 'text', 'note', 'files']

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

        if (apiProducts.length || customOpts.sponges.length || customOpts.flavours.length) {
          setOrder((prev) => {
            const updatedItems = prev.items.map((item) => {
              let next = item
              if (apiProducts.length) {
                const exists = apiProducts.some((p) => p.id === next.productId)
                if (!exists) {
                  next = { ...next, productId: apiProducts[0].id, sizeIndex: 0 }
                }
              }
              if (customOpts.sponges.length) {
                const matchedSponge = customOpts.sponges.find(
                  (s) => s.name.toLowerCase() === String(next.sponge || '').toLowerCase()
                )
                const nextSponge = matchedSponge ? matchedSponge.name : customOpts.sponges[0].name
                if (nextSponge !== next.sponge) {
                  next = { ...next, sponge: nextSponge }
                }
              }
              if (customOpts.flavours.length) {
                const matchedFlavour = customOpts.flavours.find(
                  (f) => f.name.toLowerCase() === String(next.flavour || '').toLowerCase()
                )
                const nextFlavour = matchedFlavour ? matchedFlavour.name : customOpts.flavours[0].name
                if (nextFlavour !== next.flavour) {
                  next = { ...next, flavour: nextFlavour }
                }
              }
              return next
            })
            return { ...prev, items: updatedItems }
          })
        }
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

  const persist = (updater) => {
    setOrder((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater }
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        // penyimpanan tidak tersedia
      }
      return next
    })
  }

  // Tetap mendukung update() lama agar kompatibel dengan ChooseCake & komponen lain
  const update = (patch) => {
    persist((prev) => {
      const orderPatch = {}
      const itemPatch = {}

      Object.entries(patch).forEach(([k, v]) => {
        if (ITEM_KEYS.includes(k)) itemPatch[k] = v
        else orderPatch[k] = v
      })

      let nextItems = [...prev.items]
      if (Object.keys(itemPatch).length > 0) {
        const idx = Math.max(0, Math.min(prev.activeIndex, nextItems.length - 1))
        nextItems[idx] = { ...nextItems[idx], ...itemPatch }
      }

      return { ...prev, ...orderPatch, items: nextItems }
    })
  }

  const updateItemAt = (index, patch) => {
    persist((prev) => {
      const nextItems = prev.items.map((item, i) => (i === index ? { ...item, ...patch } : item))
      return { ...prev, items: nextItems }
    })
  }

  const selectItemTab = (index) => {
    persist((prev) => ({
      ...prev,
      activeIndex: Math.max(0, Math.min(index, prev.items.length - 1)),
      isAddingNew: false,
    }))
  }

  const startAddNewItem = () => {
    persist((prev) => {
      const defaultProdId = products[0]?.id || ''
      const newItem = createDefaultItem(defaultProdId)
      const nextItems = [...prev.items, newItem]
      return {
        ...prev,
        items: nextItems,
        activeIndex: nextItems.length - 1,
        isAddingNew: true,
      }
    })
  }

  const removeItemAt = (index) => {
    persist((prev) => {
      if (prev.items.length <= 1) return prev
      const nextItems = prev.items.filter((_, i) => i !== index)
      const nextActive = Math.max(0, Math.min(prev.activeIndex >= index ? prev.activeIndex - 1 : prev.activeIndex, nextItems.length - 1))
      return { ...prev, items: nextItems, activeIndex: nextActive }
    })
  }

  const resetOrder = () => {
    const defaultProdId = products[0]?.id || ''
    const fresh = {
      ...initial,
      items: [createDefaultItem(defaultProdId)],
    }
    try {
      localStorage.removeItem(KEY)
    } catch {
      // penyimpanan tidak tersedia
    }
    setOrder(fresh)
  }

  const safeActiveIndex = Math.max(0, Math.min(order.activeIndex, order.items.length - 1))
  const activeItem = order.items[safeActiveIndex] ?? createDefaultItem(products[0]?.id || '')

  // Gabungkan field item aktif ke objek order agar kode lama (order.sponge, order.flavour, dll.) tetap bekerja
  const exposedOrder = {
    ...order,
    ...activeItem,
    activeIndex: safeActiveIndex,
  }

  const getItemPricing = (item) => {
    const prod = products.find((p) => p.id === item.productId) ?? products[0] ?? { id: '', name: '-', sizes: [] }
    const requestedIndex = Number.isInteger(item.sizeIndex) ? item.sizeIndex : 0
    const safeIndex = requestedIndex >= 0 && requestedIndex < (prod?.sizes?.length || 0)
      ? requestedIndex
      : 0
    const sz = prod?.sizes?.[safeIndex] ?? { label: '-', price: 0, detail: '' }
    const spExtra = sponges.find((s) => s.name === item.sponge)?.extra ?? 0
    const flExtra = flavours.find((f) => f.name === item.flavour)?.extra ?? 0
    const qty = Math.max(1, Number(item.quantity) || 1)
    const unitPrice = Number(sz.price || 0) + spExtra + flExtra
    return { product: prod, size: sz, spongeExtra: spExtra, flavourExtra: flExtra, quantity: qty, unitPrice, subtotal: unitPrice * qty }
  }

  const activePricing = getItemPricing(activeItem)
  const itemSummaries = order.items.map((item, idx) => ({
    index: idx,
    item,
    ...getItemPricing(item),
  }))
  const estimate = itemSummaries.reduce((sum, entry) => sum + entry.subtotal, 0)

  return (
    <OrderContext.Provider
      value={{
        order: exposedOrder,
        update,
        updateItemAt,
        selectItemTab,
        startAddNewItem,
        removeItemAt,
        resetOrder,
        itemSummaries,
        product: activePricing.product,
        spongeExtra: activePricing.spongeExtra,
        flavourExtra: activePricing.flavourExtra,
        sponges,
        flavours,
        rawOptions,
        products,
        loadingCatalog,
        size: activePricing.size,
        estimate,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}