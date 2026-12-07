import { useState } from 'react'
import { CODE_SNIPPETS, CODE_TABS } from '../data/codeSnippets'
import { copyToClipboard } from '../services/clipboardService'
import type { CodeTab } from '../types/portfolio'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

interface CodeShowcaseProps {
  onNotify?: (msg: string) => void
}

/**
 * Interactive clean-architecture code viewer highlighting .NET 8 Web API,
 * Repository Pattern, EF Core DbContext, and SQL Server stored procedures.
 */
function CodeShowcase({ onNotify }: CodeShowcaseProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>('controller')
  const [copiedTab, setCopiedTab] = useState<CodeTab | null>(null)

  const current = CODE_SNIPPETS[activeTab]

  const handleCopySnippet = async () => {
    const copied = await copyToClipboard(current.code)
    if (copied) {
      setCopiedTab(activeTab)
      onNotify?.(`✓ Copied ${current.filename}`)
      window.setTimeout(() => {
        setCopiedTab((prev) => (prev === activeTab ? null : prev))
      }, 2000)
    } else {
      onNotify?.('Copy is unavailable in this browser context.')
    }
  }

  return (
    <section id="code-showcase" className="section-wrapper code-showcase-section">
      <SectionHeader
        index="06"
        tag="CLEAN CODE ARCHITECTURE"
        title={
          <>
            Code <span>Samples</span>
          </>
        }
        subtitle="A glimpse into how I structure enterprise .NET Web APIs, Entity Framework Core queries, and transactional database scripts."
      />

      <Reveal variant="zoom-in" delayMs={80}>
        <div className="code-viewer-container">
        <div className="code-tabs-bar" role="tablist" aria-label="Architecture code samples">
          {CODE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`code-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon" aria-hidden="true">
                {tab.icon}
              </span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="code-view-card">
          <div className="code-view-meta">
            <div className="meta-left">
              <span className="meta-badge">{current.language.toUpperCase()}</span>
              <span className="meta-filename font-mono">{current.filename}</span>
            </div>
            <div className="meta-right">
              <span className="meta-note">{current.notes}</span>
              <button
                type="button"
                className="channel-action-btn"
                onClick={handleCopySnippet}
                aria-label={`Copy ${current.filename} code`}
                title="Copy snippet to clipboard"
              >
                {copiedTab === activeTab ? 'Copied ✓' : 'Copy Code'}
              </button>
            </div>
          </div>

          <pre key={activeTab} className="code-display font-mono panel-animate">
            <code>{current.code}</code>
          </pre>

          <div className="code-card-bottom">
            <div className="standards-badges">
              <span>✓ SOLID Compliant</span>
              <span>✓ Async/Await</span>
              <span>✓ Dependency Injection</span>
              <span>✓ Parameterized SQL</span>
            </div>
          </div>
        </div>
        </div>
      </Reveal>
    </section>
  )
}

export default CodeShowcase
