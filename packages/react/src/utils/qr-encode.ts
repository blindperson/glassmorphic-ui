/**
 * Dependency-free ISO/IEC 18004 QR Code encoder (Byte mode, Versions 1-10, EC levels L/M/Q/H).
 * Produces genuinely scannable QR matrices with Reed-Solomon error correction and optimal masking.
 */

export type QRLevel = 'L' | 'M' | 'Q' | 'H'

type BlockSpec = [ecPerBlock: number, g1Blocks: number, g1Data: number, g2Blocks: number, g2Data: number]

// Versions 1..10 EC block specifications from ISO/IEC 18004 Table 9
const EC_SPECS: Record<QRLevel, BlockSpec[]> = {
  L: [
    [7, 1, 19, 0, 0],
    [10, 1, 34, 0, 0],
    [15, 1, 55, 0, 0],
    [20, 1, 80, 0, 0],
    [26, 1, 108, 0, 0],
    [18, 2, 68, 0, 0],
    [20, 2, 78, 0, 0],
    [24, 2, 97, 0, 0],
    [30, 2, 116, 0, 0],
    [18, 2, 68, 2, 69],
  ],
  M: [
    [10, 1, 16, 0, 0],
    [16, 1, 28, 0, 0],
    [26, 1, 44, 0, 0],
    [18, 2, 32, 0, 0],
    [24, 2, 43, 0, 0],
    [16, 4, 27, 0, 0],
    [18, 4, 31, 0, 0],
    [22, 2, 38, 2, 39],
    [22, 3, 36, 2, 37],
    [26, 4, 43, 1, 44],
  ],
  Q: [
    [13, 1, 13, 0, 0],
    [22, 1, 22, 0, 0],
    [18, 2, 17, 0, 0],
    [26, 2, 24, 0, 0],
    [18, 2, 15, 2, 16],
    [24, 4, 19, 0, 0],
    [18, 2, 14, 4, 15],
    [22, 4, 18, 2, 19],
    [20, 4, 16, 4, 17],
    [24, 6, 19, 2, 20],
  ],
  H: [
    [17, 1, 9, 0, 0],
    [28, 1, 16, 0, 0],
    [22, 2, 13, 0, 0],
    [16, 4, 9, 0, 0],
    [22, 2, 11, 2, 12],
    [28, 4, 15, 0, 0],
    [26, 4, 13, 1, 14],
    [26, 4, 14, 2, 15],
    [24, 4, 12, 4, 13],
    [28, 6, 15, 2, 16],
  ],
}

const ALIGNMENT_CENTERS: number[][] = [
  [],
  [6, 18],
  [6, 22],
  [6, 26],
  [6, 30],
  [6, 34],
  [6, 22, 38],
  [6, 24, 42],
  [6, 26, 46],
  [6, 28, 50],
]

const FORMAT_EC_BITS: Record<QRLevel, number> = {
  L: 0b01,
  M: 0b00,
  Q: 0b11,
  H: 0b10,
}

// GF(256) lookup tables with primitive polynomial 0x11d
const GF_EXP = new Uint8Array(512)
const GF_LOG = new Uint8Array(256)
{
  let x = 1
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x
    GF_LOG[x] = i
    x <<= 1
    if (x & 0x100) x ^= 0x11d
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255]
  }
}

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0
  return GF_EXP[GF_LOG[a] + GF_LOG[b]]
}

function rsGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1])
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1)
    const factor = GF_EXP[i]
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j]
      next[j + 1] ^= gfMul(poly[j], factor)
    }
    poly = next
  }
  return poly
}

function rsEncode(data: Uint8Array, ecCount: number): Uint8Array {
  const gen = rsGeneratorPoly(ecCount)
  const remainder = new Uint8Array(ecCount)
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ remainder[0]
    remainder.copyWithin(0, 1)
    remainder[ecCount - 1] = 0
    for (let j = 0; j < ecCount; j++) {
      remainder[j] ^= gfMul(gen[j + 1], factor)
    }
  }
  return remainder
}

function toUtf8Bytes(input: string): Uint8Array {
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(input)
  }
  const bytes: number[] = []
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i)
    if (code < 0x80) bytes.push(code)
    else if (code < 0x800) bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f))
    else bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f))
  }
  return new Uint8Array(bytes)
}

function computeFormatBits(level: QRLevel, mask: number): number {
  const data = (FORMAT_EC_BITS[level] << 3) | mask
  let rem = data << 10
  for (let i = 14; i >= 10; i--) {
    if ((rem >> i) & 1) rem ^= 0x537 << (i - 10)
  }
  return ((data << 10) | rem) ^ 0x5412
}

function computeVersionBits(version: number): number {
  let rem = version << 12
  for (let i = 17; i >= 12; i--) {
    if ((rem >> i) & 1) rem ^= 0x1f25 << (i - 12)
  }
  return (version << 12) | rem
}

