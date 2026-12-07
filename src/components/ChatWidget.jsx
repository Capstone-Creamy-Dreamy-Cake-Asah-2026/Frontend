import { useEffect, useState } from 'react'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener('open-chat', show)
    return () => window.removeEventListener('open-chat', show)
  }, [])

  const send = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setMessages((m) => [...m, text.trim()])
    setText('')
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} aria-label="Buka chat Creemy"
        className="group fixed right-4 bottom-4 z-50 grid size-[60px] cursor-pointer place-items-center rounded-t-[32px] rounded-b-none border-2 border-white bg-primary p-1.5 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
        <img src="/img/logo.webp" alt="" className="size-full rounded-t-[24px] rounded-b-none border border-white/80 bg-surface object-contain" />
        <span aria-hidden="true" className="chat-launcher-label pointer-events-none absolute right-[calc(100%+0.75rem)] top-1/2 translate-x-2 -translate-y-1/2 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-xs font-bold text-white opacity-0 shadow-lg transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
          Tanya Creemy
        </span>
      </button>
    )
  }

  return (
    <section aria-label="Chat Creemy" className="chat-panel-enter fixed inset-0 z-50 flex flex-col overflow-hidden bg-white md:inset-auto md:right-4 md:bottom-4 md:h-[min(780px,calc(100dvh-2rem))] md:w-[360px] md:rounded-3xl md:border md:border-blush md:shadow-2xl">
      <header className="flex items-center gap-4 bg-accent px-6 py-4 text-white">
        <img src="/img/logo.webp" alt="" className="h-10 w-8" />
        <div className="flex-1">
          <h2 className="font-display text-2xl">Creemy</h2>
          <p className="text-xs">Asisten kue 24/7</p>
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Tutup chat" className="cursor-pointer text-3xl">×</button>
      </header>
      <div className="flex-1 space-y-3 overflow-y-auto p-4 text-[13px]">
        <p className="ml-auto w-fit max-w-[80%] rounded-xl rounded-br-none bg-accent p-3 text-white">Kue vintage untuk 6 orang, budget sekitar Rp200.000.</p>
        <div className="max-w-[85%] rounded-xl border border-primary bg-soft p-3 text-accent">
          <p>Midi 15 cm bisa jadi referensi manis!</p>
          <p className="mt-2">Estimasi: <b>Rp180.000–Rp220.000</b>. Harga mengikuti detail dekorasimu.</p>
        </div>
        {messages.map((m, i) => (
          <div key={i} className="space-y-3">
            <p className="ml-auto w-fit max-w-[80%] rounded-xl rounded-br-none bg-accent p-3 break-words text-white">{m}</p>
            <p className="max-w-[85%] rounded-xl border border-primary bg-soft p-3 text-accent">Ini masih contoh tampilan, ya. Jawaban AI belum tersambung.</p>
          </div>
        ))}
      </div>
      <p className="text-center text-[11px] text-accent">AI memberi estimasi harga, bukan harga final.</p>
      <form onSubmit={send} className="m-4 mt-2 flex items-center gap-2 rounded-full border border-primary bg-soft p-1.5 pl-4">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Tulis pesanmu…" aria-label="Pesan" className="min-w-0 flex-1 bg-transparent outline-none" />
        <button type="submit" aria-label="Kirim" className="grid size-10 cursor-pointer place-items-center rounded-full bg-primary">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="#fff"><path d="M1 1l18 9-18 9 3-8 8-1-8-1Z" /></svg>
        </button>
      </form>
      <a
        href={`https://wa.me/6281234567890?text=${encodeURIComponent('Halo, saya sudah mencoba bantuan dari chatbot tetapi masalah saya belum terselesaikan.')}`}
        target="_blank"
        rel="noreferrer"
        className="mb-4 text-center text-xs font-bold text-primary underline"
      >
        Masalah belum terselesaikan? Hubungi via WhatsApp
      </a>
    </section>
  )
}
