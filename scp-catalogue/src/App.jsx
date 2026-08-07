import { useEffect, useMemo, useState } from 'react'
import scpData from './data/scpData.json'

const navigationLinks = [
  { id: 'overview', label: 'Overview' },
  { id: 'catalogue', label: 'Catalogue' },
  { id: 'operations', label: 'Operations' },
]

const classDescriptions = {
  Safe: 'Stable anomalies suitable for field reference and controlled handling.',
  Euclid: 'Unpredictable entities requiring heightened containment and agent awareness.',
}

function App() {
  const [selectedId, setSelectedId] = useState(scpData[0].id)
  const [classFilter, setClassFilter] = useState('All')
  const [query, setQuery] = useState('')

  const objectClasses = useMemo(
    () => ['All', ...new Set(scpData.map((entry) => entry.objectClass))],
    [],
  )

  const filteredEntries = useMemo(() => {
    const search = query.trim().toLowerCase()

    return scpData.filter((entry) => {
      const matchesClass =
        classFilter === 'All' || entry.objectClass === classFilter
      const matchesQuery =
        !search ||
        [entry.id, entry.objectClass, entry.summary, ...entry.sections.map((section) => section.title)]
          .join(' ')
          .toLowerCase()
          .includes(search)

      return matchesClass && matchesQuery
    })
  }, [classFilter, query])

  const selectedEntry = useMemo(() => {
    const activeEntry = filteredEntries.find((entry) => entry.id === selectedId)
    return activeEntry ?? filteredEntries[0] ?? scpData[0]
  }, [filteredEntries, selectedId])

  useEffect(() => {
    if (!filteredEntries.some((entry) => entry.id === selectedId) && filteredEntries[0]) {
      setSelectedId(filteredEntries[0].id)
    }
  }, [filteredEntries, selectedId])

  const heroStats = useMemo(
    () => [
      { label: 'Archived entities', value: `${scpData.length}` },
      { label: 'Object classes', value: `${objectClasses.length - 1}` },
      { label: 'Field coverage', value: 'Desktop + mobile' },
    ],
    [objectClasses.length],
  )

  return (
    <div className="app-shell">
      <header className="hero-panel" id="overview">
        <nav className="topbar" aria-label="Primary">
          <div>
            <p className="eyebrow">SCP Foundation</p>
            <h1>Containment catalogue</h1>
          </div>
          <div className="nav-links">
            {navigationLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        <section className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">Single-page React archive</p>
            <h2>Modernised SCP records for agents in the field.</h2>
            <p className="hero-text">
              This responsive interface converts the supplied HTML records into
              JSON-driven catalogue entries with fast search, class filters, and
              full dossier views optimised for mobile and desktop use.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#catalogue">
                Browse records
              </a>
              <a className="secondary-button" href="#operations">
                View operations
              </a>
            </div>
          </div>

          <div className="hero-card">
            <p className="card-label">Active record</p>
            <h3>{selectedEntry.id}</h3>
            <p>{selectedEntry.summary}</p>
            <div className="badge-row">
              <span className={`badge badge-${selectedEntry.objectClass.toLowerCase()}`}>
                {selectedEntry.objectClass}
              </span>
              <span className="badge badge-neutral">JSON powered</span>
            </div>
          </div>
        </section>

        <section className="stat-grid" aria-label="Catalogue summary">
          {heroStats.map((stat) => (
            <article key={stat.label} className="stat-card">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </section>
      </header>

      <main className="content-shell">
        <section className="control-panel" id="catalogue">
          <div>
            <p className="eyebrow">Catalogue controls</p>
            <h2>Locate an SCP record quickly.</h2>
          </div>

          <div className="filters">
            <label className="search-field">
              <span className="sr-only">Search SCP records</span>
              <input
                type="search"
                placeholder="Search by file, class, or section"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>

            <label className="select-field">
              <span className="sr-only">Filter by object class</span>
              <select
                value={classFilter}
                onChange={(event) => setClassFilter(event.target.value)}
              >
                {objectClasses.map((objectClass) => (
                  <option key={objectClass} value={objectClass}>
                    {objectClass}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="workspace-grid">
          <aside className="record-list" aria-label="SCP catalogue results">
            {filteredEntries.length ? (
              filteredEntries.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  className={`record-card ${entry.id === selectedEntry.id ? 'record-card-active' : ''}`}
                  onClick={() => setSelectedId(entry.id)}
                >
                  <div className="record-card-top">
                    <span className="record-id">{entry.id}</span>
                    <span className={`badge badge-${entry.objectClass.toLowerCase()}`}>
                      {entry.objectClass}
                    </span>
                  </div>
                  <p>{entry.summary}</p>
                </button>
              ))
            ) : (
              <article className="empty-state">
                <h3>No matching records</h3>
                <p>Try clearing the search or switching to another object class.</p>
              </article>
            )}
          </aside>

          <article className="record-detail" aria-live="polite">
            <div className="detail-header">
              <div>
                <p className="eyebrow">Dossier</p>
                <h2>{selectedEntry.id}</h2>
                <p className="detail-summary">{selectedEntry.summary}</p>
              </div>
              <div className="detail-badges">
                <span className={`badge badge-${selectedEntry.objectClass.toLowerCase()}`}>
                  {selectedEntry.objectClass}
                </span>
                <span className="badge badge-neutral">
                  {classDescriptions[selectedEntry.objectClass]}
                </span>
              </div>
            </div>

            {selectedEntry.image ? (
              <img
                className="detail-image"
                src={selectedEntry.image}
                alt={`${selectedEntry.id} reference`}
              />
            ) : (
              <div className="detail-image detail-image-placeholder" aria-hidden="true">
                <span>{selectedEntry.id}</span>
              </div>
            )}

            <div className="section-stack">
              {selectedEntry.sections.map((section) => (
                <section key={`${selectedEntry.id}-${section.title}`} className="info-section">
                  <h3>{section.title.replace(/:$/, '')}</h3>
                  {section.paragraphs.map((paragraph) => (
                    <p key={`${selectedEntry.id}-${section.title}-${paragraph.slice(0, 20)}`}>
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </article>
        </section>

        <section className="operations-grid" id="operations">
          <article className="operation-card">
            <p className="eyebrow">Mission ready</p>
            <h2>Responsive deployment target</h2>
            <p>
              Built as a single-page application suitable for GitHub Pages or
              Netlify, with a layout that collapses cleanly from wide desktop
              workstations to handheld field devices.
            </p>
          </article>

          <article className="operation-card">
            <p className="eyebrow">Testing scope</p>
            <h2>Basic UI functions covered</h2>
            <p>
              The project includes automated checks for rendered catalogue data,
              filtering, search, and detail switching so the required UI flows
              can be evidenced in the assignment report.
            </p>
          </article>
        </section>
      </main>
    </div>
  )
}

export default App
