import { trackClick } from "../lib/track";
import { waLink } from "../lib/wa";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#servicios" className="hover:text-brand-blue">Servicios</a>
          <a href="/portafolio" className="hover:text-brand-blue">Portafolio</a>
          <a href="/blog" className="hover:text-brand-blue">Blog</a>
          <a href="/buscar" className="hover:text-brand-blue">Buscar</a>
          <a href="/buscar" className="hover:text-brand-blue">Buscar</a>
          <a href="/contacto" className="hover:text-brand-blue">Contacto</a>
          <a href="/agendar" className="hover:text-brand-blue">Agendar</a>
          <a href="/legal/terminos" className="hover:text-brand-blue">Términos</a>
          <a href="/legal/privacidad" className="hover:text-brand-blue">Privacidad</a>
          <a href="/legal/devoluciones" className="hover:text-brand-blue">Devoluciones</a>
          <a href="/pagos" className="hover:text-brand-blue">Pagos</a>
          <a href="/blog" className="hover:text-brand-blue">Blog</a>
          <a href="#cotizar" className="hover:text-brand-blue">Cotizar</a>
          <a href="#nosotros" className="hover:text-brand-blue">Nosotros</a>
          <a href="#faq" className="hover:text-brand-blue">FAQ</a>
        </nav>
        <div className="hidden md:block">
          <a href="{waLink({ text: "$1", campaign: "header" })}" className="btn-primary">WhatsApp</a>
        </div>
      </div>
    </header>
  );
}
