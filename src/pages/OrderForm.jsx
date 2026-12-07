import { useNavigate } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import PageShell from '../components/PageShell.jsx'
import { PriceRowContent } from '../components/PriceCard.jsx'
import { useOrder } from '../context/order.js'
import { flavours, sponges } from '../data/products.js'
import { rupiah } from '../data/format.js'

function Radio({ name, label, extra, checked, onChange }) {
  return (
    <label className={`flex cursor-pointer items-center gap-3 rounded-full border px-4 py-3 ${checked ? 'border-primary bg-surface' : 'border-blush bg-white'}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} className="size-[18px] accent-primary" />
      <span className="flex-1">{label}</span>
      {extra ? <b className="text-xs">+{rupiah(extra)}</b> : null}
    </label>
  )
}

function Field({ label, Tag = 'input', className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block font-bold">{label}</span>
      <Tag className="field" {...props} />
    </label>
  )
}

const today = new Date().toLocaleDateString('en-CA')

export default function OrderForm() {
  const { order, update, product, size } = useOrder()
  const navigate = useNavigate()
  const bind = (key) => ({ value: order[key], onChange: (e) => update({ [key]: e.target.value }) })

  const submit = (e) => {
    e.preventDefault()
    const orderId = `C-${Math.floor(10000 + Math.random() * 90000)}`
    update({
      status: 'waiting',
      id: orderId,
      submittedAt: new Date().toISOString(),
    })
    navigate(`/pesan/${encodeURIComponent(orderId)}`)
  }

  return (
    <PageShell crumbs={[['Custom Kue', '/pesan'], ['Form Pemesanan']]} title="Form Pemesanan Kue">
      <div data-pop style={{ '--pop-delay': '70ms' }} className="mb-4 lg:hidden">
        <OrderSteps current={2} variant="mobile" />
      </div>
      <form onSubmit={submit} className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="panel space-y-5">
          <div data-pop style={{ '--pop-delay': '80ms' }} className="space-y-5">
            <h2 className="title-panel">1. Rasa kuemu</h2>
            <div className="flex items-center gap-3 rounded-xl border border-primary p-3">
              <PriceRowContent product={{ name: product.name, size: size.label, price: size.price, image: product.image }} />
            </div>
            <fieldset>
              <legend className="mb-2 font-bold">Base sponge · Pilih satu</legend>
              <div className="grid gap-2 md:grid-cols-2">
                {sponges.map((s) => <Radio key={s.name} name="sponge" label={s.name} extra={s.extra} checked={order.sponge === s.name} onChange={() => update({ sponge: s.name })} />)}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 font-bold">Rasa kue / Cake Flavour · Pilih satu</legend>
              <div className="grid gap-2 md:grid-cols-2">
                {flavours.map((f) => <Radio key={f.name} name="flavour" label={f.name} extra={f.extra} checked={order.flavour === f.name} onChange={() => update({ flavour: f.name })} />)}
              </div>
              <p className="mt-2 text-xs">Bila ada tambahan harga, akan dikonfirmasi oleh admin.</p>
            </fieldset>
          </div>

          <hr className="border-blush" />
          <div data-pop style={{ '--pop-delay': '140ms' }} className="space-y-5">
            <h2 className="title-panel">2. Desain & personalisasi</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Tema" placeholder="Vintage Retro" {...bind('theme')} />
              <fieldset>
                <legend className="mb-2 font-bold">Warna</legend>
                <div className="grid grid-cols-2 gap-2">
                  {['Cerah', 'Gelap'].map((c) => <Radio key={c} name="color" label={c} checked={order.color === c} onChange={() => update({ color: c })} />)}
                </div>
              </fieldset>
            </div>
            <Field label="Tulisan di Kue" placeholder="HBD Sayang <3" {...bind('text')} />
            <div>
              <p className="mb-2 font-bold">Referensi Desain</p>
              {order.reference && <p className="mb-2 text-xs">Terinspirasi dari karya: <b>{order.reference}</b></p>}
              <input type="file" accept="image/*" multiple aria-label="Unggah referensi desain"
                onChange={(e) => update({ files: [...e.target.files].map((f) => f.name) })}
                className="w-full rounded-xl border border-primary bg-surface p-3 file:mr-3 file:cursor-pointer file:rounded-full file:border file:border-primary file:bg-white file:px-4 file:py-2 file:font-bold file:text-primary" />
            </div>
          </div>

          <hr className="border-blush" />
          <div data-pop style={{ '--pop-delay': '180ms' }} className="space-y-5">
            <h2 className="title-panel">3. Waktu & pengambilan</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Tanggal pengambilan" type="date" min={today} required {...bind('date')} />
              <Field label="Jam pengambilan" type="time" required {...bind('time')} />
            </div>
            <fieldset>
              <legend className="mb-2 font-bold">Metode penerimaan · Pilih satu</legend>
              <div className="grid gap-2 md:grid-cols-2">
                {['Ambil Sendiri', 'Kurir'].map((m) => <Radio key={m} name="method" label={m} checked={order.method === m} onChange={() => update({ method: m, address: m === 'Kurir' ? order.address : '' })} />)}
              </div>
              <p className="mt-2 text-xs">Biaya pengantaran dikonfirmasi sesuai alamat tujuan.</p>
            </fieldset>
            <Field label="Alamat Pengantaran (jika memilih Kurir)" as="textarea" rows="3" disabled={order.method !== 'Kurir'} required={order.method === 'Kurir'} {...bind('address')} />
            <Field label="Catatan tambahan" as="textarea" rows="3" placeholder="Warna pastel lembut, tanpa lilin angka." {...bind('note')} />
          </div>

          <hr className="border-blush" />
          <div data-pop style={{ '--pop-delay': '220ms' }} className="space-y-5">
            <h2 className="title-panel">4. Kontak pemesan</h2>
            <Field label="Nama lengkap" required autoComplete="name" {...bind('name')} />
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="No. WhatsApp" type="tel" required pattern="[0-9+ ]{9,16}" autoComplete="tel" {...bind('whatsapp')} />
              <Field label="Email" type="email" required autoComplete="email" {...bind('email')} />
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28">
          <div data-pop style={{ '--pop-delay': '100ms' }} className="hidden lg:block"><OrderSteps current={2} /></div>
          <div data-pop style={{ '--pop-delay': '250ms' }} className="panel space-y-4">
            <label className="flex cursor-pointer items-center gap-2 text-xs">
              <input type="checkbox" required className="size-5 shrink-0 accent-primary" />
              <span>Dengan mengirim, saya menyetujui syarat pemesanan.</span>
            </label>
            <button type="submit" className="btn-primary w-full">Kirim Permintaan Pesanan</button>
          </div>
        </aside>
      </form>
    </PageShell>
  )
}