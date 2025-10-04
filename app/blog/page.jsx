import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
import { getAllPosts } from "../../lib/posts";

export const metadata = {
  title: "Blog | COMPUSOL",
  description: "Consejos y noticias de servicio técnico, impresión, sublimación, invitaciones, desarrollo web y apps.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Blog / Consejos</h1>
          <p className="mt-4 text-gray-600 max-w-2xl">Guías prácticas para cuidar tus equipos, preparar archivos para impresión y aprovechar el soporte remoto.</p>

          <div className="mt-8 space-y-4">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="block rounded-2xl border bg-white p-6 shadow-sm hover:shadow-lg transition">
                <div className="text-sm text-gray-500">{new Date(p.date).toLocaleDateString('es-MX')}</div>
                <div className="mt-1 font-semibold text-lg">{p.title}</div>
                <p className="mt-1 text-sm text-gray-600">{p.description}</p>
                <div className="mt-2 text-brand-blue text-sm font-semibold">Leer artículo →</div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
