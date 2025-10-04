'use client';
import { trackClick } from "../lib/track";
import { useMemo, useState, useEffect } from 'react';

function useDebouncedEffect(fn, deps, delay) {
  useEffect(() => { const t = setTimeout(fn, delay); return () => clearTimeout(t); }, deps);
}
import Link from 'next/link';

export default function SearchView({ posts = [], portfolio = [] }) {
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('Todo'); // Todo | Blog | Portafolio

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get('q') || '';
    setQ(initial);
  }, []);

  const norm = (s) => (s || '').toLowerCase();

  useDebouncedEffect(() => {
    const term = q?.trim();
    if (term && term.length >= 2) {
      trackClick('search', { search_term: term });
    }
  }, [q], 700);

  const filtered = useMemo(() => {
    const query = norm(q);
    const fPosts = posts.filter(p =>
      !query ||
      norm(p.title).includes(query) ||
      norm(p.description).includes(query) ||
      (p.tags || []).some(t => norm(t).includes(query))
    );
    const fPort = portfolio.filter(i =>
      !query ||
      norm(i.title).includes(query) ||
      norm(i.category).includes(query)
    );
    return { posts: fPosts, port: fPort };
  }, [q, posts, portfolio]);

  const showPosts = tab === 'Todo' || tab === 'Blog';
  const showPort = tab === 'Todo' || tab === 'Portafolio';

  return (
    <div>
      <div className="rounded-2xl border bg-white p-4 shadow-sm">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar artículos o trabajos (ej. 'impresión', 'sublimación', 'remoto')"
          className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-brand-blue"
        />
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {['Todo','Blog','Portafolio'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-full border px-3 py-1 ${tab===t ? 'bg-[#0A3D91] text-white' : 'bg-white text-gray-700'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {showPosts && (
        <section className="mt-8">
          <h2 className="text-xl font-extrabold">Artículos del Blog</h2>
          <div className="mt-4 space-y-4">
            {filtered.posts.map(p => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="block rounded-2xl border bg-white p-6 shadow-sm hover:shadow-lg transition">
                <div className="text-sm text-gray-500">{new Date(p.date).toLocaleDateString('es-MX')}</div>
                <div className="mt-1 font-semibold text-lg">{p.title}</div>
                <p className="mt-1 text-sm text-gray-600">{p.description}</p>
              </Link>
            ))}
            {filtered.posts.length === 0 && <div className="text-sm text-gray-500">Sin resultados en el Blog.</div>}
          </div>
        </section>
      )}

      {showPort && (
        <section className="mt-12">
          <h2 className="text-xl font-extrabold">Trabajos del Portafolio</h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.port.map(it => (
              <div key={it.title} className="rounded-2xl overflow-hidden shadow">
                <img src={it.img} alt={it.title} className="w-full h-60 object-cover" />
                <div className="p-4">
                  <div className="font-semibold">{it.title}</div>
                  <div className="text-xs text-gray-500">{it.category}</div>
                </div>
              </div>
            ))}
            {filtered.port.length === 0 && <div className="text-sm text-gray-500">Sin resultados en el Portafolio.</div>}
          </div>
        </section>
      )}
    </div>
  );
}
