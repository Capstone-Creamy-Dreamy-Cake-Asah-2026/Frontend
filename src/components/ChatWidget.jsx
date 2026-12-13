import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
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

const QUICK_PROMPTS = [
  'Kue ulang tahun tema pastel untuk 8 orang',
  'Rekomendasi bento cake lucu budget di bawah 100rb',
  'Kue 2 tier karakter kartun warna cerah',
]

const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || '628978660472').replace(/\D/g, '')
const WHATSAPP_MESSAGE =
  'Halo Kak, saya sudah mencoba bantuan Creemy AI tetapi masih butuh bantuan lebih lanjut. Saya ingin tahu lebih lanjut mengenai ...'

const VARIANT_PRICE_OVERRIDES = {
  'simple warna gelap': 65000,
  'karakter warna gelap': 75000,
}

/**
 * Menu khusus resmi Creamy Dreamy Cake yang tersedia di halaman /pesan,
 * namun belum masuk atau sering tertukar di klasifikasi model AI.
 */
const CATALOG_SPECIAL_MENUS = [
  {
    id: 'bento-cupcake',
    keywords:
      /\b(bento\s*(?:\+|&|dan|mix|campur|plus|dengan)\s*\d*\s*cup\s*cake|cup\s*cake\s*(?:\+|&|dan|mix|campur|plus|dengan)\s*bento|paket\s*bento\s*cup\s*cake)\b/i,
    label: 'Bento + Cupcake',
    description:
      'Paket kombinasi 1 Bento Cake cantik dengan tambahan Cupcake senada dalam satu box, cocok untuk hadiah ulang tahun atau anniversary.',
    variants: [
      { nama: 'Bento + 2 cupcake', harga: 100000, match: /\b2\s*cup\s*cake/i },
      { nama: 'Bento + 5 cupcake', harga: 170000, match: /\b5\s*cup\s*cake/i },
    ],
    gambar: '/img/bento-cupcake.webp',
  },
  {
    id: 'boucake-cupcake',
    keywords:
      /\b(boucake\s*(?:\+|&|dan|mix|campur|plus|dengan)\s*cup\s*cake|buket\s*(?:\+|&|dan|mix|campur|plus|dengan)\s*cup\s*cake)\b/i,
    label: 'Boucake + Cupcake',
    description:
      'Kombinasi buket kue bunga (Boucake) dengan Cupcake cantik dalam satu rangkaian hadiah spesial.',
    variants: [{ nama: '10 cm - 15 cm', harga: 140000 }],
    gambar: '/img/boucake-cupcake.webp',
  },
  {
    id: 'boucupcake',
    keywords: /\b(bou\s*cup\s*cake|buket\s*cup\s*cake)\b/i,
    label: 'BouCupcake',
    description:
      'Rangkaian buket cantik berisi 7 pcs cupcake berhias krim bunga, pas untuk hadiah wisuda atau ulang tahun.',
    variants: [{ nama: '7 pcs', harga: 150000 }],
    gambar: '/img/boucupcake.webp',
  },
  {
    id: 'custom-cake',
    keywords: /\b(custom\s*cake|kue\s*custom\s*khusus)\b/i,
    label: 'Custom Cake',
    description:
      'Kue custom desain spesial sesuai request tema, karakter, maupun detail dekorasi yang kamu inginkan.',
    variants: [
      { nama: 'Custom 15 cm', harga: 280000, match: /\b15\s*cm/i },
      { nama: 'Custom 18 cm', harga: 400000, match: /\b18\s*cm/i },
    ],
    gambar: '/img/custom-cake.webp',
  },
  {
    id: 'jar-cake',
    keywords: /\b(jar\s*cake|dessert\s*jar|kue\s*jar|toples)\b/i,
    label: 'Jar Cake',
    description:
      'Dessert cake lembut dalam kemasan jar praktis, cocok untuk hampers, suguhan acara, maupun camilan manis.',
    variants: [{ nama: '15 cm', harga: 80000 }],
    gambar: '/img/jar-cake.webp',
  },
  {
    id: 'boucake-buah',
    keywords: /\b(boucake\s*buah|buket\s*buah|fruit\s*boucake)\b/i,
    label: 'Boucake Buah',
    description:
      'Rangkaian buket kue dengan topping buah segar pilihan yang cantik dan segar untuk hadiah spesial.',
    variants: [{ nama: '15 cm', harga: 270000 }],
    gambar: '/img/boucake-buah.webp',
  },
  {
    id: 'dimsum-mentai',
    keywords: /\b(dimsum|mentai|dimsum\s*mentai)\b/i,
    label: 'Dimsum Mentai',
    description:
      'Dimsum gurih dengan saus mentai creamy panggang, tersedia pilihan box isi 8 pcs maupun isi 20 pcs.',
    variants: [
      { nama: 'Isi 8 pcs', harga: 35000, match: /\b8\s*pcs/i },
      { nama: 'Isi 20 pcs', harga: 100000, match: /\b20\s*pcs/i },
    ],
    gambar: '/img/dimsum-mentai.webp',
  },
  {
    id: 'kue-kering',
    keywords: /\b(kue\s*kering|cookies|nastar|kastengel|putri\s*salju|hampers\s*lebaran)\b/i,
    label: 'Kue Kering & Hampers',
    description:
      'Aneka kue kering rumahan & paket hampers musiman tersedia berdasarkan pemesanan (pre-order).',
    variants: [{ nama: 'Pre-Order / Custom Paket', harga: null }],
    gambar: '',
  },
]

/**
 * Katalog varian premium / ukuran besar resmi dari halaman /pesan
 * untuk menangani query budget di atas nominal tertentu (misal > 200.000 / > 300.000).
 */
const PREMIUM_CATALOG_TIERS = [
  {
    label: 'Whole & Large',
    displayTitle: 'Whole & Large Cake',
    description:
      'Kue ulang tahun ukuran besar dengan dekorasi elegan, cocok untuk acara keluarga atau pesta.',
    gambar: '/img/whole-large.webp',
    variants: [
      { nama: 'Whole 18 cm (12 porsi)', harga: 250000 },
      { nama: 'Whole 20 cm (16 porsi)', harga: 300000 },
      { nama: 'Large 18 cm (tinggi 12-15 cm)', harga: 350000 },
      { nama: 'Large 20 cm (tinggi 12-15 cm)', harga: 410000 },
    ],
  },
  {
    label: '2 Tier Cake',
    displayTitle: '2 Tier Cake',
    description:
      'Kue tingkat dua mewah untuk perayaan ulang tahun spesial, pertunangan, atau acara besar.',
    gambar: '/img/2-tier.webp',
    variants: [
      { nama: '15 + 10 cm', harga: 300000 },
      { nama: '18 + 12 cm', harga: 500000 },
      { nama: '20 + 14 cm', harga: 600000 },
    ],
  },
  {
    label: 'Custom Cake',
    displayTitle: 'Custom Cake',
    description:
      'Kue custom desain spesial sesuai request tema, karakter, maupun detail dekorasi rumit.',
    gambar: '/img/custom-cake.webp',
    variants: [
      { nama: 'Custom 15 cm', harga: 280000 },
      { nama: 'Custom 18 cm', harga: 400000 },
    ],
  },
  {
    label: 'Boucake Buah',
    displayTitle: 'Boucake Buah',
    description:
      'Rangkaian buket kue dengan topping buah segar pilihan yang cantik untuk hadiah.',
    gambar: '/img/boucake-buah.webp',
    variants: [{ nama: '15 cm', harga: 270000 }],
  },
]

