import { useMemo, useState } from 'react'
import { Reveal } from './Reveal'
import { DOCUMENTS, DOCUMENT_GROUPS, type DocFormat, type DocumentEntry } from '@/data/documents'

const FORMAT_LABEL: Record<DocFormat, string> = { pdf: 'PDF', excel: 'Excel', word: 'Word' }
const FORMAT_ORDER: DocFormat[] = ['pdf', 'excel', 'word']

function DownloadIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path d="M12 4v11" />
      <path d="M7 11l5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  )
}

function ViewIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function DocRow({ doc }: { doc: DocumentEntry }) {
  return (
    <li className="doc-row">
      <div className="doc-row-text">
        <span className="doc-row-name">{doc.name}</span>
        <span className="doc-row-desc">{doc.summary}</span>
      </div>
      <div className="doc-row-files">
        {/* Browsers open PDFs in a tab of their own; Excel and Word files can only be downloaded. */}
        {doc.files.pdf && (
          <a
            href={doc.files.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="doc-view"
            aria-label={`View ${doc.name} (PDF, opens in a new tab)`}
          >
            <ViewIcon />
            View
          </a>
        )}
        {FORMAT_ORDER.filter((f) => doc.files[f]).map((format) => (
          <a
            key={format}
            href={doc.files[format]}
            download
            className="doc-dl"
            aria-label={`Download ${doc.name} (${FORMAT_LABEL[format]})`}
          >
            <DownloadIcon />
            {FORMAT_LABEL[format]}
          </a>
        ))}
      </div>
    </li>
  )
}

export function Documents() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()

  const groups = useMemo(() => {
    const matches = DOCUMENTS.filter(
      (doc) =>
        !q ||
        `${doc.name} ${doc.summary} ${doc.group} ${doc.keywords ?? ''}`.toLowerCase().includes(q),
    )
    return DOCUMENT_GROUPS.map((group) => ({
      ...group,
      docs: matches.filter((doc) => doc.group === group.id),
    })).filter((group) => group.docs.length > 0)
  }, [q])

  const matchCount = groups.reduce((n, g) => n + g.docs.length, 0)

  return (
    <section className="sec wash" id="documents">
      <div className="wrap docs-layout">
        <Reveal as="div" className="docs-side">
          <span className="eyebrow">Shipping documents</span>
          <h2 className="docs-h2">Download the forms your shipment needs.</h2>
          <p className="docs-lede">
            Free to download, no account needed. Most shipments only need the first three.
          </p>

          <label className="docs-search-wrap">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
            <span className="sr-only">Search forms</span>
            <input
              type="search"
              className="docs-search"
              placeholder="Search forms, e.g. invoice or FedEx"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <p className="docs-count" aria-live="polite">
            {q ? `${matchCount} of ${DOCUMENTS.length} forms` : `${DOCUMENTS.length} forms`}
          </p>

          <div className="docs-help">
            <p>Not sure which form you need?</p>
            <a href="#contact">Ask our team</a>
          </div>
        </Reveal>

        <div className="docs-list">
          {groups.length > 0 ? (
            groups.map((group) => (
              <div
                key={group.id}
                className={group.id === 'Every shipment' ? 'doc-group doc-group-lead' : 'doc-group'}
              >
                <h3 className="doc-group-title">
                  {group.title}
                  <span>{group.docs.length}</span>
                </h3>
                <ul>
                  {group.docs.map((doc) => (
                    <DocRow key={doc.id} doc={doc} />
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <div className="doc-empty">
              <p>No forms match &ldquo;{query.trim()}&rdquo;.</p>
              <p>
                Try another word, or{' '}
                <button type="button" onClick={() => setQuery('')}>
                  show all forms
                </button>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
