import { useState } from 'react'
import {
  BookOpen,
  Utensils,
  HeartHandshake,
  FileCheck2,
  MapPin,
  Users,
  Mail,
  Phone,
  Globe,
  CheckCircle2,
  ArrowRight,
  Share2,
  History,
  Baby,
  HandHeart,
  Package,
  CalendarHeart,
} from 'lucide-react'
import { TbBrandWhatsapp, TbBrandFacebook } from 'react-icons/tb'
import Navbar from './components/Navbar'
import { dados, GOOGLE_SHEETS_URL } from './data/dados'

// mapeando os nomes de icones definidos no dados.js pros componentes do lucide
const iconesLucide = {
  BookOpen,
  Utensils,
  HeartHandshake,
  FileCheck2,
  History,
  Baby,
  HandHeart,
  Package,
  CalendarHeart,
  Users,
}

// formata a data local no padrao dd/mm/aaaa HH:mm pra enviar junto na planilha
function formatarDataHoraLocal(data = new Date()) {
  const pad = (n) => String(n).padStart(2, '0')
  const dia = pad(data.getDate())
  const mes = pad(data.getMonth() + 1)
  const ano = data.getFullYear()
  const hora = pad(data.getHours())
  const min = pad(data.getMinutes())
  return `${dia}/${mes}/${ano} ${hora}:${min}`
}

