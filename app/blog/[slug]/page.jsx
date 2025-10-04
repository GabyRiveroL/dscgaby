import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import { getPostBySlug, getAllPosts } from "../../../lib/posts";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map(p => ({ slug: p.slug }));
}

export default function PostPage({ params }) {
  const { slug } = params;
  const post = getPostBySlug(slug);
  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-gray-500"><a href="/" className="hover:underline">Inicio</a> / <a href="/blog" className="hover:underline">Blog</a> / <span className="text-gray-700">{post.meta.title}</span></nav>
          <h1 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight">{post.meta.title}</h1>
          <div className="mt-1 text-sm text-gray-500">{new Date(post.meta.date).toLocaleDateString('es-MX')}</div>
          <p className="mt-2 text-gray-600">{post.meta.description}</p>
          <article className="prose prose-gray max-w-none mt-6" dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
