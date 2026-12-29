import { useEffect, useState } from 'react'

// Foundation placeholder. Dashboard pages are built in a later phase.
// It checks the backend through the Vite proxy (/api/health -> /health).
function App() {
  const [backend, setBackend] = useState({ status: 'checking' })

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/health', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json()
      })
      .then((data) => setBackend({ status: 'ok', data }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setBackend({ status: 'error', message: error.message })
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <main className="mx-auto flex min-h-svh max-w-content flex-col justify-center gap-6 px-8 py-12">
      <div>
        <h1 className="font-heading text-display font-bold text-ink">ErgoGuard AI</h1>
        <p className="mt-2 text-lead text-body">Sit Smart. Work Healthy.</p>
      </div>

      <section className="rounded-card border border-line bg-surface p-6 shadow-card">
        <h2 className="font-heading text-heading font-bold text-ink">Frontend foundation</h2>
        <p className="mt-1 text-caption text-body">
          Tailwind CSS v4, design tokens, and fonts are configured.
        </p>

        <div className="mt-4 flex items-center gap-3 rounded-control bg-surface-subtle p-3">
          <span className="text-ui font-semibold text-ink">Backend</span>
          {backend.status === 'checking' && (
            <span className="text-caption text-muted">Checking /api/health...</span>
          )}
          {backend.status === 'ok' && (
            <span className="rounded-full bg-success-bg px-2.5 py-1 text-label font-semibold text-success-text">
              {backend.data.status}
            </span>
          )}
          {backend.status === 'error' && (
            <span className="rounded-full bg-rose-bg px-2.5 py-1 text-label font-semibold text-rose-text">
              Unreachable: {backend.message}
            </span>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