function parseNominalAmount(rawNum, unit = '') {
  const cleaned = String(rawNum || '').replace(/[.,]/g, '')
  const val = Number(cleaned)
  if (!Number.isFinite(val) || val <= 0) return null
  if (/^(?:rb|ribu|k)$/i.test(unit)) return val * 1000
  if (/^(?:jt|juta)$/i.test(unit)) return val * 1000000
  if (val < 1000) return val * 1000
  return val
}

function parseMinBudgetFromPrompt(text) {
  const match = String(text || '').match(
    /(?:di\s*atas|lebih\s*dari|minimal|mulai|>=?)\s*(?:rp\.?\s*)?(\d+(?:[.,]\d+)?)\s*(rb|ribu|k|jt|juta)?/i,
  )
  if (!match) return null
  return parseNominalAmount(match[1], match[2])
}

function buildHighBudgetCatalogResponse(minBudget) {
  const matchingItems = PREMIUM_CATALOG_TIERS.map((item) => {
    const qualifyingVariants = item.variants.filter((v) => v.harga >= minBudget)
    return qualifyingVariants.length > 0 ? { ...item, qualifyingVariants } : null
  }).filter(Boolean)

  const formattedBudget = `Rp${Number(minBudget).toLocaleString('id-ID')}`

  if (matchingItems.length === 0) {
    return {
      role: 'assistant',
      content: `Untuk budget di atas **${formattedBudget}**, kamu bisa memilih **2 Tier Cake (20 + 14 cm)** atau request dekorasi khusus melalui **Custom Cake** agar sesuai dengan tema acaramu! 🎂✨`,
      cakes: [
        {
          label: '2 Tier Cake',
          displayTitle: '2 Tier Cake',
          gambar: '/img/2-tier.webp',
          varian_cocok: { nama: '20 + 14 cm', harga: 600000 },
          varian: [{ nama: '20 + 14 cm', harga: 600000 }],
        },
      ],
      classification: null,
    }
  }

  const intro = `Berikut pilihan kue dari **Creamy Dreamy Cake** dengan estimasi harga di atas **${formattedBudget}** 🎂✨`

  const itemsText = matchingItems
    .map((item, idx) => {
      const variantLines = item.qualifyingVariants
        .map((v) => `• Varian: ${v.nama} (mulai Rp${Number(v.harga).toLocaleString('id-ID')})`)
        .join('\n')
      return `${idx + 1}. **${item.displayTitle}** — ${item.description}\n${variantLines}`
    })
    .join('\n\n')

  const closing =
    'Kamu bisa langsung klik **Pilih Referensi** di bawah untuk memesan ukuran tersebut, atau atur tema & detail dekorasinya lewat **Custom Kue Sendiri**!'

  const cakes = matchingItems.map((item) => ({
    label: item.label,
    displayTitle: item.displayTitle,
    gambar: item.gambar,
    varian_cocok: item.qualifyingVariants[0],
    varian: item.qualifyingVariants,
  }))

  return {
    role: 'assistant',
    content: `${intro}\n\n${itemsText}\n\n${closing}`,
    cakes,
    classification: null,
  }
}

function findMatchingCatalogSpecialMenus(text) {
  const cleaned = String(text || '').trim()
  if (!cleaned) return []
  return CATALOG_SPECIAL_MENUS.filter((item) => item.keywords.test(cleaned))
}

function buildSpecialMenuAssistantResponse(matchedMenus, userPrompt = '') {
  const isSingle = matchedMenus.length === 1
  const intro = isSingle
    ? `Ada! **${matchedMenus[0].label}** tersedia di menu **Creamy Dreamy Cake** 🎂✨`
    : `Menu yang kamu tanyakan tersedia di **Creamy Dreamy Cake** 🎂✨`

  const itemsText = matchedMenus
    .map((item, idx) => {
      const variantLines = item.variants
        .map((v) => {
          const priceNote =
            v.harga != null ? ` (mulai Rp${Number(v.harga).toLocaleString('id-ID')})` : ''
          return `• Varian: ${v.nama}${priceNote}`
        })
        .join('\n')
      return `${idx + 1}. **${item.label}** — ${item.description}\n${variantLines}`
    })
    .join('\n\n')

  const closing =
    'Kamu bisa langsung klik **Pilih Referensi** di bawah untuk mengisi form pemesanan dengan menu ini, atau sesuaikan detail pesanan lewat tombol **Custom Kue Sendiri**!'

  const cakes = matchedMenus.map((item) => {
    const preferredVariant =
      item.variants.find((v) => v.match && v.match.test(userPrompt)) || item.variants[0]
    const cleanVariants = item.variants.map(({ nama, harga }) => ({ nama, harga }))
    return {
      label: item.label,
      displayTitle: item.label,
      gambar: item.gambar,
      varian_cocok: { nama: preferredVariant.nama, harga: preferredVariant.harga },
      varian: cleanVariants,
    }
  })

  return {
    role: 'assistant',
    content: `${intro}\n\n${itemsText}\n\n${closing}`,
    cakes,
    classification: null,
  }
}

const KEYCAP_DIGIT_MAP = {
  '1️⃣': '1.',
  '2️⃣': '2.',
  '3️⃣': '3.',
  '4️⃣': '4.',
  '5️⃣': '5.',
  '6️⃣': '6.',
  '7️⃣': '7.',
  '8️⃣': '8.',
  '9️⃣': '9.',
}