function maskCondition(mask: number, row: number, col: number): boolean {
  switch (mask) {
    case 0: return (row + col) % 2 === 0
    case 1: return row % 2 === 0
    case 2: return col % 3 === 0
    case 3: return (row + col) % 3 === 0
    case 4: return (Math.floor(row / 2) + Math.floor(col / 3)) % 2 === 0
    case 5: return ((row * col) % 2) + ((row * col) % 3) === 0
    case 6: return (((row * col) % 2) + ((row * col) % 3)) % 2 === 0
    default: return (((row + col) % 2) + ((row * col) % 3)) % 2 === 0
  }
}

function evaluatePenalty(matrix: Uint8Array, size: number): number {
  let penalty = 0

  // Rule 1: 5+ consecutive same-color modules in row or column
  for (let r = 0; r < size; r++) {
    let runColor = matrix[r * size]
    let runLen = 1
    for (let c = 1; c < size; c++) {
      const color = matrix[r * size + c]
      if (color === runColor) {
        runLen += 1
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5)
        runColor = color
        runLen = 1
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5)
  }
  for (let c = 0; c < size; c++) {
    let runColor = matrix[c]
    let runLen = 1
    for (let r = 1; r < size; r++) {
      const color = matrix[r * size + c]
      if (color === runColor) {
        runLen += 1
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5)
        runColor = color
        runLen = 1
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5)
  }

  // Rule 2: 2x2 blocks of same color
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = matrix[r * size + c]
      if (v === matrix[r * size + c + 1] && v === matrix[(r + 1) * size + c] && v === matrix[(r + 1) * size + c + 1]) {
        penalty += 3
      }
    }
  }

  // Rule 3: Finder-like 1:1:3:1:1 patterns
  const p1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0]
  const p2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1]
  for (let r = 0; r < size; r++) {
    for (let c = 0; c <= size - 11; c++) {
      let m1 = true
      let m2 = true
      for (let k = 0; k < 11; k++) {
        const v = matrix[r * size + c + k]
        if (v !== p1[k]) m1 = false
        if (v !== p2[k]) m2 = false
      }
      if (m1 || m2) penalty += 40
    }
  }
  for (let c = 0; c < size; c++) {
    for (let r = 0; r <= size - 11; r++) {
      let m1 = true
      let m2 = true
      for (let k = 0; k < 11; k++) {
        const v = matrix[(r + k) * size + c]
        if (v !== p1[k]) m1 = false
        if (v !== p2[k]) m2 = false
      }
      if (m1 || m2) penalty += 40
    }
  }

  // Rule 4: Dark/light balance
  let dark = 0
  for (let i = 0; i < matrix.length; i++) dark += matrix[i]
  const pct = (dark * 100) / matrix.length
  const k = Math.floor(Math.abs(pct - 50) / 5)
  penalty += k * 10

  return penalty
}

