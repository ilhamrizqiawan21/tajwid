export function clipSamples(times, [first, end], sampleRate, length) {
  if (!times?.[first] || !times[end - 1] || first >= end) throw new RangeError('Rentang kata tidak tersedia')
  const start = first === 0 ? 0 : Math.round(times[first][0] * sampleRate)
  const stop = end === times.length ? length : Math.round(times[end - 1][1] * sampleRate)
  if (!(start >= 0 && start < stop && stop <= length)) throw new RangeError('Batas di luar rekaman')
  return [start, stop]
}

// WAV lokal membuat batas akhir independen dari frame layar, sambil mempertahankan
// koreksi nada bawaan elemen audio ketika diputar pada 0,75×.
export function waveClip(buffer, start, stop) {
  const {sampleRate, numberOfChannels: channels} = buffer
  const frames = stop - start
  const size = frames * channels * 2
  const bytes = new ArrayBuffer(44 + size)
  const view = new DataView(bytes)
  const label = (at, s) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)))
  label(0, 'RIFF')
  view.setUint32(4, 36 + size, true)
  label(8, 'WAVEfmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, channels, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * channels * 2, true)
  view.setUint16(32, channels * 2, true)
  view.setUint16(34, 16, true)
  label(36, 'data')
  view.setUint32(40, size, true)
  const fade = Math.max(1, Math.round(.005 * sampleRate))
  for (let c = 0; c < channels; c++) {
    const data = buffer.getChannelData(c)
    for (let i = 0; i < frames; i++) {
      const gain = Math.min(1, i / fade, (frames - 1 - i) / fade)
      const value = Math.max(-1, Math.min(1, data[start + i] * gain))
      view.setInt16(44 + (i * channels + c) * 2, Math.round(value * 32767), true)
    }
  }
  return new Blob([bytes], {type: 'audio/wav'})
}
