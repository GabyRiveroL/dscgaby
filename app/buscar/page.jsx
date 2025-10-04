import Header from "../../components/Header";
import Footer from "../../components/Footer";
import SearchView from "../../components/SearchView";
import { getAllPosts } from "../../lib/posts";
import data from "../../data/portfolio.json";

export const metadata = {
  title: "Buscar | COMPUSOL",
  description: "Busca en artículos del blog y trabajos del portafolio de COMPUSOL.",
};

export default function BuscarPage() {
  const posts = getAllPosts();
  // Map posts to plain fields needed by client
  const mapped = posts.map(p => ({ slug: p.slug, title: p.title, description: p.description, date: p.date, tags: p.tags || [] }));

  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Buscar</h1>
          <p className="mt-4 text-gray-600 max-w-2xl">Encuentra artículos y trabajos por palabra clave.</p>

          <div className="mt-6">
            <SearchView posts={mapped} portfolio={data.items} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