export function encodeQRMatrix(text: string, level: QRLevel = 'M'): { size: number; modules: Uint8Array } {
  const rawBytes = toUtf8Bytes(text)
  const specs = EC_SPECS[level]

  // Pick smallest version 1..10 that fits Byte mode payload
  let version = 10
  let selectedSpec = specs[9]
  for (let v = 1; v <= 10; v++) {
    const spec = specs[v - 1]
    const totalDataCodewords = spec[1] * spec[2] + spec[3] * spec[4]
    const countBits = v <= 9 ? 8 : 16
    const requiredBits = 4 + countBits + rawBytes.length * 8
    if (requiredBits <= totalDataCodewords * 8) {
      version = v
      selectedSpec = spec
      break
    }
  }

  const [ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data] = selectedSpec
  const totalDataCodewords = g1Blocks * g1Data + g2Blocks * g2Data
  const countBits = version <= 9 ? 8 : 16
  const maxBytes = Math.floor((totalDataCodewords * 8 - 4 - countBits) / 8)
  const payload = rawBytes.length > maxBytes ? rawBytes.subarray(0, maxBytes) : rawBytes

  // Build data bit stream: mode (0100 = Byte), count, payload bytes, terminator, padding
  const bits: number[] = []
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1)
  }
  pushBits(0b0100, 4)
  pushBits(payload.length, countBits)
  for (let i = 0; i < payload.length; i++) pushBits(payload[i], 8)

  const maxBits = totalDataCodewords * 8
  const terminator = Math.min(4, maxBits - bits.length)
  for (let i = 0; i < terminator; i++) bits.push(0)
  while (bits.length % 8 !== 0) bits.push(0)

  const dataCodewords = new Uint8Array(totalDataCodewords)
  let byteIdx = 0
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0
    for (let k = 0; k < 8; k++) b = (b << 1) | bits[i + k]
    dataCodewords[byteIdx++] = b
  }
  const padBytes = [0xec, 0x11]
  let padIdx = 0
  while (byteIdx < totalDataCodewords) {
    dataCodewords[byteIdx++] = padBytes[padIdx % 2]
    padIdx += 1
  }

  // Split into blocks & compute RS EC codewords
  const dataBlocks: Uint8Array[] = []
  const ecBlocks: Uint8Array[] = []
  let offset = 0
  for (let b = 0; b < g1Blocks; b++) {
    const block = dataCodewords.subarray(offset, offset + g1Data)
    offset += g1Data
    dataBlocks.push(block)
    ecBlocks.push(rsEncode(block, ecPerBlock))
  }
  for (let b = 0; b < g2Blocks; b++) {
    const block = dataCodewords.subarray(offset, offset + g2Data)
    offset += g2Data
    dataBlocks.push(block)
    ecBlocks.push(rsEncode(block, ecPerBlock))
  }

  // Interleave data codewords then EC codewords
  const finalCodewords: number[] = []
  const maxDataLen = Math.max(g1Data, g2Data)
  for (let i = 0; i < maxDataLen; i++) {
    for (const block of dataBlocks) {
      if (i < block.length) finalCodewords.push(block[i])
    }
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (const block of ecBlocks) {
      finalCodewords.push(block[i])
    }
  }

  // Initialize matrix & function mask
  const size = version * 4 + 17
  const base = new Uint8Array(size * size)
  const isFunc = new Uint8Array(size * size)

  const setFunc = (r: number, c: number, dark: boolean) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return
    base[r * size + c] = dark ? 1 : 0
    isFunc[r * size + c] = 1
  }

  // Finder patterns + separators
  const drawFinder = (top: number, left: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = top + dr
        const c = left + dc
        if (r < 0 || c < 0 || r >= size || c >= size) continue
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6
        const dark = inOuter && (
          dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
          (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
        )
        setFunc(r, c, dark)
      }
    }
  }
  drawFinder(0, 0)
  drawFinder(0, size - 7)
  drawFinder(size - 7, 0)

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    setFunc(6, i, i % 2 === 0)
    setFunc(i, 6, i % 2 === 0)
  }

  // Alignment patterns
  const centers = ALIGNMENT_CENTERS[version - 1]
  for (const cr of centers) {
    for (const cc of centers) {
      // Skip areas overlapping finder patterns
      if ((cr <= 8 && cc <= 8) || (cr <= 8 && cc >= size - 9) || (cr >= size - 9 && cc <= 8)) continue
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc))
          setFunc(cr + dr, cc + dc, dist === 0 || dist === 2)
        }
      }
    }
  }

  // Reserve format info strips & dark module
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      setFunc(8, i, false)
      setFunc(i, 8, false)
    }
  }
  for (let i = 0; i < 8; i++) {
    setFunc(8, size - 1 - i, false)
    setFunc(size - 1 - i, 8, false)
  }
  setFunc(size - 8, 8, true)

  // Version info (V7+)
  if (version >= 7) {
    const vBits = computeVersionBits(version)
    for (let i = 0; i < 18; i++) {
      const bit = Boolean((vBits >> i) & 1)
      const a = Math.floor(i / 3)
      const b = size - 11 + (i % 3)
      setFunc(a, b, bit)
      setFunc(b, a, bit)
    }
  }

  // Place data bits in upward/downward zigzag
  let bitIndex = 0
  const totalBits = finalCodewords.length * 8
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    const upward = ((right + 1) & 2) === 0
    for (let vert = 0; vert < size; vert++) {
      const row = upward ? size - 1 - vert : vert
      for (let j = 0; j < 2; j++) {
        const col = right - j
        if (isFunc[row * size + col]) continue
        let dark = false
        if (bitIndex < totalBits) {
          dark = Boolean((finalCodewords[bitIndex >> 3] >> (7 - (bitIndex & 7))) & 1)
          bitIndex += 1
        }
        base[row * size + col] = dark ? 1 : 0
      }
    }
  }

  // Evaluate all 8 masks and pick lowest penalty
  let bestMatrix = new Uint8Array(size * size)
  let bestPenalty = Number.POSITIVE_INFINITY

  for (let mask = 0; mask < 8; mask++) {
    const candidate = new Uint8Array(base)
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!isFunc[r * size + c] && maskCondition(mask, r, c)) {
          candidate[r * size + c] ^= 1
        }
      }
    }

    // Write format info for this mask
    const fmt = computeFormatBits(level, mask)
    const fmtPos1: Array<[number, number]> = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
    ]
    const fmtPos2: Array<[number, number]> = [
      [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8], [size - 5, 8], [size - 6, 8], [size - 7, 8],
      [8, size - 8], [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4], [8, size - 3], [8, size - 2], [8, size - 1],
    ]
    for (let i = 0; i < 15; i++) {
      const bit = (fmt >> (14 - i)) & 1
      candidate[fmtPos1[i][0] * size + fmtPos1[i][1]] = bit
      candidate[fmtPos2[i][0] * size + fmtPos2[i][1]] = bit
    }

    const penalty = evaluatePenalty(candidate, size)
    if (penalty < bestPenalty) {
      bestPenalty = penalty
      bestMatrix = candidate
    }
  }

  return { size, modules: bestMatrix }
}
