const steps = ['Pilih jenis cake dan ukuran', 'Form pemesanan', 'Tunggu konfirmasi harga', 'Pembayaran', 'Pesananmu disiapkan', 'Pesanan siap diterima']

export default function OrderSteps({ current }) {
  return (
    <section className="panel">
      <h2 className="title-panel mb-3">Perjalanan Pesananmu</h2>
      <ol>
        {steps.map((label, i) => {
          const n = i + 1
          const circle = n < current ? 'bg-accent text-white' : n === current ? 'bg-primary text-white' : 'border border-accent text-accent'
          return (
            <li key={label} aria-current={n === current ? 'step' : undefined} className="relative flex items-center gap-3 pb-3 last:pb-0">
              {n < steps.length && <span className="absolute top-7 left-[13px] h-3 w-0.5 bg-accent" />}
              <span className={`grid size-7 shrink-0 place-items-center rounded-full font-display text-base ${circle}`}>{n}</span>
              <span className={n <= current ? 'font-bold' : 'text-accent'}>{label}</span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