export default function App() {
  // estados do formulario de contato (envia direto pro Google Sheets via Apps Script)
  const [nomeForm, setNomeForm] = useState('')
  const [interacaoForm, setInteracaoForm] = useState('Quero fazer uma doação')
  const [comentarioForm, setComentarioForm] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erroForm, setErroForm] = useState('')
  const [sucessoForm, setSucessoForm] = useState(false)

  async function handleEnviarMensagem(e) {
    e.preventDefault()

    if (!nomeForm.trim()) {
      setErroForm('Informe seu nome para enviar a mensagem.')
      setSucessoForm(false)
      return
    }

    if (!GOOGLE_SHEETS_URL || !GOOGLE_SHEETS_URL.trim()) {
      setErroForm(
        'O formulário ainda não está conectado à planilha. Por enquanto, fale direto pelo WhatsApp.'
      )
      setSucessoForm(false)
      return
    }

    setErroForm('')
    setSucessoForm(false)
    setEnviando(true)

    try {
      // usa text/plain e credentials: 'omit' pra evitar preflight CORS e conflito de multi-login Google
      const resposta = await fetch(GOOGLE_SHEETS_URL.trim(), {
        method: 'POST',
        redirect: 'follow',
        credentials: 'omit',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          dataHora: formatarDataHoraLocal(),
          nome: nomeForm.trim(),
          interesse: interacaoForm,
          mensagem: comentarioForm.trim(),
        }),
      })

      if (!resposta.ok) {
        throw new Error(`Erro HTTP ${resposta.status}`)
      }

      setNomeForm('')
      setInteracaoForm('Quero fazer uma doação')
      setComentarioForm('')
      setSucessoForm(true)
    } catch (err) {
      console.error('Erro ao enviar mensagem pro Google Sheets:', err)
      setErroForm(
        'Não foi possível enviar agora. Tente novamente em instantes ou chame direto no WhatsApp.'
      )
    } finally {
      setEnviando(false)
    }
  }

  const { contato } = dados

  return (
    <div id="inicio" className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section
          className="relative bg-brand-tealDeep text-white parallax-bg py-28 sm:py-36 lg:py-44"
          style={{
            backgroundImage: `linear-gradient(110deg, rgba(2, 38, 50, 0.94) 0%, rgba(2, 49, 64, 0.88) 55%, rgba(2, 49, 64, 0.82) 100%), url('${dados.imagens.hero}')`,
          }}
        >
          <div className="container-pagina">
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-brand-tealDeep/90 border border-white/25 px-3.5 py-1.5 rounded-full">
                <MapPin className="w-3.5 h-3.5 text-brand-berrySoft shrink-0" aria-hidden="true" />
                <span>{dados.hero.etiqueta}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] tracking-tight">
                {dados.hero.titulo}
              </h1>

              <p className="text-base sm:text-xl text-slate-100 leading-relaxed max-w-2xl">
                {dados.hero.descricao}
              </p>

              <div className="flex flex-wrap gap-3.5 pt-3">
                <a
                  href="#como-apoiar"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-brand-berry hover:bg-brand-berryDark ring-1 ring-white/25 rounded-xl shadow-md transition-colors"
                >
                  Quero Ajudar
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#quem-somos"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-brand-tealDeep/70 border-2 border-white/80 hover:bg-white hover:text-brand-tealDeep rounded-xl transition-colors"
                >
                  Conheça a Creche
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Quem Somos */}
        <section id="quem-somos" className="bg-white py-20 sm:py-28 border-b border-slate-200/80">
          <div className="container-pagina space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-berryDark">
                  História e missão
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-brand-teal tracking-tight leading-tight">
                  {dados.quemSomos.subtitulo}
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-5 text-slate-600 leading-relaxed text-base">
                {dados.quemSomos.paragrafos.map((paragrafo, idx) => (
                  <p key={idx}>{paragrafo}</p>
                ))}
              </div>
            </div>

            {/* marcos principais */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-slate-200/80">
              {dados.quemSomos.marcos.map((marco) => (
                <div key={marco.rotulo} className="space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-berryDark">
                    {marco.rotulo}
                  </p>
                  <p className="text-3xl sm:text-4xl font-extrabold text-brand-teal tracking-tight">
                    {marco.numero}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed pt-1">{marco.descricao}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Acoes Realizadas */}
        <section
          id="acoes"
          className="bg-brand-surface py-20 sm:py-28 border-b border-slate-200/80"
        >
          <div className="container-pagina space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-berryDark">
                Frentes de atendimento
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-brand-teal tracking-tight">
                Ações Realizadas
              </h2>
              <p className="text-slate-600">
                Como a creche acompanha e apoia as crianças no dia a dia.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {dados.acoes.map((acao, idx) => {
                const Icone = iconesLucide[acao.icone] || BookOpen
                const usarBerry = idx === 1 || idx === 2
                return (
                  <article
                    key={acao.id}
                    className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md hover:border-brand-teal/30 transition-all flex items-start gap-5"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl inline-flex items-center justify-center shrink-0 ${
                        usarBerry
                          ? 'bg-brand-berrySoft text-brand-berry'
                          : 'bg-brand-tealSoft text-brand-teal'
                      }`}
                    >
                      <Icone className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-brand-teal">{acao.titulo}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{acao.descricao}</p>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Atuacao no Bairro */}
        <section
          id="atuacao"
          className="bg-brand-tealDeep text-white parallax-bg py-20 sm:py-28"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(2, 38, 50, 0.94) 0%, rgba(3, 68, 89, 0.90) 100%), url('${dados.imagens.atuacao}')`,
          }}
        >
          <div className="container-pagina space-y-12">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-berrySoft">
                Relevância comunitária
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {dados.atuacaoLocal.titulo}
              </h2>
              <p className="text-slate-100 leading-relaxed">{dados.atuacaoLocal.subtitulo}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {dados.atuacaoLocal.blocos.map((bloco) => {
                const Icone = iconesLucide[bloco.icone] || HandHeart
                return (
                  <article
                    key={bloco.titulo}
                    className="bg-brand-tealDeep/85 border border-white/20 rounded-2xl p-7 space-y-4 shadow-sm"
                  >
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand-berrySoft text-brand-berryDark">
                      <Icone className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-white">{bloco.titulo}</h3>
                    <p className="text-sm text-slate-100 leading-relaxed">{bloco.texto}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Como Apoiar */}
        <section
          id="como-apoiar"
          className="bg-white py-20 sm:py-28 border-b border-slate-200/80"
        >
          <div className="container-pagina space-y-14">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-berryDark">
                Faça parte dessa história
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-teal tracking-tight leading-[1.12]">
                Sua doação transforma o dia a dia de várias crianças
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
                Cada contribuição ajuda a manter as refeições diárias, o cuidado e o acolhimento
                na primeira infância das famílias atendidas pela creche.
              </p>
            </div>

            {/* 4 cards de destaque mostrando como o apoio faz a diferenca */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {dados.formasApoio.map((forma, idx) => {
                const Icone = iconesLucide[forma.icone] || HeartHandshake
                const usarBerry = idx % 2 === 1
                return (
                  <article
                    key={forma.titulo}
                    className="bg-brand-surface border border-slate-200/80 rounded-2xl p-6 sm:p-7 space-y-4 hover:bg-white hover:shadow-md hover:border-brand-teal/30 transition-all"
                  >
                    <span
                      className={`w-12 h-12 rounded-xl inline-flex items-center justify-center ${
                        usarBerry
                          ? 'bg-brand-berrySoft text-brand-berryDark'
                          : 'bg-brand-tealSoft text-brand-teal'
                      }`}
                    >
                      <Icone className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-brand-teal">{forma.titulo}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{forma.descricao}</p>
                  </article>
                )
              })}
            </div>

            {/* canais de contato direto */}
            <div className="bg-brand-surface border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="text-lg font-bold text-brand-teal">
                  Quer doar hoje ou saber o que está fazendo mais falta?
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Fale direto com a equipe da creche pelo WhatsApp, telefone ({contato.telefone}) ou
                  acesse o site oficial para combinar sua ajuda.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {contato.whatsappLink && (
                  <a
                    href={contato.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl shadow-sm transition-colors"
                  >
                    <TbBrandWhatsapp className="w-5 h-5" aria-hidden="true" />
                    WhatsApp
                  </a>
                )}
                <a
                  href={dados.siteOficial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-berry hover:bg-brand-berryDark rounded-xl shadow-sm transition-colors"
                >
                  Visitar site da creche
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                {contato.facebook && (
                  <a
                    href={contato.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-brand-tealSoft hover:border-brand-teal/40 rounded-xl transition-colors"
                  >
                    <TbBrandFacebook className="w-5 h-5 text-[#1877F2]" aria-hidden="true" />
                    Facebook
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CTA WhatsApp */}
        <section
          aria-label="Chamada para falar pelo WhatsApp"
          className="bg-brand-tealDeep text-white parallax-bg py-20 sm:py-24"
          style={{
            backgroundImage: `linear-gradient(110deg, rgba(2, 38, 50, 0.94) 0%, rgba(3, 68, 89, 0.90) 100%), url('${dados.imagens.cta}')`,
          }}
        >
          <div className="container-pagina flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-berrySoft">
                Cada gesto importa
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
                Com a sua ajuda, mais crianças têm cuidado, refeições e acolhimento todos os dias
              </h2>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                Uma pequena contribuição ou um pouco do seu tempo já faz diferença real na rotina
                das crianças e de suas famílias. Chame a equipe da creche no WhatsApp e veja como
                participar hoje mesmo.
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2 shrink-0">
              <a
                href={contato.whatsappLink || dados.siteOficial}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#15803D] hover:bg-[#166534] ring-1 ring-white/25 rounded-xl shadow-md transition-colors"
              >
                <TbBrandWhatsapp className="w-5 h-5" aria-hidden="true" />
                Falar pelo WhatsApp
              </a>
              <p className="text-xs text-slate-100">
                Atendimento direto com a equipe da Creche São Jerônimo
              </p>
            </div>
          </div>
        </section>

        {/* Formulario de contato */}
        <section id="registro" className="bg-brand-surface py-20 sm:py-28">
          <div className="container-pagina space-y-10">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-berryDark">
                Fale conosco
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-brand-teal tracking-tight">
                Quer ajudar ou deixar uma mensagem?
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Registre seu interesse em colaborar com a creche ou deixe um recado abaixo. Para
                atendimento imediato, utilize o telefone, o WhatsApp ou o site oficial.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex">
                <form
                  onSubmit={handleEnviarMensagem}
                  className="w-full h-full bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="campo-nome"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Seu nome
                      </label>
                      <input
                        id="campo-nome"
                        type="text"
                        value={nomeForm}
                        onChange={(e) => setNomeForm(e.target.value)}
                        placeholder="Ex.: Ana Paula"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:border-brand-teal"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="campo-tipo"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Como gostaria de participar
                      </label>
                      <select
                        id="campo-tipo"
                        value={interacaoForm}
                        onChange={(e) => setInteracaoForm(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:border-brand-teal"
                      >
                        <option value="Quero fazer uma doação">Quero fazer uma doação</option>
                        <option value="Quero ser voluntário">Quero ser voluntário</option>
                        <option value="Conhecer a creche">Conhecer a creche</option>
                        <option value="Outro assunto">Outro assunto</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="campo-comentario"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Mensagem (opcional)
                      </label>
                      <textarea
                        id="campo-comentario"
                        rows={4}
                        value={comentarioForm}
                        onChange={(e) => setComentarioForm(e.target.value)}
                        placeholder="Escreva como prefere ajudar ou deixe uma mensagem de apoio"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:border-brand-teal"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    {erroForm && <p className="text-sm font-medium text-red-700">{erroForm}</p>}

                    {sucessoForm && (
                      <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                        <span>Mensagem registrada com sucesso. Obrigado pelo interesse em ajudar!</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={enviando}
                      className="px-6 py-3 text-sm font-semibold text-white bg-brand-teal hover:bg-brand-tealDark disabled:opacity-60 disabled:cursor-not-allowed rounded-xl shadow-sm transition-colors"
                    >
                      {enviando ? 'Enviando...' : 'Enviar mensagem'}
                    </button>
                  </div>
                </form>
              </div>

              {/* card lateral com endereco e contato direto */}
              <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-brand-teal text-white">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-brand-teal">
                      Onde fica a Creche São Jerônimo
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Para entregas presenciais, dúvidas sobre o atendimento ou para conhecer o
                      espaço, fale com a equipe pelos contatos abaixo.
                    </p>
                  </div>

                  <div className="space-y-2.5 text-sm text-slate-800 pt-1">
                    {contato.endereco && (
                      <p className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{contato.endereco}</span>
                      </p>
                    )}
                    {contato.telefone && (
                      <p className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-brand-teal shrink-0" aria-hidden="true" />
                        <span>{contato.telefone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2.5">
                  {contato.whatsappLink && (
                    <a
                      href={contato.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl shadow-sm transition-colors"
                    >
                      <TbBrandWhatsapp className="w-5 h-5" aria-hidden="true" />
                      Conversar no WhatsApp
                    </a>
                  )}
                  {contato.facebook && (
                    <a
                      href={contato.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-brand-tealSoft hover:border-brand-teal/40 transition-colors rounded-xl"
                    >
                      <TbBrandFacebook className="w-5 h-5 text-[#1877F2]" aria-hidden="true" />
                      Acompanhar no Facebook
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Rodape */}
      <footer id="contato" className="bg-brand-tealDeep text-slate-100">
        <div className="container-pagina py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-brand-teal text-white">
                  <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="text-base font-bold text-white leading-tight">
                  {dados.nomeInstituicao}
                </h2>
              </div>
              <p className="text-sm text-slate-200 max-w-md leading-relaxed">
                Educação infantil, alimentação diária e acolhimento para crianças de 0 a 3 anos e 11
                meses.
              </p>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm text-slate-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-berrySoft mb-3">
                Contatos oficiais
              </h3>

              {contato.endereco && (
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-slate-300" aria-hidden="true" />
                  <span>{contato.endereco}</span>
                </p>
              )}

              {contato.telefone && (
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 shrink-0 text-slate-300" aria-hidden="true" />
                  <span>Telefone: {contato.telefone}</span>
                </p>
              )}

              {contato.whatsapp && (
                <p className="flex items-center gap-2.5">
                  <TbBrandWhatsapp className="w-4 h-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                  <span>WhatsApp: {contato.whatsapp}</span>
                </p>
              )}

              {contato.email && (
                <p className="flex items-center gap-2.5 break-all">
                  <Mail className="w-4 h-4 shrink-0 text-slate-300" aria-hidden="true" />
                  <span>{contato.email}</span>
                </p>
              )}

              {contato.emailSecundario && (
                <p className="flex items-center gap-2.5 break-all">
                  <Mail className="w-4 h-4 shrink-0 text-slate-300" aria-hidden="true" />
                  <span>{contato.emailSecundario}</span>
                </p>
              )}
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm text-slate-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-berrySoft mb-3">
                Canais na web
              </h3>

              {dados.siteOficial && (
                <a
                  href={dados.siteOficial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-200 hover:text-white underline underline-offset-4"
                >
                  <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Site oficial</span>
                </a>
              )}

              {contato.facebook && (
                <a
                  href={contato.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-200 hover:text-white underline underline-offset-4"
                >
                  <TbBrandFacebook className="w-4 h-4 shrink-0 text-white" aria-hidden="true" />
                  <span>Facebook oficial</span>
                </a>
              )}

              {contato.instagram && (
                <a
                  href={contato.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-200 hover:text-white underline underline-offset-4"
                >
                  <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Instagram oficial</span>
                </a>
              )}
            </div>
          </div>

          <div className="pt-6 text-xs text-slate-200">
            <p className="max-w-3xl leading-relaxed">{dados.avisoRodape}</p>
          </div>
        </div>
      </footer>

      {/* botao flutuante padrao do WhatsApp no canto inferior direito */}
      {contato.whatsappLink && (
        <a
          href={contato.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar pelo WhatsApp com a Creche São Jerônimo"
          title="Falar no WhatsApp"
          className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
        >
          <TbBrandWhatsapp className="w-7 h-7" aria-hidden="true" />
        </a>
      )}
    </div>
  )
}
