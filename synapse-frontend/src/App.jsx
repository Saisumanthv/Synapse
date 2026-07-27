import { useEffect, useRef, useState } from 'react';
import './App.css';

const EXAMPLE_REPOS = [
  'https://github.com/facebook/react',
  'https://github.com/vitejs/vite',
  'https://github.com/tiangolo/fastapi',
];

const THEMES = [
  { id: 'light', label: 'Light theme' },
  { id: 'dark', label: 'Dark theme' },
  { id: 'mono', label: 'Black & white theme' },
  { id: 'cyberpunk', label: 'Cyberpunk theme' },
];

const THEME_KEY = 'synapse-theme';

function ThemeSwitcher({ theme, onChange }) {
  return (
    <div className="theme-switcher" role="group" aria-label="Theme">
      {THEMES.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={`theme-bubble ${id}`}
          onClick={() => onChange(id)}
          aria-pressed={theme === id}
          aria-label={label}
          title={label}
        />
      ))}
    </div>
  );
}

function App() {
  const [repoUrl, setRepoUrl] = useState('');
  const [status, setStatus] = useState({ message: '', type: '' }); // type: 'loading' | 'success' | 'error'
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'light',
  );
  const inputRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // Grow the terminal-style field to fit wrapped URLs instead of scrolling.
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [repoUrl]);

  const isLoading = status.type === 'loading';

  const handleClone = async (e) => {
    e.preventDefault();

    if (!repoUrl.trim()) {
      setStatus({ message: 'Please enter a repository URL first.', type: 'error' });
      return;
    }

    setStatus({ message: 'Cloning in progress — this may take a moment.', type: 'loading' });

    try {
      const response = await fetch('http://127.0.0.1:8000/clone', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: repoUrl.trim() }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ message: data.message, type: 'success' });
      } else {
        // FastAPI returns errors in the 'detail' field
        setStatus({ message: data.detail || 'Cloning failed.', type: 'error' });
      }
    } catch (error) {
      setStatus({ message: 'Cannot reach the backend server. Is FastAPI running on port 8000?', type: 'error' });
    }
  };

  return (
    <main className="app">
      <div className="glow" aria-hidden="true" />

      <section className="card">
        <div className="card-top">
          <span className="brand">
            <svg className="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="6" cy="6" r="2.4" />
              <circle cx="18" cy="7" r="2.4" />
              <circle cx="7" cy="18" r="2.4" />
              <circle cx="17" cy="17" r="2.4" />
              <circle cx="12" cy="12" r="1.6" />
              <path d="M7.6 7.2 11 11m2 2 3.4 3.4M17 8.4 13 11m-2 2-3.2 3.2" />
            </svg>
            Synapse
          </span>

          <ThemeSwitcher theme={theme} onChange={setTheme} />
        </div>

        <h1 className="title">
          Clone any repository,<br />
          <span className="title-accent">ready to analyze.</span>
        </h1>

        <p className="subtitle">
          Paste a GitHub Repository URL and Synapse fetches the repository —
          the first step toward indexing and understanding its logic.
        </p>

        <form className="clone-form" onSubmit={handleClone}>
          <div className={`field ${isLoading ? 'is-disabled' : ''}`}>
            <svg className="field-icon" viewBox="0 0 19 19" aria-hidden="true">
              <use href="/icons.svg#github-icon" />
            </svg>
            <textarea
              ref={inputRef}
              rows={1}
              placeholder="https://github.com/user/repo"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleClone(e);
                }
              }}
              disabled={isLoading}
              spellCheck="false"
              autoComplete="off"
            />
          </div>

          <button type="submit" className="clone-btn" disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Cloning…
              </>
            ) : (
              'Clone Repository'
            )}
          </button>
        </form>

        {status.message && (
          <div className={`status ${status.type}`} role="status">
            <span className="status-icon" aria-hidden="true">
              {status.type === 'loading' && <span className="spinner spinner-dark" />}
              {status.type === 'success' && (
                <svg viewBox="0 0 20 20"><path d="m5 10.5 3.2 3.2L15 7" /></svg>
              )}
              {status.type === 'error' && (
                <svg viewBox="0 0 20 20"><path d="M10 5.5v5m0 3h.01" /></svg>
              )}
            </span>
            <span>{status.message}</span>
          </div>
        )}

        <div className="examples">
          <span className="examples-label">Try one</span>
          {EXAMPLE_REPOS.map((url) => (
            <button
              key={url}
              type="button"
              className="chip"
              onClick={() => setRepoUrl(url)}
              disabled={isLoading}
            >
              {url.replace('https://github.com/', '')}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
