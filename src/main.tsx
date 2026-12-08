import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { hydrateClientContentInPlace } from './seo/contentMerge';

function hydrateFromServerScript(): boolean {
  const el = document.getElementById('__BHATKANTI_DATA__');
  if (!el || !el.textContent) return false;
  try {
    const parsed = JSON.parse(el.textContent) as {
      destinations?: Parameters<typeof hydrateClientContentInPlace>[0]['destinations'];
      blogs?: Parameters<typeof hydrateClientContentInPlace>[0]['blogs'];
      businesses?: Parameters<typeof hydrateClientContentInPlace>[0]['businesses'];
    };
    if (
      Array.isArray(parsed.destinations) &&
      Array.isArray(parsed.blogs) &&
      Array.isArray(parsed.businesses)
    ) {
      hydrateClientContentInPlace({
        destinations: parsed.destinations,
        blogs: parsed.blogs,
        businesses: parsed.businesses,
      });
      return true;
    }
  } catch {
    // Fall back to built-in content if inline JSON is malformed
  }
  return false;
}

const hydratedInline = hydrateFromServerScript();
const root = createRoot(document.getElementById('root')!);
root.render(<App />);

// Fallback sync when served without inline SSR payload (e.g., static preview)
if (!hydratedInline && typeof fetch === 'function') {
  fetch('/api/content', { cache: 'no-cache' })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (
        data &&
        Array.isArray(data.destinations) &&
        Array.isArray(data.blogs) &&
        Array.isArray(data.businesses)
      ) {
        hydrateClientContentInPlace(data);
        root.render(<App />);
      }
    })
    .catch(() => {
      // Built-in bundled data already rendered cleanly
    });
}
