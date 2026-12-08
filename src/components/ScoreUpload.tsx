import { FileMusic, Music2 } from 'lucide-react'
import { useState } from 'react'

type Score = { measures: number; notes: string[] }

const demo = `<?xml version="1.0"?>
<score-partwise version="4.0">
  <part-list><score-part id="P1"><part-name>Demo sintética</part-name></score-part></part-list>
  <part id="P1"><measure number="1">
    <note><pitch><step>C</step><octave>4</octave></pitch><duration>1</duration><type>quarter</type></note>
    <note><pitch><step>E</step><octave>4</octave></pitch><duration>1</duration><type>quarter</type></note>
    <note><pitch><step>G</step><octave>4</octave></pitch><duration>2</duration><type>half</type></note>
  </measure></part>
</score-partwise>`

function countScore(text: string): Score {
  // MusicXML frequently carries a legacy external DTD; strip that declaration without resolving it.
  const xml = text.replace(/<!DOCTYPE\s+score-partwise\s+PUBLIC\s+"[^"<>]*"\s+"[^"<>]*"\s*>/i, '')
  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) throw new Error('Declaración XML no admitida.')
  const doc = new DOMParser().parseFromString(xml, 'application/xml')
  if (doc.querySelector('parsererror') || doc.documentElement.localName !== 'score-partwise') {
    throw new Error('Elige un archivo MusicXML sin comprimir en formato score-partwise.')
  }
  const measures = doc.getElementsByTagNameNS('*', 'measure')
  const pitches = doc.getElementsByTagNameNS('*', 'pitch')
  const notes: string[] = []
  for (const pitch of Array.from(pitches).slice(0, 40)) {
    const field = (name: string) => pitch.getElementsByTagNameNS('*', name)[0]?.textContent?.trim() ?? ''
    const step = field('step')
    const octave = field('octave')
    const alter = field('alter')
    if (!/^[A-G]$/.test(step) || !/^\d$/.test(octave)) continue
    const symbol = alter === '1' ? '♯' : alter === '-1' ? '♭' : alter === '2' ? '𝄪' : alter === '-2' ? '𝄫' : ''
    notes.push(`${step}${symbol}${octave}`)
  }
  return { measures: measures.length, notes }
}

export function ScoreUpload() {
  const [analysis, setAnalysis] = useState<Score | null>(null)
  const [error, setError] = useState('')

  async function analyze(file?: File) {
    if (!file) return
    setError('')
    setAnalysis(null)
    try {
      if (file.size > 2 * 1024 * 1024) throw new Error('El archivo supera el límite local de 2 MB.')
      setAnalysis(countScore(await file.text()))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'No se pudo leer la partitura.')
    }
  }

  return (
    <section className="score-layout" aria-label="Analizador de partitura">
      <div className="panel upload-panel">
        <div className="panel-title"><FileMusic size={18} /><h2>Partitura local</h2></div>
        <p>Lee las notas de un MusicXML sin enviarlo a ningún servidor.</p>
        <label className="drop-zone">
          <FileMusic size={28} />
          <span>Elegir archivo .musicxml o .xml</span>
          <input accept=".musicxml,.xml" onChange={(event) => {
            void analyze(event.currentTarget.files?.[0])
            event.currentTarget.value = ''
          }} type="file" />
        </label>
        <button className="primary-action" type="button" onClick={() => {
          setError('')
          setAnalysis(countScore(demo))
        }}><Music2 size={18} /> Probar ejemplo sintético</button>
        {error ? <p className="error-line" role="alert">{error}</p> : null}
      </div>
      <div className="panel result-panel" aria-live="polite">
        <div className="panel-title"><FileMusic size={18} /><h2>Resultado</h2></div>
        {analysis ? (
          <div className="score-results">
            <p>Compases (suma de las partes): <strong>{analysis.measures}</strong></p>
            <p>Primeras notas escritas (hasta 40):</p>
            <div className="tag-row">{analysis.notes.map((note, i) => <span className="tag" key={i}>{note}</span>)}</div>
            {analysis.notes.length === 0 && <p>No se encontraron notas con altura.</p>}
          </div>
        ) : <p>Elige una partitura o prueba el ejemplo integrado.</p>}
      </div>
    </section>
  )
}