function normalizeNumberedMarkers(text) {
  return String(text || '')
    .replace(
      /^(\s*(?:---\s*\n+)?(?:#{1,4}\s*)?(?:\*{1,2}\s*)?)(1️⃣|2️⃣|3️⃣|4️⃣|5️⃣|6️⃣|7️⃣|8️⃣|9️⃣)\s*/gm,
      (_, prefix, emoji) => `${prefix}${KEYCAP_DIGIT_MAP[emoji] || emoji} `,
    )
    .replace(/^(\s*(?:---\s*\n+)?(?:#{1,4}\s*)?(?:\*{1,2}\s*)?)(\d+)\)\s+/gm, '$1$2. ')
}

function isClassificationRecognized(classification) {
  if (!classification) return false
  if (typeof classification === 'string') return Boolean(classification.trim())
  return classification.recognized !== false
}

function isUnrecognizedReply(text, classification = null) {
  if (classification && typeof classification === 'object' && classification.recognized === false) {
    return true
  }
  return /(tidak dikenali|di luar layanan|bukan kue|tidak tersedia di katalog|tidak dapat mengenali|belum memiliki varian)/i.test(
    String(text || ''),
  )
}

function buildApiPromptWithImageContext(userDisplayText, hasImage) {
  const cleaned = String(userDisplayText || '').trim()
  if (!hasImage) return cleaned

  if (!cleaned || cleaned.length <= 45) {
    const baseNote = cleaned ? `Pertanyaan pelanggan: "${cleaned}". ` : ''
    return `${baseNote}Tolong analisis foto kue yang saya lampirkan ini dan carikan referensi kue di katalog Creamy Dreamy Cake yang paling mirip desain, bentuk, jumlah warna, maupun ukurannya beserta estimasi harganya.`
  }

  return cleaned
}

function formatInlineMarkdown(text) {
  const cleanedStr = String(text || '').replace(/^\*{1,2}\s*$/g, '')
  const parts = cleanedStr.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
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
    return part.replace(/\*\*/g, '')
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

function stripDuplicatePriceText(str = '') {
  return String(str || '')
    .replace(/<\/?[^>]+>/g, ' ')
    .replace(
      /(?:\s+dengan)?\s*(?:harga\s*)?mulai\s*(?:dari\s*)?\*{0,2}\s*Rp\s*[\d.,]+\s*\*{0,2}\.?/gi,
      ' ',
    )
    .replace(/\(\s*\*{0,2}\s*(?:harga\s*)?(?:mulai\s*(?:dari\s*)?)?Rp\s*[\d.,]+\s*\*{0,2}\s*\)/gi, ' ')
    .replace(/(?:\s+dengan)?\s*[–—-]\s*\*{0,2}\s*Rp\s*[\d.,]+\s*\*{0,2}\.?/gi, ' ')
    .replace(/\*{0,2}\s*Rp\s*[\d.,]+\s*\*{0,2}/gi, ' ')
    .replace(/\(\s*\*{1,3}\s*\)/g, ' ')
    .replace(/\(\s*\)/g, ' ')
    .replace(/\s*[–—-]\s*\*{2,}\s*/g, ' ')
    .replace(/\*{4,}/g, '')
    .replace(/\bdengan\s*(?=(?:Silakan|Kalau|Jika|Mau|Apakah|[.!?,]|$))/gi, '. ')
    .replace(/[–—-]\s*,\s*/g, '— ')
    .replace(/\bVarian\s*&\s*Harga\s*(?:\([^)]*\))?\s*:?/gi, 'Pilihan Varian & Ukuran:')
    .replace(/([.!?])([A-Za-zÀ-ÿ])/g, '$1 $2')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([.,!?])/g, '$1')
    .replace(/\.{2,}/g, '.')
    .trim()
}

function parseVariantAndPortion(rawBullet) {
  const withoutPrice = stripDuplicatePriceText(rawBullet)
    .replace(/←.*$/g, '')
    .replace(/\*\*/g, '')
    .trim()

  const parenMatch = withoutPrice.match(/^(.+?)\s*\(([^)]*(?:porsi|orang|≈)[^)]*)\)\s*$/i)
  if (parenMatch) {
    return [parenMatch[1].trim(), parenMatch[2].replace(/^≈\s*/, '± ').trim()]
  }

  const dashParts = withoutPrice.split(/\s+[–—-]\s+/)
  if (dashParts.length > 1) {
    return [dashParts[0].trim(), dashParts.slice(1).join(' — ').trim()]
  }

  return [withoutPrice, '']
}

function formatChatText(text) {
  const lines = String(text || '').split('\n')
  const blocks = []
  let i = 0

  while (i < lines.length) {
    const rawLine = lines[i]
    const trimmed = rawLine.trim()

    if (/^\*{1,3}$/.test(trimmed)) {
      i += 1
      continue
    }

    if (/^-{3,}$/.test(trimmed)) {
      blocks.push(<hr key={`hr-${i}`} className="my-2 border-primary/20" />)
      i += 1
      continue
    }

    const headingMatch = trimmed.match(/^#{1,4}\s+(.+)$/)
    if (headingMatch) {
      const headingText = stripDuplicatePriceText(headingMatch[1].replace(/\*\*/g, ''))
      blocks.push(
        <p key={`hd-${i}`} className="pt-1 text-[13.5px] font-extrabold text-primary">
          {headingText}
        </p>,
      )
      i += 1
      continue
    }

    if (isTableRow(rawLine)) {
      const tableLines = []
      while (i < lines.length && isTableRow(lines[i])) {
        tableLines.push(lines[i])
        i += 1
      }

      const hasSeparator = tableLines.length >= 2 && isSeparatorRow(tableLines[1])
      const rawHeaders = hasSeparator ? parseTableCells(tableLines[0]) : null
      const rawBodyRows = (hasSeparator ? tableLines.slice(2) : tableLines).map(parseTableCells)

      const priceColIndexes = new Set()
      if (rawHeaders) {
        rawHeaders.forEach((h, idx) => {
          if (/harga|estimasi biaya|price/i.test(h)) {
            priceColIndexes.add(idx)
          }
        })
      }

      let headerCells = rawHeaders
        ? rawHeaders.filter((_, idx) => !priceColIndexes.has(idx))
        : null
      let bodyRows = rawBodyRows.map((row) =>
        row
          .filter((_, idx) => !priceColIndexes.has(idx))
          .map((cell) => stripDuplicatePriceText(cell)),
      )

      if (bodyRows.length > 0 && bodyRows[0].length >= 3) {
        if (headerCells && headerCells.length >= 3) {
          headerCells = [headerCells[0], `${headerCells[1]} & ${headerCells[2]}`]
        }
        bodyRows = bodyRows.map((r) => [r[0], r[2] ? `${r[1]} (${r[2]})` : r[1]])
      }

      const isSecondColEmpty =
        bodyRows.length > 0 &&
        bodyRows[0].length === 2 &&
        bodyRows.every((r) => !r[1] || r[1] === '-')

      if (isSecondColEmpty) {
        if (headerCells) headerCells = [headerCells[0]]
        bodyRows = bodyRows.map((r) => [r[0]])
      }

      const colCount = headerCells?.length || bodyRows[0]?.length || 1
      const gridTemplateColumns =
        colCount === 2 ? 'minmax(0, 1fr) minmax(0, 1.2fr)' : 'minmax(0, 1fr)'

      blocks.push(
        <div
          key={`tbl-${i}`}
          className="my-2 w-full overflow-hidden rounded-xl border border-primary/25 bg-white text-[11px]"
        >
          {headerCells && (
            <div
              className="grid border-b border-primary/20 bg-surface text-primary"
              style={{ gridTemplateColumns }}
            >
              {headerCells.map((cell, cIdx) => (
                <div
                  key={cIdx}
                  className="min-w-0 px-2.5 py-1.5 font-bold wrap-break-word whitespace-normal"
                >
                  {formatInlineMarkdown(cell)}
                </div>
              ))}
            </div>
          )}
          <div className="divide-y divide-blush/60">
            {bodyRows.map((cells, rIdx) => (
              <div
                key={rIdx}
                className="grid odd:bg-white even:bg-soft/40"
                style={{ gridTemplateColumns }}
              >
                {cells.map((cell, cIdx) => (
                  <div
                    key={cIdx}
                    className="min-w-0 px-2.5 py-1.5 wrap-break-word whitespace-normal text-accent"
                  >
                    {formatInlineMarkdown(cell || '-')}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>,
      )
      continue
    }

    if (!trimmed) {
      blocks.push(<span key={`sp-${i}`} className="block h-1" />)
    } else {
      let lineToClean = rawLine.replace(/^\s*[-•*]\s+/, '• ')
      const boldMarkerCount = (lineToClean.match(/\*\*/g) || []).length
      if (boldMarkerCount === 1) {
        lineToClean = lineToClean.replace(/\*\*/g, '')
        if (/^\s*\d+\.\s+/.test(lineToClean)) {
          lineToClean = `**${lineToClean.trim()}**`
        }
      }

      const cleanLine = stripDuplicatePriceText(lineToClean)
      if (cleanLine && cleanLine !== '•') {
        blocks.push(
          <span key={`ln-${i}`} className="block">
            {formatInlineMarkdown(cleanLine)}
          </span>,
        )
      }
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

  if (raw.startsWith('/img/')) return raw

  if (raw.startsWith('http') && !raw.includes('localhost:8080/images/')) {
    return raw
  }

  if (raw.includes('/images/')) {
    return `/ai/images/${raw.split('/images/')[1]}`
  }

  if (raw.startsWith('http')) return raw
  return `/ai/images/${raw.replace(/^\/?/, '')}`
}

function detectRequestedCakeType(text) {
  const normalized = String(text || '').toLowerCase().replace(/\s+/g, ' ')
  if (/\bmidi\b/.test(normalized) && !/\bwhole\b/.test(normalized)) return 'midi_only'
  if (/whole\s*(?:&|dan|\/)\s*large/.test(normalized)) return 'whole_large'
  if (/\bwhole\b/.test(normalized) && !/\bmidi\b/.test(normalized)) return 'whole_only'
  return ''
}

function detectDarkColorIntent(text) {
  return /(warna\s*(gelap|tua|pekat|bold|hitam|merah|navy|maroon|ungu\s*tua|hijau\s*tua)|gelap|dark|merah\s*tua|hitam|maroon|navy)/i.test(
    String(text || ''),
  )
}

function detectMultiColorIntent(text) {
  return /(2\s*warna|3\s*warna|multi\s*warna|banyak\s*warna|warna[- ]warni|gradasi|kombinasi\s*warna|pink.*biru|biru.*pink|ungu.*pink|pink.*ungu)/i.test(
    String(text || ''),
  )
}

function isCakeDarkFromMetadata(cake) {
  const metaBlob = [
    cake?.label,
    cake?.title,
    cake?.name,
    cake?.tema,
    cake?.warna,
    cake?.color,
    cake?.deskripsi,
    cake?.description,
    cake?.gambar,
    cake?.image_url,
    cake?.filename,
  ]
    .filter(Boolean)
    .join(' ')
  return detectDarkColorIntent(metaBlob)
}

function isCakeMultiColorFromMetadata(cake) {
  const metaBlob = [
    cake?.label,
    cake?.title,
    cake?.name,
    cake?.tema,
    cake?.warna,
    cake?.color,
    cake?.deskripsi,
    cake?.description,
    cake?.gambar,
    cake?.image_url,
    cake?.filename,
  ]
    .filter(Boolean)
    .join(' ')
  return detectMultiColorIntent(metaBlob)
}

function isVariantAllowedForType(variantName, cakeType) {
  const normalized = String(variantName || '').toLowerCase().replace(/\s+/g, '')

  if (cakeType === 'midi_only') {
    return /midi/.test(normalized) && !/whole|large/.test(normalized)
  }

  if (cakeType === 'whole_large' || cakeType === 'whole_only') {
    return /(?:whole|large)/.test(normalized) && !/midi/.test(normalized)
  }

  return true
}

function getAlignedCakeTitle(rawLabel, variantName) {
  const label = String(rawLabel || '').trim()
  const variant = String(variantName || '').toLowerCase()

  if (/midi\s*&\s*large/i.test(label)) {
    if (/\bwhole\b/.test(variant)) return 'Whole Cake'
    if (/\blarge\b/.test(variant)) return 'Large Cake'
    if (/\bmidi\b/.test(variant)) return 'Midi Cake'
  }

  return label || 'Inspirasi Kue'
}

function normalizeCakeVariantForType(
  cake,
  cakeType,
  prefersDarkColor = false,
  prefersMultiColor = false,
  minBudget = null,
) {
  const variants = Array.isArray(cake?.varian) ? cake.varian : []
  const currentVariant = cake?.varian_cocok || variants[0] || null

  const typeFiltered = cakeType
    ? variants.filter((v) => isVariantAllowedForType(v?.nama, cakeType))
    : variants

  const rawPool =
    typeFiltered.length > 0
      ? typeFiltered
      : currentVariant && (!cakeType || isVariantAllowedForType(currentVariant?.nama, cakeType))
        ? [currentVariant]
        : []

  const pool =
    minBudget != null
      ? rawPool.filter((v) => v?.harga == null || Number(v.harga) >= minBudget)
      : rawPool

  if (pool.length === 0) return null

  let chosen =
    (currentVariant && pool.some((v) => v?.nama === currentVariant?.nama) ? currentVariant : null) ||
    pool[0]

  const rawLabel = String(cake?.label || cake?.title || cake?.name || '')
  const isBoucake = /\bboucake\b/i.test(rawLabel) && !/buah|cupcake/i.test(rawLabel)
  const needsMultiColor = prefersMultiColor || isCakeMultiColorFromMetadata(cake) || isBoucake

  if (needsMultiColor) {
    const multiColorVariant = pool.find((v) =>
      /(maks\.?\s*3\s*warna|3\s*warna|15\s*cm)/i.test(String(v?.nama || '')),
    )
    if (multiColorVariant) {
      chosen = multiColorVariant
    } else if (/maks\.?\s*1\s*warna/i.test(String(chosen?.nama || ''))) {
      chosen = {
        ...chosen,
        nama: '15 cm (maks. 3 warna)',
        harga: 200000,
      }
    }
  }

  const isDarkNeeded = prefersDarkColor || isCakeDarkFromMetadata(cake)
  if (isDarkNeeded) {
    const darkVariant = pool.find((v) =>
      /(gelap|dark|pekat|tua|bold)/i.test(String(v?.nama || '')),
    )
    if (darkVariant) {
      chosen = darkVariant
    } else if (/soft/i.test(String(chosen?.nama || ''))) {
      const updatedName = String(chosen.nama).replace(/warna\s*soft/i, 'warna gelap')
      const overridePrice = VARIANT_PRICE_OVERRIDES[updatedName.toLowerCase()]
      chosen = {
        ...chosen,
        nama: updatedName,
        ...(overridePrice != null ? { harga: overridePrice } : {}),
      }
    }
  }

  const alignedTitle = getAlignedCakeTitle(rawLabel, chosen?.nama)

  return {
    ...cake,
    displayTitle: alignedTitle,
    varian_cocok: chosen,
  }
}

function renderMessageText(rawText) {
  const lines = String(rawText || '').split('\n')

  const normalizedLines = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i].trim()
    if (/^[-•*]\s+/.test(line)) {
      const bulletLines = []
      while (i < lines.length && /^[-•*]\s+/.test(lines[i].trim())) {
        bulletLines.push(lines[i])
        i += 1
      }

      const rawBullets = bulletLines.map((b) => b.trim().replace(/^[-•*]\s+/, ''))

      const isAttributeDescriptionList = rawBullets.some((b) =>
        /^\*{0,2}(jenis|tema|varian(?:\s+yang\s+pas)?|harga|cocok untuk|warna|dekorasi)\s*:?\*{0,2}/i.test(b),
      )

      const isPureVariantTable =
        !isAttributeDescriptionList &&
        rawBullets.length >= 2 &&
        rawBullets.every((b) => /(cm|pcs|bento|cupcake|orang|porsi|warna)/i.test(b))

      if (isPureVariantTable) {
        const parsedRows = rawBullets.map((b) => {
          const isRecommended = /←|yang\s*pas/i.test(b)
          const [col1, col2] = parseVariantAndPortion(b)
          return {
            col1: isRecommended ? `**${col1}**` : col1,
            col2: isRecommended && col2 ? `**${col2} ✓**` : col2,
          }
        })

        const hasPortionValues = parsedRows.some((r) => /\b(?:porsi|orang|±)\b/i.test(r.col2))
        const hasAnyCol2 = parsedRows.some((r) => Boolean(r.col2))

        if (hasAnyCol2) {
          normalizedLines.push(
            hasPortionValues
              ? '| Ukuran / Varian | Estimasi Porsi |'
              : '| Kategori / Varian | Keterangan |',
          )
          normalizedLines.push('| --- | --- |')
          for (const row of parsedRows) {
            normalizedLines.push(`| ${row.col1} | ${row.col2 || '-'} |`)
          }
        } else {
          normalizedLines.push('| Pilihan Ukuran / Varian |')
          normalizedLines.push('| --- |')
          for (const row of parsedRows) {
            normalizedLines.push(`| ${row.col1} |`)
          }
        }
        continue
      }

      for (const bullet of rawBullets) {
        if (/^\*{0,2}harga\s*:?\*{0,2}/i.test(bullet)) {
          continue
        }

        const cleanBullet = stripDuplicatePriceText(bullet)
        if (!cleanBullet) continue

        if (cleanBullet.includes('•')) {
          const subPoints = cleanBullet
            .split(/\s*•\s*/)
            .map((s) => s.trim())
            .filter(Boolean)
          normalizedLines.push(`• ${subPoints[0]}`)
          subPoints.slice(1).forEach((sp) => {
            normalizedLines.push(`  • ${sp}`)
          })
        } else {
          normalizedLines.push(`• ${cleanBullet}`)
        }
      }
      continue
    }

    const cleanedLine = lines[i].replace(/\s*[–—-]\s*label:\s*[a-z0-9\s]+/gi, '')
    normalizedLines.push(cleanedLine)
    i += 1
  }

  return formatChatText(normalizedLines.join('\n'))
}

function CakeInspirationCard({ cake, idx, onSelect, onPreview }) {
  const imgUrl = resolveCakeImage(cake)
  const title =
    cake.displayTitle || cake.label || cake.title || cake.name || `Inspirasi #${idx + 1}`
  const variantName = cake.varian_cocok?.nama || cake.varian?.[0]?.nama || ''
  const price = cake.varian_cocok?.harga ?? cake.varian?.[0]?.harga ?? cake.estimated_price
  const variantCount = Array.isArray(cake.varian) ? cake.varian.length : 0

  return (
    <div className="my-2 flex items-center gap-2.5 overflow-hidden rounded-xl border border-primary/30 bg-white p-2 shadow-xs">
      {imgUrl && (
        <button
          type="button"
          onClick={() => onPreview({ src: imgUrl, title })}
          aria-label={`Perbesar gambar ${title}`}
          className="size-20 shrink-0 cursor-pointer overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <img
            src={imgUrl}
            alt={title}
            className="size-full object-cover transition hover:scale-105"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.parentElement.style.display = 'none'
            }}
          />
        </button>
      )}
      <div className="min-w-0 flex-1 text-[11px]">
        <p className="truncate font-bold capitalize text-primary">{title}</p>
        {variantName && (
          <p className="mt-0.5 line-clamp-2 text-[10px] text-accent/85">{variantName}</p>
        )}
        {variantCount > 1 && (
          <p className="mt-0.5 text-[9px] font-semibold text-primary/70">
            {variantCount} varian tersedia
          </p>
        )}
        {price != null && (
          <p className="mt-1 font-extrabold text-accent">
            Mulai Rp{Number(price).toLocaleString('id-ID')}
          </p>
        )}
        <button
          type="button"
          onClick={() => onSelect(cake)}
          className="mt-1.5 w-full cursor-pointer rounded-full bg-primary py-1 text-center text-[10px] font-bold text-white transition hover:bg-accent"
        >
          Pilih Referensi
        </button>
      </div>
    </div>
  )
}

function splitClosingParagraph(text) {
  const match = String(text || '').match(
    /\n+(?=(?:Kamu bisa langsung|Catatan:|Semua (?:pilihan|varian)|Kalau (?:ada|Anda|kamu)|Silakan beri tahu|Mau info|Jika (?:ada|kamu)|Apakah ada)[^\n]*$)/i,
  )
  if (!match || match.index == null) {
    return { body: text, closing: '' }
  }
  return {
    body: text.slice(0, match.index),
    closing: text.slice(match.index).trim(),
  }
}

function isSingleCakeVariantNumberedList(text) {
  const str = String(text || '')
  const hasSingleTypeHeader = /jenis\s*kue\s*:|varian\s*yang\s*tersedia\s*:/i.test(str)
  const numberedLines = str.match(/^\s*(?:#{1,4}\s*)?(?:\*{1,2}\s*)?\d+\.\s+.+$/gm) || []
  if (numberedLines.length === 0) return false

  const allLinesAreVariantSizes = numberedLines.every((line) =>
    /^\s*(?:#{1,4}\s*)?(?:\*{1,2}\s*)?\d+\.\s+\*{0,2}(?:\d+\s*(?:\+\s*\d+\s*)?cm|midi|large|whole|bento|cupcake|pcs)/i.test(
      line,
    ),
  )

  const allLinesAreVariantOptions = numberedLines.every((line) =>
    /^\s*(?:#{1,4}\s*)?(?:\*{1,2}\s*)?\d+\.\s+\*{0,2}(?:simple|gambar)\s+warna\s+(?:soft|gelap)\*{0,2}/i.test(
      line,
    ),
  )

  return (
    (hasSingleTypeHeader && allLinesAreVariantSizes) ||
    (numberedLines.length >= 2 && allLinesAreVariantOptions)
  )
}

function expandSummaryTableToPerCakeSections(text, prefersDarkColor = false) {
  const lines = String(text || '').split('\n')
  const out = []
  let i = 0
  let itemCounter = 1

  while (i < lines.length) {
    if (isTableRow(lines[i])) {
      const tableLines = []
      while (i < lines.length && isTableRow(lines[i])) {
        tableLines.push(lines[i])
        i += 1
      }

      const hasSeparator = tableLines.length >= 2 && isSeparatorRow(tableLines[1])
      const headerCells = hasSeparator ? parseTableCells(tableLines[0]) : []
      const firstHeader = (headerCells[0] || '').toLowerCase().trim()
      const isNumberedColumn = /^(no\.?|#|nomor)$/i.test(firstHeader)
      const isMultiCakeTable =
        isNumberedColumn || /jenis|kue|desain|pilihan|kategori|tema|deskripsi/i.test(firstHeader)

      if (isMultiCakeTable) {
        const bodyLines = hasSeparator ? tableLines.slice(2) : tableLines
        for (const rowLine of bodyLines) {
          const cells = parseTableCells(rowLine)
          const contentCells = isNumberedColumn ? cells.slice(1) : cells
          const rowNum = isNumberedColumn && /^\d+$/.test(cells[0]) ? cells[0] : itemCounter

          const cakeTitle = contentCells[0] || `Pilihan ${rowNum}`
          let variantInfo = contentCells[1] ? stripDuplicatePriceText(contentCells[1]) : ''
          const portionInfo = contentCells[2] ? stripDuplicatePriceText(contentCells[2]) : ''

          const rowIsDark = prefersDarkColor || detectDarkColorIntent(`${cakeTitle} ${variantInfo}`)
          if (rowIsDark && /warna\s*soft/i.test(variantInfo)) {
            variantInfo = variantInfo.replace(/warna\s*soft/i, 'warna gelap')
          }

          out.push(`${rowNum}. ${cakeTitle}`)
          if (variantInfo) {
            out.push(`• Varian: ${variantInfo}${portionInfo ? ` (${portionInfo})` : ''}`)
          }
          out.push('')
          itemCounter += 1
        }
        continue
      }

      out.push(...tableLines)
      continue
    }

    out.push(lines[i])
    i += 1
  }

  return out.join('\n')
}

function splitNumberedSectionAfterVariant(section) {
  const lines = String(section || '').split('\n')
  const variantIndex = lines.findIndex((line) =>
    /^\s*(?:[-•*]\s*)?(?:\*\*)?varian(?:\s+yang\s+pas)?\s*:?\*{0,2}/i.test(line),
  )

  if (variantIndex < 0) {
    return { beforeVariant: section, afterVariant: '' }
  }

  return {
    beforeVariant: lines.slice(0, variantIndex + 1).join('\n'),
    afterVariant: lines.slice(variantIndex + 1).join('\n'),
  }
}

function renderMessageWithInlineCards(
  rawText,
  cakes = [],
  onSelectCake,
  onPreviewCake,
  userPrompt = '',
  classification = null,
) {
  const sourceText = normalizeNumberedMarkers(rawText)

  if (isUnrecognizedReply(sourceText, classification)) {
    return { elements: renderMessageText(sourceText), remainingCakes: [] }
  }

  const combinedContext = `${userPrompt} ${sourceText}`
  const requestedCakeType = detectRequestedCakeType(combinedContext)
  const prefersDarkColor = detectDarkColorIntent(userPrompt)
  const prefersMultiColor = detectMultiColorIntent(combinedContext)
  const minBudget = parseMinBudgetFromPrompt(userPrompt)

  const compatibleCakes = Array.isArray(cakes)
    ? cakes
        .map((cake) =>
          normalizeCakeVariantForType(
            cake,
            requestedCakeType,
            prefersDarkColor,
            prefersMultiColor,
            minBudget,
          ),
        )
        .filter(Boolean)
    : []

  if (compatibleCakes.length === 0) {
    return { elements: renderMessageText(sourceText), remainingCakes: [] }
  }

  const { body: mainBody, closing: closingFooter } = splitClosingParagraph(sourceText)
  const elements = []
  let remaining = [...compatibleCakes]

  const studioSplitRegex = /\n+(?=Selain karya studio di atas)/i
  let aiTextPart = mainBody
  if (studioSplitRegex.test(mainBody) && remaining[0]?.source === 'gallery_portfolio') {
    const [studioIntro, restText] = mainBody.split(studioSplitRegex)
    const studioCake = remaining.shift()
    elements.push(
      <div key="studio-sec" className="space-y-1.5">
        <div>{renderMessageText(studioIntro)}</div>
        <CakeInspirationCard
          cake={studioCake}
          idx={0}
          onSelect={onSelectCake}
          onPreview={onPreviewCake}
        />
      </div>,
    )
    aiTextPart = restText || ''
  }

  const normalizedAiText = expandSummaryTableToPerCakeSections(aiTextPart, prefersDarkColor)

  const numberedSectionRegex = /(?=^\s*(?:---\s*\n+)?(?:#{1,4}\s*)?(?:\*{1,2}\s*)?\d+\.\s+)/m
  const hasNumberedItems = /^\s*(?:#{1,4}\s*)?(?:\*{1,2}\s*)?1\.\s+/m.test(normalizedAiText)

  if (isSingleCakeVariantNumberedList(normalizedAiText)) {
    const asBullets = normalizedAiText.replace(
      /^\s*(?:#{1,4}\s*)?(?:\*{1,2}\s*)?\d+\.\s+/gm,
      '- ',
    )
    elements.push(<div key="single-cake-variants">{renderMessageText(asBullets)}</div>)
  } else if (hasNumberedItems && remaining.length > 0) {
    const sections = normalizedAiText.split(numberedSectionRegex)
    sections.forEach((section, sIdx) => {
      const cleanedSection = section.replace(/^\s*---\s*\n+/, '').replace(/\n+\s*---\s*$/, '')
      const numberedMatch = cleanedSection.match(
        /^\s*(?:#{1,4}\s*)?(?:\*{1,2}\s*)?(\d+)\.\s+/,
      )
      if (!numberedMatch) {
        if (cleanedSection.trim()) {
          elements.push(<div key={`pre-${sIdx}`}>{renderMessageText(cleanedSection)}</div>)
        }
        return
      }
      const cake = remaining.shift() || null
      const { beforeVariant, afterVariant } = splitNumberedSectionAfterVariant(cleanedSection)
      elements.push(
        <div
          key={`num-${sIdx}`}
          className="space-y-1.5 border-t border-primary/15 pt-2.5 first:border-t-0 first:pt-0"
        >
          <div>{renderMessageText(beforeVariant)}</div>
          {cake && (
            <CakeInspirationCard
              cake={cake}
              idx={sIdx}
              onSelect={onSelectCake}
              onPreview={onPreviewCake}
            />
          )}
          {afterVariant.trim() && <div>{renderMessageText(afterVariant)}</div>}
        </div>,
      )
    })
  } else if (normalizedAiText.trim()) {
    elements.push(<div key="ai-body">{renderMessageText(normalizedAiText)}</div>)
  }

  if (remaining.length > 0) {
    elements.push(
      <div key="rem-cards" className="space-y-2 pt-1">
        {remaining.slice(0, 4).map((cake, idx) => (
          <CakeInspirationCard
            key={idx}
            cake={cake}
            idx={idx}
            onSelect={onSelectCake}
            onPreview={onPreviewCake}
          />
        ))}
      </div>,
    )
  }

  if (closingFooter) {
    elements.push(
      <div key="closing-footer" className="pt-1">
        {renderMessageText(closingFooter)}
      </div>,
    )
  }

  return { elements, remainingCakes: [] }
}

export default function ChatWidget() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [text, setText] = useState('')
  const [attachedFile, setAttachedFile] = useState(null)
  const [attachedPreview, setAttachedPreview] = useState('')
  const [attachedLabel, setAttachedLabel] = useState('')
  const [attachmentError, setAttachmentError] = useState('')
  const [loading, setLoading] = useState(false)
  const [previewImage, setPreviewImage] = useState(null)
  const [showLauncherLabel, setShowLauncherLabel] = useState(false)

  const listRef = useRef(null)
  const imageInputRef = useRef(null)
  const attachmentRequestRef = useRef(0)

  useEffect(() => {
    const showFrame = window.requestAnimationFrame(() => setShowLauncherLabel(true))
    const hideTimer = window.setTimeout(() => setShowLauncherLabel(false), 6000)

    return () => {
      window.cancelAnimationFrame(showFrame)
      window.clearTimeout(hideTimer)
    }
  }, [])

  useEffect(() => {
    const show = (event) => {
      setOpen(true)

      const imageUrl = event?.detail?.imageUrl
      if (!imageUrl) return

      const requestId = attachmentRequestRef.current + 1
      attachmentRequestRef.current = requestId
      setAttachedFile(null)
      setAttachedPreview(imageUrl)
      setAttachedLabel(event.detail.name || 'Referensi dari galeri')
      setAttachmentError('')

      fetch(imageUrl)
        .then((response) => {
          if (!response.ok) throw new Error('Gagal memuat foto referensi')
          return response.blob()
        })
        .then((blob) => {
          if (attachmentRequestRef.current !== requestId) return

          const extension = blob.type?.split('/')[1] || 'jpg'
          const safeName =
            String(event.detail.name || 'referensi-galeri')
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/^-|-$/g, '') || 'referensi-galeri'
          const file = new File(
            [blob],
            `${safeName}.${extension.replace(/[^a-z0-9]/gi, '') || 'jpg'}`,
            { type: blob.type || 'image/jpeg' },
          )

          setAttachedFile(file)
        })
        .catch(() => {
          if (attachmentRequestRef.current === requestId) {
            setAttachmentError('Foto referensi belum bisa dilampirkan. Coba unggah foto secara manual.')
          }
        })
    }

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

  useEffect(() => {
    if (!previewImage) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setPreviewImage(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [previewImage])

  const handlePickImage = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    attachmentRequestRef.current += 1
    setAttachedFile(file)
    setAttachedLabel(file.name)
    setAttachmentError('')
    const reader = new FileReader()
    reader.onload = () => setAttachedPreview(String(reader.result || ''))
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const clearAttachment = () => {
    attachmentRequestRef.current += 1
    setAttachedFile(null)
    setAttachedPreview('')
    setAttachedLabel('')
    setAttachmentError('')
  }

  const handleUseCakeInspiration = (cake) => {
    const displayLabel = cake?.displayTitle || cake?.label || 'cake'
    const variantName = cake?.varian_cocok?.nama || cake?.varian?.[0]?.nama || ''
    const rawImg = resolveCakeImage(cake)
    const fullImageUrl = rawImg
      ? rawImg.startsWith('http')
        ? rawImg
        : `${window.location.origin}${rawImg}`
      : ''

    const queryParams = new URLSearchParams({
      jenis: displayLabel,
      ref: `${displayLabel}${variantName ? ` - ${variantName}` : ''}`,
      source: 'ai',
      ...(fullImageUrl ? { foto: fullImageUrl } : {}),
    })

    setOpen(false)
    navigate(`/pesan?${queryParams.toString()}`, {
      state: {
        inspirationImageUrl: fullImageUrl,
        inspirationLabel: displayLabel,
        inspirationVariant: variantName,
        inspirationPrice: cake?.varian_cocok?.harga ?? cake?.varian?.[0]?.harga ?? null,
        inspirationSource: 'ai',
      },
    })
  }

  const handleCustomOrder = () => {
    setOpen(false)
    navigate('/pesan')
  }

  const submitMessage = async (rawText, file = null, preview = '') => {
    const trimmed = String(rawText || '').trim()
    if ((!trimmed && !file) || loading) return

    const displayContent = trimmed || 'Tolong analisis dan carikan referensi mirip foto kue ini.'
    const apiContent = buildApiPromptWithImageContext(trimmed, Boolean(file))

    const nextMessages = [
      ...messages,
      {
        role: 'user',
        content: displayContent,
        apiContent,
        previewUrl: preview || null,
      },
    ]

    setMessages(nextMessages)
    setText('')
    setAttachedFile(null)
    setAttachedPreview('')
    setAttachedLabel('')
    setAttachmentError('')

    const matchedSpecialMenus = !file ? findMatchingCatalogSpecialMenus(trimmed) : []
    if (matchedSpecialMenus.length > 0) {
      setMessages((prev) => [
        ...prev,
        buildSpecialMenuAssistantResponse(matchedSpecialMenus, trimmed),
      ])
      return
    }

    // Jika user menanyakan rekomendasi harga di atas nominal tertentu (misal > 150.000),
    // tampilkan pilihan ukuran besar & paket premium dari katalog resmi /pesan
    const minBudget = !file ? parseMinBudgetFromPrompt(trimmed) : null
    if (minBudget != null && minBudget >= 150000) {
      setMessages((prev) => [...prev, buildHighBudgetCatalogResponse(minBudget)])
      return
    }

    setLoading(true)

    try {
      const pureBase64 = file ? await fileToPureBase64(file) : null
      const apiPayload = nextMessages
        .filter((m) => !m.isError)
        .map((m) => ({
          role: m.role,
          content: m.apiContent || m.content,
        }))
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

  const send = (e) => {
    e.preventDefault()
    submitMessage(text, attachedFile, attachedPreview)
  }

  const showQuickPrompts = messages.length === 1 && !loading

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buka chat Creemy"
        className="group fixed right-4 bottom-4 z-50 grid size-15 cursor-pointer place-items-center rounded-t-4xl rounded-b-none border-2 border-white bg-primary p-1.5 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <img
          src="/img/logo.webp"
          alt=""
          className="size-full rounded-t-3xl rounded-b-none border border-white/80 bg-surface object-contain"
        />
        <span
          aria-hidden="true"
          className={`chat-launcher-label pointer-events-none absolute right-0 bottom-[calc(100%+0.35rem)] rounded-2xl border-2 border-primary bg-soft px-3 py-2 text-center text-[10px] leading-tight font-bold text-primary shadow-lg ${
            showLauncherLabel ? 'chat-launcher-label-visible' : ''
          }`}
        >
          Tanya Creemy AI
        </span>
      </button>
    )
  }

  return (
    <section
      aria-label="Chat Creemy"
      className="chat-panel-enter fixed inset-0 z-50 flex flex-col overflow-hidden bg-white md:inset-auto md:right-4 md:bottom-4 md:h-[min(780px,calc(100dvh-2rem))] md:w-97.5 md:rounded-3xl md:border md:border-blush md:shadow-2xl"
    >
      <header className="flex items-center gap-4 bg-primary px-6 py-4 text-white">
        <img src="/img/logo.webp" alt="" className="h-10 w-8" />
        <div className="flex-1">
          <h2 className="font-display text-2xl">Creemy AI</h2>
          <p className="text-xs">Asisten kue 24/7</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Tutup chat"
          className="grid size-10 cursor-pointer place-items-center rounded-full transition duration-200 hover:scale-110 hover:bg-white/15 focus-visible:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="size-6" strokeWidth={2.5} />
        </button>
      </header>

      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-[13px]">
        {messages.map((m, i) => {
          const previousUserMsg =
            i > 0 && messages[i - 1]?.role === 'user' ? messages[i - 1].content : ''
          const showCategoryBadge =
            m.role === 'assistant' &&
            isClassificationRecognized(m.classification) &&
            !isUnrecognizedReply(m.content, m.classification)

          return m.role === 'user' ? (
            <div key={i} className="ml-auto flex w-fit max-w-[82%] flex-col items-end gap-1.5">
              {m.previewUrl && (
                <img
                  src={m.previewUrl}
                  alt="Lampiran referensi kue"
                  className="max-h-40 rounded-xl border border-accent object-cover"
                />
              )}
              <p className="rounded-xl rounded-br-none bg-accent p-3 wrap-break-word whitespace-pre-line text-white">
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
              {showCategoryBadge && (
                <div className="inline-block rounded-full border border-primary/30 bg-white px-2.5 py-0.5 text-[11px] font-bold capitalize text-primary">
                  Kategori:{' '}
                  {typeof m.classification === 'string'
                    ? m.classification
                    : m.classification.label || m.classification.class}
                </div>
              )}

              <div className="space-y-1.5 wrap-break-word">
                {renderMessageWithInlineCards(
                  m.content,
                  m.cakes,
                  handleUseCakeInspiration,
                  setPreviewImage,
                  previousUserMsg,
                  m.classification,
                ).elements}
              </div>

              {i > 0 && !m.isError && (
                <div className="space-y-2 border-t border-blush pt-2.5">
                  <button
                    type="button"
                    onClick={handleCustomOrder}
                    className="w-full cursor-pointer rounded-full border border-primary bg-accent py-2 text-center text-xs font-bold text-white transition hover:bg-primary hover:text-white"
                  >
                    Custom Kue Sendiri
                  </button>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-primary/35 bg-white px-3 py-2 text-center text-[11px] font-bold text-primary transition hover:border-primary hover:bg-surface"
                  >
                    Butuh bantuan lebih lanjut? Hubungi WhatsApp
                  </a>
                </div>
              )}
            </div>
          )
        })}

        {showQuickPrompts && (
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-semibold text-primary/80">Contoh yang bisa kamu tanyakan:</p>
            <div className="flex flex-col items-end gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => submitMessage(prompt)}
                  className="cursor-pointer rounded-full border border-primary/35 bg-white px-3 py-1.5 text-right text-[11px] font-medium text-primary transition hover:border-primary hover:bg-surface"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div
            role="status"
            aria-label="Creemy sedang mengetik"
            className="chat-typing-indicator w-fit rounded-xl border border-primary bg-soft px-3.5 py-3"
          >
            <span className="chat-typing-dot" />
            <span className="chat-typing-dot" />
            <span className="chat-typing-dot" />
          </div>
        )}
      </div>

      {attachedPreview && (
        <div className="mx-4 mb-1">
          <div className="flex items-center gap-2 rounded-xl border border-blush bg-soft px-3 py-1.5 text-xs text-primary">
            <img src={attachedPreview} alt="Preview" className="size-9 rounded-lg object-cover" />
            <span className="min-w-0 flex-1 truncate">{attachedFile?.name || attachedLabel}</span>
            <button
              type="button"
              onClick={clearAttachment}
              aria-label="Hapus lampiran foto"
              className="cursor-pointer font-bold text-accent hover:opacity-75"
            >
              <X className="size-4" strokeWidth={2.5} />
            </button>
          </div>
          {attachmentError && <p className="mt-1 text-[11px] font-semibold text-accent">{attachmentError}</p>}
        </div>
      )}

      <p className="px-4 text-center text-[11px] leading-relaxed text-accent">
        AI memberi referensi dari katalog. Untuk desain yang berbeda, gunakan Custom Kue Sendiri.
      </p>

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

      {previewImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau gambar ${previewImage.title}`}
            onClick={() => setPreviewImage(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[92dvh] max-w-[92dvw]"
            >
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                aria-label="Tutup pratinjau"
                className="absolute right-3 top-3 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-white/95 text-primary shadow-lg transition hover:bg-primary hover:text-white"
              >
                <X className="size-6" strokeWidth={2.5} />
              </button>
              <img
                src={previewImage.src}
                alt={previewImage.title}
                className="max-h-[92dvh] max-w-[92dvw] rounded-2xl object-contain shadow-2xl"
              />
            </div>
          </div>,
          document.body,
        )}
    </section>
  )
}