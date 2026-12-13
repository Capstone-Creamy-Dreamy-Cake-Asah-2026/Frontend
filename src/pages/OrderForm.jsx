import { createElement, useEffect, useMemo, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import PageShell from '../components/PageShell.jsx'
import { PriceRowContent } from '../components/PriceCard.jsx'
import { SkeletonOrderForm } from '../components/LoadingSkeleton.jsx'
import { useOrder } from '../context/order.js'
import { rupiah } from '../data/format.js'
import { submitOrderToBackend } from '../services/orderService.js'

function Radio({ name, label, extra, checked, onChange, required = false, highlightRequired = false }) {
  return (
    <label className={`flex cursor-pointer items-center gap-3 rounded-full border px-4 py-3 transition-colors ${highlightRequired ? 'border-red-600' : checked ? 'border-primary bg-surface' : 'border-blush bg-white'}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} required={required} className="size-[18px] accent-primary" />
      <span className="flex-1">{label}</span>
      {extra ? <b className="text-xs text-accent">+{rupiah(extra)}</b> : null}
    </label>
  )
}

function OptionalTag() {
  return <span className="ml-1.5 text-xs font-normal text-accent">(opsional)</span>
}

function TrashIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d="M3.5 5.5h13" />
      <path d="M8 5.5V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5" />
      <path d="M5.5 5.5l.7 10.2a1.5 1.5 0 0 0 1.5 1.3h4.6a1.5 1.5 0 0 0 1.5-1.3l.7-10.2" />
      <path d="M8.5 9v4.5M11.5 9v4.5" />
    </svg>
  )
}

function Field({ label, Tag = 'input', className = '', required = false, optional = false, ...props }) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="mb-2 block font-bold">
        {label}
        {optional && <OptionalTag />}
      </span>
      {createElement(Tag, {
        className: `field min-w-0 max-w-full disabled:cursor-not-allowed disabled:bg-black/5 ${required ? 'border-red-600 focus:ring-red-600' : ''}`,
        required,
        ...props,
      })}
    </label>
  )
}

function QuantityControl({ value, onDecrease, onIncrease }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-primary bg-white px-2 py-1">
      <button
        type="button"
        onClick={onDecrease}
        disabled={value <= 1}
        aria-label="Kurangi jumlah"
        className="grid size-7 cursor-pointer place-items-center rounded-full bg-surface font-bold text-primary transition hover:bg-blush disabled:cursor-not-allowed disabled:opacity-40"
      >
        −
      </button>
      <span className="min-w-[2ch] text-center font-extrabold">{value}</span>
      <button
        type="button"
        onClick={onIncrease}
        aria-label="Tambah jumlah"
        className="grid size-7 cursor-pointer place-items-center rounded-full bg-surface font-bold text-primary transition hover:bg-blush"
      >
        +
      </button>
    </div>
  )
}

function ImagePreviewGrid({ files, onRemove }) {
  const previews = useMemo(
    () => files.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [files]
  )

  useEffect(() => {
    return () => {
      previews.forEach((item) => URL.revokeObjectURL(item.url))
    }
  }, [previews])

  if (!previews.length) return null

  return (
    <div className="mt-3 grid grid-cols-3 gap-3 border-t border-blush pt-3 sm:grid-cols-4">
      {previews.map(({ file, url }, index) => (
        <div key={`${file.name}-${file.lastModified}-${index}`} className="relative overflow-hidden rounded-xl border border-accent bg-white">
          <img
            src={url}
            alt={`Referensi ${index + 1}`}
            className="aspect-square w-full object-cover"
          />
          <button
            type="button"
            onClick={() => onRemove(index)}
            aria-label={`Hapus gambar ${file.name}`}
            className="absolute top-1.5 right-1.5 grid size-6 cursor-pointer place-items-center rounded-full bg-primary text-xs font-bold text-white shadow transition hover:bg-accent"
          >
            <X className="size-4" strokeWidth={2.5} />
          </button>
          <p className="truncate px-2 py-1 text-[11px] text-primary">{file.name}</p>
        </div>
      ))}
    </div>
  )
}

const MAX_FILES = 5
const today = new Date().toLocaleDateString('en-CA')

export default function OrderForm() {
  const {
    order,
    update,
    updateItemAt,
    selectItemTab,
    startAddNewItem,
    removeItemAt,
    resetOrder,
    itemSummaries,
    products,
    loadingCatalog,
    product,
    size,
    sponges,
    flavours,
    estimate,
  } = useOrder()

  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const fileInputRef = useRef(null)
  const formRef = useRef(null)
  const importedImageRef = useRef(new Set())
  const [filesByUid, setFilesByUid] = useState({})
  const [fileError, setFileError] = useState('')

  const activeIndex = order.activeIndex
  const activeUid = order.uid || String(activeIndex)
  const selectedFiles = filesByUid[activeUid] || []

  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const bindOrder = (key) => ({
    value: order[key] ?? '',
    onChange: (e) => update({ [key]: e.target.value }),
  })

  const bindActiveItem = (key) => ({
    value: order[key] ?? '',
    onChange: (e) => updateItemAt(activeIndex, { [key]: e.target.value }),
  })

  const handleSelectTab = (idx) => {
    setFileError('')
    selectItemTab(idx)
  }

  const handleAddNewCake = () => {
    setFileError('')
    startAddNewItem()
    navigate('/pesan')
  }

  const handleRemoveCakeAt = (e, idx, targetUid) => {
    e.stopPropagation()
    if (itemSummaries.length <= 1) return
    setFilesByUid((prev) => {
      const next = { ...prev }
      delete next[targetUid]
      return next
    })
    setFileError('')
    removeItemAt(idx)
  }

  const handleAddFiles = (e) => {
    const incoming = Array.from(e.target.files || [])
    if (!incoming.length) return

    const combined = [...selectedFiles, ...incoming]
    if (combined.length > MAX_FILES) {
      setFileError(`Maksimal ${MAX_FILES} gambar referensi untuk kue ini.`)
    } else {
      setFileError('')
    }

    const sliced = combined.slice(0, MAX_FILES)
    setFilesByUid((prev) => ({ ...prev, [activeUid]: sliced }))
    updateItemAt(activeIndex, { files: sliced.map((f) => f.name) })
    e.target.value = ''
  }

  const handleRemoveFile = (indexToRemove) => {
    const next = selectedFiles.filter((_, idx) => idx !== indexToRemove)
    setFilesByUid((prev) => ({ ...prev, [activeUid]: next }))
    setFileError('')
    updateItemAt(activeIndex, { files: next.map((f) => f.name) })
  }

  const submit = async (e) => {
    e.preventDefault()
    if (submitting) return

    const form = formRef.current
    if (form && !form.checkValidity()) {
      const invalidControl = form.querySelector(':invalid')
      if (invalidControl) {
        invalidControl.focus({ preventScroll: true })
        invalidControl.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      return
    }

    setSubmitting(true)
    setSubmitError('')

    try {
      const created = await submitOrderToBackend({
        order,
        itemSummaries,
        products,
        sponges,
        flavours,
        filesByUid,
      })

      const realOrderCode = created?.order_code || `CDC-${Math.floor(10000 + Math.random() * 90000)}`
      resetOrder()
      setFilesByUid({})
      navigate(`/pesan/${encodeURIComponent(realOrderCode)}`)
    } catch (err) {
      console.error('Gagal membuat pesanan:', err)
      const msg =
        err.response?.data?.message ||
        (err.code === 'ERR_NETWORK'
          ? 'Tidak dapat terhubung ke server. Pastikan backend berjalan di http://localhost:3000.'
          : '') ||
        err.message ||
        'Gagal mengirim pesanan. Pastikan semua data wajib & koneksi server sudah aktif.'
      setSubmitError(msg)
    } finally {
      setSubmitting(false)
    }
  }

  const fileStatusText = selectedFiles.length === 0
    ? 'Belum ada gambar referensi'
    : selectedFiles.length === 1
      ? selectedFiles[0].name
      : `${selectedFiles.length} gambar referensi`

  useEffect(() => {
    const explicitImageUrl =
      location.state?.inspirationImageUrl ||
      searchParams.get('img') ||
      ''
    const persistedImageUrl = order.referenceImage || ''
    const preserveAiReference =
      location.state?.preserveAiReference === true ||
      location.state?.inspirationSource === 'ai'
    const isAiReference =
      order.referenceSource === 'ai' ||
      (!order.referenceSource && /inspirasi-creemy/i.test(persistedImageUrl))

    if (isAiReference && !preserveAiReference && !explicitImageUrl) {
      updateItemAt(activeIndex, {
        reference: '',
        referenceImage: '',
        referenceSource: '',
      })
      return
    }

    const imgUrl = explicitImageUrl || persistedImageUrl || ''
    const refText =
      location.state?.inspirationVariant
        ? `${location.state?.inspirationLabel || ''} - ${location.state.inspirationVariant}`.replace(/^\s*-\s*/, '')
        : searchParams.get('ref') || order.reference || ''

    if (!imgUrl) return

    if (order.referenceImage !== imgUrl || (refText && !order.reference)) {
      updateItemAt(activeIndex, {
        referenceImage: imgUrl,
        ...(refText && !order.reference ? { reference: refText } : {}),
      })
    }

    const cacheKey = `${activeUid}:${imgUrl}`
    if (importedImageRef.current.has(cacheKey)) return
    importedImageRef.current.add(cacheKey)

    fetch(imgUrl)
      .then((res) => {
        if (!res.ok) throw new Error('Gagal memuat gambar inspirasi')
        return res.blob()
      })
      .then((blob) => {
        const ext = blob.type?.split('/')[1] || 'webp'
        const safeName = `inspirasi-creemy.${ext.replace(/[^a-z0-9]/gi, '') || 'jpg'}`
        const file = new File([blob], safeName, { type: blob.type || 'image/jpeg' })

        setFilesByUid((prev) => {
          const existing = prev[activeUid] || []
          if (existing.some((f) => f.name === file.name && f.size === file.size)) {
            return prev
          }
          const nextFiles = [file, ...existing].slice(0, MAX_FILES)
          updateItemAt(activeIndex, { files: nextFiles.map((f) => f.name) })
          return { ...prev, [activeUid]: nextFiles }
        })
      })
      .catch(() => {
        // Jika fetch gagal (misal CORS), preview tetap tampil lewat order.referenceImage
      })
  }, [activeIndex, activeUid, location.state, order.reference, order.referenceImage, order.referenceSource, searchParams, updateItemAt])

  return (
    <PageShell crumbs={[['Custom Kue', '/pesan'], ['Form Pemesanan']]} title="Form Pemesanan Kue">
      <div data-pop style={{ '--pop-delay': '70ms' }} className="mb-4 lg:hidden">
        <OrderSteps current={2} variant="mobile" />
      </div>

      {loadingCatalog ? (
        <SkeletonOrderForm />
      ) : (
      <form ref={formRef} onSubmit={submit} noValidate className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-4">
          {/* Bar Navigasi Tab Kue yang Dipesan */}
          <div className="panel space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="title-panel">Kue dalam pesanan ini ({itemSummaries.length})</h2>
              <span className="text-xs text-accent">Klik kartu untuk mengatur detail tiap kue</span>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {itemSummaries.map(({ index, item, product: itemProd, size: itemSize, quantity, subtotal }) => {
                const isActive = index === activeIndex
                const itemUid = item.uid || String(index)
                return (
                  <div
                    key={itemUid}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSelectTab(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleSelectTab(index)
                      }
                    }}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition ${
                      isActive
                        ? 'border-2 border-accent bg-surface'
                        : 'border-accent bg-white hover:bg-soft/50'
                    }`}
                  >
                    <img
                      src={itemProd.image ?? '/img/harga-cake.webp'}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src = '/img/harga-cake.webp'
                      }}
                      className="size-[52px] shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold text-accent">{itemProd.name}</p>
                      <p className="truncate text-xs text-accent">
                        {itemSize.label} · ×{quantity}
                      </p>
                      <p className="text-sm font-extrabold text-primary">{rupiah(subtotal)}</p>
                    </div>

                    {itemSummaries.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => handleRemoveCakeAt(e, index, itemUid)}
                        aria-label={`Hapus ${itemProd.name}`}
                        title={`Hapus ${itemProd.name}`}
                        className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-accent bg-white text-accent transition hover:bg-accent hover:text-white"
                      >
                        <TrashIcon />
                      </button>
                    )}
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              onClick={handleAddNewCake}
              className="btn-secondary w-full"
            >
              + Tambah Kue Lain
            </button>
          </div>

          {/* Card 1: Kustomisasi Kue yang Sedang Aktif */}
          <div className="panel space-y-5">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="title-panel">1. Rasa &amp; jumlah kue</h2>
              </div>

              <div className="space-y-3 rounded-xl border border-primary p-3">
                <div className="flex items-center gap-3">
                  <PriceRowContent product={{ name: product?.name, size: size?.label ?? '-', price: size?.price, image: product?.image }} />
                </div>
                <div className="flex items-center justify-between border-t border-blush pt-3">
                  <span className="font-bold">Jumlah kue ini</span>
                  <QuantityControl
                    value={order.quantity}
                    onDecrease={() => updateItemAt(activeIndex, { quantity: Math.max(1, order.quantity - 1) })}
                    onIncrease={() => updateItemAt(activeIndex, { quantity: order.quantity + 1 })}
                  />
                </div>
              </div>

              <fieldset>
                <legend className="mb-2 font-bold">
                  Base sponge
                </legend>
                <div className="grid gap-2 md:grid-cols-2">
                  {sponges.map((s, index) => (
                    <Radio
                      key={s.name}
                      name={`sponge-${activeUid}`}
                      label={s.name}
                      extra={s.extra}
                      checked={order.sponge === s.name}
                      onChange={() => updateItemAt(activeIndex, { sponge: s.name })}
                      required={index === 0}
                      highlightRequired
                    />
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-2 font-bold">
                  Rasa kue / Cake Flavour
                </legend>
                <div className="grid gap-2 md:grid-cols-2">
                  {flavours.map((f, index) => (
                    <Radio
                      key={f.name}
                      name={`flavour-${activeUid}`}
                      label={f.name}
                      extra={f.extra}
                      checked={order.flavour === f.name}
                      onChange={() => updateItemAt(activeIndex, { flavour: f.name })}
                      required={index === 0}
                      highlightRequired
                    />
                  ))}
                </div>
              </fieldset>
            </div>

            <hr className="border-blush" />

            <div className="space-y-5">
              <h2 className="title-panel">2. Desain &amp; personalisasi</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Hari Spesial" optional placeholder="Ulang Tahun/Anniversary/Hari Ayah" {...bindActiveItem('theme')} />
                <fieldset>
                  <legend className="mb-2 font-bold">
                    Warna Krim Kue
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    {['Cerah', 'Gelap'].map((c, index) => (
                      <Radio
                        key={c}
                        name={`color-${activeUid}`}
                        label={c}
                        checked={order.color === c}
                        onChange={() => updateItemAt(activeIndex, { color: c })}
                        required={index === 0}
                        highlightRequired
                      />
                    ))}
                  </div>
                </fieldset>
              </div>
              <Field label="Tulisan di Kue" optional placeholder="HBD Sayang <3" {...bindActiveItem('text')} />
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-bold">
                    Referensi Desain
                    <OptionalTag />
                  </p>
                  {selectedFiles.length > 0 && (
                    <span className="text-xs text-accent">{selectedFiles.length} / {MAX_FILES} foto</span>
                  )}
                </div>
                {order.reference && <p className="mb-2 text-xs">Terinspirasi dari karya: <b>{order.reference}</b></p>}
                {order.referenceImage && (
                  <a
                    href={order.referenceImage}
                    target="_blank"
                    rel="noreferrer"
                    className="mb-3 inline-flex max-w-full items-center gap-3 rounded-xl border border-primary bg-white p-2 text-left transition hover:bg-soft"
                  >
                    <img
                      src={order.referenceImage}
                      alt={`Referensi desain ${order.reference || 'pilihan'}`}
                      className="size-20 rounded-lg object-cover"
                    />
                    <span className="text-sm font-semibold text-primary">
                      Desain pilihan dari galeri
                    </span>
                  </a>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={selectedFiles.length >= MAX_FILES}
                  aria-label="Unggah referensi desain"
                  onChange={handleAddFiles}
                  className="hidden"
                />

                <div className="rounded-xl border border-primary bg-surface p-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      disabled={selectedFiles.length >= MAX_FILES}
                      onClick={() => fileInputRef.current?.click()}
                      className="cursor-pointer rounded-full border border-primary bg-white px-4 py-2 font-bold text-primary transition hover:bg-soft disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Tambahkan Referensi
                    </button>
                    <span className="min-w-0 flex-1 truncate text-sm text-primary">
                      {fileStatusText}
                    </span>
                  </div>

                  <ImagePreviewGrid files={selectedFiles} onRemove={handleRemoveFile} />
                </div>

                {fileError && <p className="mt-1.5 text-xs font-semibold text-accent">{fileError}</p>}
              </div>
              <Field
                label="Catatan Tambahan"
                optional
                Tag="textarea"
                rows="3"
                placeholder="Warna pastel lembut, tanpa lilin angka."
                {...bindActiveItem('note')}
              />
            </div>
          </div>

          {/* Card 2: Detail Pengiriman & Penerima (Berlaku untuk seluruh pesanan) */}
          <div className="panel space-y-5">
            <div className="space-y-5">
              <div>
                <h2 className="title-panel">3. Waktu &amp; pengambilan</h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Tanggal pengambilan" type="date" min={today} required {...bindOrder('date')} />
                <Field label="Jam pengambilan" type="time" required {...bindOrder('time')} />
              </div>
              <fieldset>
                <legend className="mb-2 font-bold">
                  Metode penerimaan
                </legend>
                <div className="grid gap-2 md:grid-cols-2">
                  {['Ambil Sendiri', 'Kurir'].map((m, index) => (
                    <Radio
                      key={m}
                      name="method"
                      label={m}
                      checked={order.method === m}
                      onChange={() => update({ method: m, address: m === 'Kurir' ? order.address : '' })}
                      required={index === 0}
                      highlightRequired
                    />
                  ))}
                </div>
                <p className="mt-2 text-xs">Biaya pengantaran dikonfirmasi sesuai alamat tujuan.</p>
              </fieldset>
              <Field
                label="Alamat Pengantaran"
                optional={order.method !== 'Kurir'}
                Tag="textarea"
                rows="3"
                placeholder={order.method === 'Kurir' ? 'Masukkan alamat lengkap pengiriman...' : 'Tidak perlu diisi untuk Ambil Sendiri'}
                disabled={order.method !== 'Kurir'}
                required={order.method === 'Kurir'}
                {...bindOrder('address')}
              />
            </div>

            <hr className="border-blush" />

            <div className="space-y-5">
              <h2 className="title-panel">4. Kontak pemesan</h2>
              <Field label="Nama lengkap" required autoComplete="name" placeholder="Nama lengkap pemesan" {...bindOrder('name')} />
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="No. WhatsApp" type="tel" required pattern="[0-9+ ]{9,16}" autoComplete="tel" placeholder="081234567890" {...bindOrder('whatsapp')} />
                <Field label="Email" type="email" required autoComplete="email" placeholder="nama@email.com" {...bindOrder('email')} />
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28">
          <div data-pop style={{ '--pop-delay': '100ms' }} className="hidden lg:block">
            <OrderSteps current={2} />
          </div>

          <section data-pop style={{ '--pop-delay': '180ms' }} className="panel">
            <h2 className="font-bold text-accent">ESTIMASI SEMENTARA</h2>
            <p className="my-2 text-3xl font-extrabold">{rupiah(estimate)}</p>
            <dl className="mb-3 space-y-2 border-t border-blush pt-2 text-xs">
              {itemSummaries.map(({ index, item, product: itemProd, size: itemSize, spongeExtra: spEx, flavourExtra: flEx, quantity }) => (
                <div key={item.uid || index} className="space-y-1">
                  <div className="flex justify-between gap-2 font-semibold">
                    <dt className="text-primary">
                      {itemProd.name} ({itemSize.label}) × {quantity}
                    </dt>
                    <dd className="shrink-0">{rupiah(itemSize.price * quantity)}</dd>
                  </div>
                  {spEx > 0 && (
                    <div className="flex justify-between gap-2 pl-3 text-[11px] text-accent">
                      <dt>Base sponge: {item.sponge}</dt>
                      <dd className="shrink-0">+{rupiah(spEx * quantity)}</dd>
                    </div>
                  )}
                  {flEx > 0 && (
                    <div className="flex justify-between gap-2 pl-3 text-[11px] text-accent">
                      <dt>Rasa: {item.flavour}</dt>
                      <dd className="shrink-0">+{rupiah(flEx * quantity)}</dd>
                    </div>
                  )}
                </div>
              ))}
            </dl>
            <p className="rounded-lg border-l-4 border-accent bg-soft p-3 text-xs text-accent">
              Estimasi awal sebelum ongkir &amp; detail desain. Harga final akan dikonfirmasi oleh admin.
            </p>
          </section>

          <div data-pop style={{ '--pop-delay': '250ms' }} className="panel space-y-4">
            <label className="flex cursor-pointer items-start gap-2 text-xs">
              <input type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-red-600" />
              <span>
                Dengan mengirim, saya menyetujui syarat pemesanan.
              </span>
            </label>
            {submitError && (
              <p role="alert" className="rounded-lg border border-accent bg-soft p-2.5 text-xs font-semibold text-accent">
                {submitError}
              </p>
            )}
            <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
              {submitting ? 'Mengirim Pesanan...' : 'Kirim Permintaan Pesanan'}
            </button>
          </div>
        </aside>
      </form>
      )}
    </PageShell>
  )
}