import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fileToPureBase64, sendChatToCreemy } from '../services/aiService.js'

const INITIAL_MESSAGES = [
  {
    role: 'assistant',
    content:
      'Halo! Aku Creemy. Ceritakan tema kue, perkiraan jumlah porsi, warna, atau budget-mu—aku bantu carikan inspirasi desain dan estimasi harganya!',
    cakes: [],
    classification: null,
  },
]

function formatInlineMarkdown(text) {
  // Tangani **bold** maupun *italic*
  const parts = String(text || '').split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-primary">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      )
    }
    return part
  })
}

function isTableRow(line) {
  const trimmed = line.trim()
  return trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.split('|').length >= 3
}

function isSeparatorRow(line) {
  const cells = line
    .trim()
    .slice(1, -1)
    .split('|')
    .map((c) => c.trim())
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c))
}

function parseTableCells(line) {
  return line
    .trim()
    .slice(1, -1)
    .split('|')
    .map((cell) => cell.trim())
}

function formatChatText(text) {
  const lines = String(text || '').split('\n')
  const blocks = []
  let i = 0

  while (i < lines.length) {
    if (isTableRow(lines[i])) {
      const tableLines = []
      while (i < lines.length && isTableRow(lines[i])) {
        tableLines.push(lines[i])
        i += 1
      }

      const hasSeparator = tableLines.length >= 2 && isSeparatorRow(tableLines[1])
      const headerCells = hasSeparator ? parseTableCells(tableLines[0]) : null
      const bodyLines = hasSeparator ? tableLines.slice(2) : tableLines

      blocks.push(
        <div key={`tbl-${i}`} className="my-2 overflow-x-auto rounded-xl border border-primary/25 bg-white">
          <table className="w-full border-collapse text-left text-[11px]">
            {headerCells && (
              <thead>
                <tr className="border-b border-primary/20 bg-surface text-primary">
                  {headerCells.map((cell, cIdx) => (
                    <th key={cIdx} className="px-2.5 py-1.5 font-bold whitespace-nowrap">
                      {formatInlineMarkdown(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className="divide-y divide-blush/60">
              {bodyLines.map((rowLine, rIdx) => (
                <tr key={rIdx} className="odd:bg-white even:bg-soft/40">
                  {parseTableCells(rowLine).map((cell, cIdx) => (
                    <td key={cIdx} className="px-2.5 py-1.5 align-top text-accent">
                      {formatInlineMarkdown(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
      continue
    }

    const line = lines[i]
    const trimmed = line.trim()
    if (!trimmed) {
      blocks.push(<span key={`sp-${i}`} className="block h-1.5" />)
    } else {
      const cleanLine = line.replace(/^\s*[-•*]\s+/, '• ')
      blocks.push(
        <span key={`ln-${i}`} className="block">
          {formatInlineMarkdown(cleanLine)}
        </span>,
      )
    }
    i += 1
  }

  return blocks
}

function resolveCakeImage(item) {
  if (!item) return ''
  const raw =
    typeof item === 'string'
      ? item
      : item.gambar ||
        item.image_url ||
        item.image ||
        item.image_path ||
        item.url ||
        item.filename

  if (!raw || typeof raw !== 'string') return ''
  if (raw.includes('/images/')) {
    return `/ai/images/${raw.split('/images/')[1]}`
  }
  if (raw.startsWith('http')) return raw
  return `/ai/images/${raw.replace(/^\/?/, '')}`
}

export default function ChatWidget() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [text, setText] = useState('')
  const [attachedFile, setAttachedFile] = useState(null)
  const [attachedPreview, setAttachedPreview] = useState('')
  const [loading, setLoading] = useState(false)

  const listRef = useRef(null)
  const imageInputRef = useRef(null)

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener('open-chat', show)
    return () => window.removeEventListener('open-chat', show)
  }, [])

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages, loading, open])

  useEffect(() => {
    return () => {
      if (attachedPreview) URL.revokeObjectURL(attachedPreview)
    }
  }, [attachedPreview])

  const handlePickImage = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setAttachedFile(file)
    const reader = new FileReader()
    reader.onload = () => setAttachedPreview(String(reader.result || ''))
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const clearAttachment = () => {
    setAttachedFile(null)
    setAttachedPreview('')
  }

  const handleUseCakeInspiration = (cake) => {
    const label = encodeURIComponent(cake?.label || 'cake')
    const refTitle = encodeURIComponent(
      `${cake?.label || 'Cake'}${cake?.varian_cocok?.nama ? ` - ${cake.varian_cocok.nama}` : ''}`,
    )
    setOpen(false)
    navigate(`/pesan?jenis=${label}&ref=${refTitle}`)
  }

  const send = async (e) => {
    e.preventDefault()
    const trimmed = text.trim()
    if ((!trimmed && !attachedFile) || loading) return

    const userContent = trimmed || 'Tolong analisis dan carikan referensi mirip foto kue ini.'
    const currentFile = attachedFile
    const currentPreview = attachedPreview

    const nextMessages = [
      ...messages,
      {
        role: 'user',
        content: userContent,
        previewUrl: currentPreview || null,
      },
    ]

    setMessages(nextMessages)
    setText('')
    setAttachedFile(null)
    setAttachedPreview('')
    setLoading(true)

    try {
      const pureBase64 = currentFile ? await fileToPureBase64(currentFile) : null
      const apiPayload = nextMessages
        .filter((m) => !m.isError)
        .map(({ role, content }) => ({ role, content }))
      const data = await sendChatToCreemy(apiPayload, pureBase64)

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data?.reply || 'Maaf, aku belum menangkap maksudnya. Coba jelaskan lagi ya!',
          cakes: Array.isArray(data?.cakes) ? data.cakes : [],
          classification: data?.classification || null,
        },
      ])
    } catch (err) {
      const status = err.response?.status
      const errorDetail =
        status === 502 || status === 503 || status === 504
          ? 'Server AI sedang sibuk memproses permintaan. Coba kirim ulang pesanmu sebentar lagi, ya!'
          : err.response?.data?.detail?.[0]?.msg ||
            err.response?.data?.message ||
            'Maaf, layanan AI Creemy sedang tidak dapat dijangkau. Pastikan server AI (port 8080) sedang berjalan.'

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: errorDetail,
          cakes: [],
          classification: null,
          isError: true,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buka chat Creemy"
        className="group fixed right-4 bottom-4 z-50 grid size-[60px] cursor-pointer place-items-center rounded-t-[32px] rounded-b-none border-2 border-white bg-primary p-1.5 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <img src="/img/logo.webp" alt="" className="size-full rounded-t-[24px] rounded-b-none border border-white/80 bg-surface object-contain" />
        <span
          aria-hidden="true"
          className="chat-launcher-label pointer-events-none absolute right-[calc(100%+0.75rem)] top-1/2 translate-x-2 -translate-y-1/2 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-xs font-bold text-white opacity-0 shadow-lg transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
        >
          Tanya Creemy
        </span>
      </button>
    )
  }

  return (
    <section
      aria-label="Chat Creemy"
      className="chat-panel-enter fixed inset-0 z-50 flex flex-col overflow-hidden bg-white md:inset-auto md:right-4 md:bottom-4 md:h-[min(780px,calc(100dvh-2rem))] md:w-[390px] md:rounded-3xl md:border md:border-blush md:shadow-2xl"
    >
      <header className="flex items-center gap-4 bg-primary px-6 py-4 text-white">
        <img src="/img/logo.webp" alt="" className="h-10 w-8" />
        <div className="flex-1">
          <h2 className="font-display text-2xl">Creemy AI</h2>
          <p className="text-xs">Asisten kue 24/7</p>
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Tutup chat" className="cursor-pointer text-3xl">
          ×
        </button>
      </header>

      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-[13px]">
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="ml-auto flex w-fit max-w-[82%] flex-col items-end gap-1.5">
              {m.previewUrl && (
                <img
                  src={m.previewUrl}
                  alt="Lampiran referensi kue"
                  className="max-h-40 rounded-xl border border-accent object-cover"
                />
              )}
              <p className="rounded-xl rounded-br-none bg-accent p-3 break-words whitespace-pre-line text-white">
                {m.content}
              </p>
            </div>
          ) : (
            <div
              key={i}
              className={`max-w-[92%] space-y-3 rounded-xl border p-3.5 leading-relaxed ${
                m.isError ? 'border-red-300 bg-red-50 text-red-700' : 'border-primary bg-soft text-accent'
              }`}
            >
              {m.classification && (
                <div className="inline-block rounded-full border border-primary/30 bg-white px-2.5 py-0.5 text-[11px] font-bold capitalize text-primary">
                  Kategori: {typeof m.classification === 'string' ? m.classification : m.classification.label || m.classification.class}
                </div>
              )}

              <div className="space-y-0.5 break-words">{formatChatText(m.content)}</div>

              {Array.isArray(m.cakes) && m.cakes.length > 0 && (
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  {m.cakes.slice(0, 4).map((cake, idx) => {
                    const imgUrl = resolveCakeImage(cake)
                    const title = cake.label || cake.title || cake.name || `Inspirasi #${idx + 1}`
                    const variantName = cake.varian_cocok?.nama || cake.varian?.[0]?.nama || ''
                    const price = cake.varian_cocok?.harga ?? cake.varian?.[0]?.harga ?? cake.estimated_price

                    return (
                      <div
                        key={idx}
                        className="flex flex-col overflow-hidden rounded-xl border border-primary/30 bg-white shadow-xs"
                      >
                        {imgUrl && (
                          <img
                            src={imgUrl}
                            alt={title}
                            className="aspect-square w-full object-cover"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none'
                            }}
                          />
                        )}
                        <div className="flex flex-1 flex-col justify-between p-2 text-[11px]">
                          <div>
                            <p className="truncate font-bold capitalize text-primary">{title}</p>
                            {variantName && (
                              <p className="mt-0.5 line-clamp-1 text-[10px] text-accent/85">{variantName}</p>
                            )}
                            {price != null && (
                              <p className="mt-1 font-extrabold text-accent">
                                Mulai Rp{Number(price).toLocaleString('id-ID')}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleUseCakeInspiration(cake)}
                            className="mt-2 w-full cursor-pointer rounded-full bg-primary py-1 text-center text-[10px] font-bold text-white transition hover:bg-accent"
                          >
                            Pilih Inspirasi
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          ),
        )}

        {loading && (
          <div className="w-fit rounded-xl border border-primary bg-soft px-3.5 py-2.5 text-xs font-medium text-accent">
            Creemy sedang menyiapkan rekomendasi...
          </div>
        )}
      </div>

      {attachedPreview && (
        <div className="mx-4 mb-1 flex items-center gap-2 rounded-xl border border-blush bg-soft px-3 py-1.5 text-xs text-primary">
          <img src={attachedPreview} alt="Preview" className="size-9 rounded-lg object-cover" />
          <span className="min-w-0 flex-1 truncate">{attachedFile?.name}</span>
          <button
            type="button"
            onClick={clearAttachment}
            aria-label="Hapus lampiran foto"
            className="cursor-pointer font-bold text-accent hover:opacity-75"
          >
            ✕
          </button>
        </div>
      )}

      <p className="text-center text-[11px] text-accent">AI memberi estimasi harga, bukan harga final.</p>

      <form onSubmit={send} className="m-4 mt-2 flex items-center gap-1.5 rounded-full border border-primary bg-soft p-1.5 pl-3">
        <input
          ref={imageInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handlePickImage}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => imageInputRef.current?.click()}
          title="Kirim foto referensi kue"
          aria-label="Lampirkan foto"
          className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-primary transition hover:bg-white"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        </button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tulis pesanmu…"
          aria-label="Pesan"
          disabled={loading}
          className="min-w-0 flex-1 bg-transparent text-sm outline-none"
        />
        <button
          type="submit"
          disabled={loading || (!text.trim() && !attachedFile)}
          aria-label="Kirim"
          className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-primary disabled:opacity-50"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="#fff">
            <path d="M1 1l18 9-18 9 3-8 8-1-8-1Z" />
          </svg>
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