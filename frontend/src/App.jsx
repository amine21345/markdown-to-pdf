import { marked } from 'marked'
import { useState } from 'react'
import './App.css'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

const initialMarkdown = `# Markdown to PDF

Type Markdown on the left and preview it on the right.

## Features

- Live preview
- PDF export from the server
- Simple client/server split
`

marked.setOptions({ breaks: true })

function App() {
  const [title, setTitle] = useState('Markdown to PDF')
  const [markdown, setMarkdown] = useState(initialMarkdown)
  const [orientation, setOrientation] = useState('portrait')
  const [isExporting, setIsExporting] = useState(false)
  const [error, setError] = useState('')

  const previewHtml = marked.parse(markdown)

  const exportPdf = async () => {
    setError('')
    setIsExporting(true)

    try {
      const response = await fetch(`${apiBaseUrl.replace(/\/$/, '')}/api/pdf`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, markdown, orientation }),
      })

      if (!response.ok) {
        throw new Error('PDF export failed')
      }

      const pdfBlob = await response.blob()
      const pdfUrl = URL.createObjectURL(pdfBlob)
      const anchor = document.createElement('a')
      anchor.href = pdfUrl
      anchor.download = `${title || 'document'}.pdf`
      anchor.click()
      URL.revokeObjectURL(pdfUrl)
    } catch (requestError) {
      setError(requestError.message || 'Something went wrong')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[90vw] flex-col gap-6 px-4 py-6 lg:px-8">
        <header className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Markdown to PDF</p>
          <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-white">Editor and live preview</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                Write Markdown on the left, preview it instantly, then send it to the server for PDF generation.
              </p>
            </div>
            <button
              type="button"
              onClick={exportPdf}
              disabled={isExporting}
              className="rounded-xl bg-cyan-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isExporting ? 'Exporting...' : 'Export PDF'}
            </button>
          </div>
          {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}
        </header>

        <section className="grid flex-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col rounded-3xl border border-white/10 bg-slate-900/80 p-4 shadow-xl shadow-slate-950/30">
            <label htmlFor="title" className="mb-2 text-sm font-medium text-slate-300">
              Document title
            </label>
            <input
              id="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mb-4 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-500 focus:border-cyan-400"
              placeholder="My document"
            />

            <label htmlFor="orientation" className="mb-2 text-sm font-medium text-slate-300">
              Page orientation
            </label>
            <select
              id="orientation"
              value={orientation}
              onChange={(event) => setOrientation(event.target.value)}
              className="mb-4 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none ring-0 focus:border-cyan-400"
            >
              <option value="portrait">Portrait</option>
              <option value="landscape">Landscape</option>
            </select>

            <label htmlFor="markdown" className="mb-2 text-sm font-medium text-slate-300">
              Markdown editor
            </label>
            <textarea
              id="markdown"
              value={markdown}
              onChange={(event) => setMarkdown(event.target.value)}
              className="min-h-112 flex-1 rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 font-mono text-sm leading-6 text-slate-100 outline-none placeholder:text-slate-500 focus:border-cyan-400"
              spellCheck="false"
            />
          </div>

          <div className="preview-panel rounded-3xl border border-white/10 bg-white p-4 text-slate-900 shadow-xl shadow-slate-950/30">
            <div className="mb-4 flex items-end justify-between gap-4 border-b border-slate-200 pb-3">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-500">Live Preview</p>
                <p className="mt-1 text-xs text-slate-400">Styled like the exported document</p>
              </div>
              <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500 md:inline-flex">
                Markdown render
              </span>
            </div>
            <article className="markdown-preview" dangerouslySetInnerHTML={{ __html: previewHtml }} />
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
