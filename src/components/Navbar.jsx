import { useState } from 'react'
import { Menu, X, HeartHandshake, MapPin } from 'lucide-react'
import { dados } from '../data/dados'

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false)

  function fecharMenu() {
    setMenuAberto(false)
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 shadow-sm">
      <div className="container-pagina">
        <div className="flex items-center justify-between h-[4.5rem]">
          {/* logo / nome */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-brand-teal text-white shrink-0 group-hover:bg-brand-tealDark transition-colors">
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="font-display font-bold text-brand-teal text-base leading-tight tracking-tight">
                {dados.nomeCurto}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 leading-tight mt-0.5">
                <MapPin className="w-3 h-3 text-brand-teal shrink-0" aria-hidden="true" />
                {dados.bairroCidade}
              </span>
            </span>
          </a>

          {/* navegacao desktop */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
            {dados.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-brand-teal hover:bg-brand-tealSoft/70 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#como-apoiar"
              className="ml-3 inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-brand-berry hover:bg-brand-berryDark rounded-xl shadow-sm transition-colors"
            >
              Quero Ajudar
            </a>
          </nav>

          {/* botao hamburguer mobile/tablet */}
          <button
            type="button"
            onClick={() => setMenuAberto(!menuAberto)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-brand-tealSoft transition-colors"
            aria-label={menuAberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={menuAberto}
          >
            {menuAberto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* menu mobile */}
      {menuAberto && (
        <nav
          aria-label="Navegação mobile"
          className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1 shadow-md"
        >
          {dados.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={fecharMenu}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-brand-tealSoft hover:text-brand-teal transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-slate-100">
            <a
              href="#como-apoiar"
              onClick={fecharMenu}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-brand-berry hover:bg-brand-berryDark rounded-xl transition-colors"
            >
              Quero Ajudar
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
