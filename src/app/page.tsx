import Image from "next/image";
import { empresa, emailUrl, whatsappUrl } from "@/lib/empresa";

const linhas = [
  { icon: "desktop", titulo: "Computadores empresariais", texto: "Desktops, mini PCs e estações de trabalho para escritório, atendimento e uso técnico." },
  { icon: "notebook", titulo: "Notebooks", texto: "Modelos corporativos para gestão, equipes externas e trabalho remoto." },
  { icon: "chip", titulo: "Peças e componentes", texto: "SSD, HD, memória RAM, fontes, processadores e placas para upgrade e manutenção." },
  { icon: "monitor", titulo: "Monitores e periféricos", texto: "Monitores, teclados, mouses, headsets, webcams e docking stations." },
  { icon: "rede", titulo: "Rede e conectividade", texto: "Switches, roteadores, access points, cabos de rede e conectores." },
  { icon: "energia", titulo: "Energia e acessórios", texto: "Nobreaks, estabilizadores, filtros de linha, cabos e adaptadores." },
] as const;

const passos = [
  { titulo: "Você envia o pedido", texto: "Lista de itens, especificação técnica ou termo de referência, por WhatsApp ou e-mail." },
  { titulo: "Cotamos", texto: "Buscamos os itens com distribuidores e indicamos marca, modelo e prazo de cada um." },
  { titulo: "Proposta formal", texto: "Você recebe a proposta com preço, validade, condição de pagamento e prazo de entrega." },
  { titulo: "Entrega", texto: "Produto novo, com nota fiscal e garantia do fabricante." },
];

function Icon({ name }: { name: (typeof linhas)[number]["icon"] }) {
  const paths: Record<typeof name, React.ReactNode> = {
    desktop: <><rect x="6" y="4" width="14" height="24" rx="1.5"/><path d="M10 9h6M10 13h6"/><circle cx="13" cy="22" r="1.5"/><rect x="23" y="8" width="5" height="20" rx="1"/></>,
    notebook: <><rect x="7" y="7" width="18" height="13" rx="1.5"/><path d="M3 24h26l-2 3H5z"/></>,
    chip: <><rect x="9" y="9" width="14" height="14" rx="1.5"/><rect x="13" y="13" width="6" height="6"/><path d="M13 5v4M19 5v4M13 23v4M19 23v4M5 13h4M5 19h4M23 13h4M23 19h4"/></>,
    monitor: <><rect x="4" y="5" width="24" height="16" rx="1.5"/><path d="M16 21v5M10 27h12"/></>,
    rede: <><rect x="4" y="18" width="24" height="8" rx="1.5"/><path d="M9 22h2M14 22h2M19 22h2M16 18v-5M9 13h14M9 13V9M23 13V9"/><circle cx="9" cy="7" r="2"/><circle cx="23" cy="7" r="2"/></>,
    energia: <><rect x="8" y="4" width="16" height="24" rx="1.5"/><path d="m17 9-4 7h6l-4 7"/></>,
  };
  return <svg className="icon" viewBox="0 0 32 32" aria-hidden="true">{paths[name]}</svg>;
}

function WhatsIcon() {
  return <svg className="btn-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z"/></svg>;
}

function Brand() {
  return <a className="brand" href="#inicio" aria-label="KALVEX, início">
    <Image src="/brand/kalvex-systems.svg" width={34} height={34} alt="" priority/>
    <span>KALVEX<small>INFORMÁTICA</small></span>
  </a>;
}

function HeroArt() {
  return <svg className="hero-art" viewBox="0 0 520 420" fill="none" aria-hidden="true">
    <rect x="40" y="40" width="300" height="200" rx="10" className="ln"/>
    <rect x="56" y="56" width="268" height="168" rx="4" className="screen"/>
    <path d="M76 90h120M76 110h180M76 130h90M76 160h60M146 160h60M216 160h60M76 180h60M146 180h60M216 180h60" className="txt"/>
    <path d="M190 240v40M140 290h100" className="ln"/>
    <rect x="370" y="60" width="110" height="230" rx="8" className="ln"/>
    <path d="M392 90h66M392 108h66" className="ln"/>
    <circle cx="425" cy="250" r="10" className="accent-ln"/>
    <rect x="60" y="330" width="250" height="44" rx="4" className="ln"/>
    <path d="M80 374v12M100 374v12M120 374v12M140 374v12M160 374v12M180 374v12M200 374v12M220 374v12M240 374v12M260 374v12M280 374v12" className="ln"/>
    <rect x="88" y="342" width="34" height="20" className="fill"/><rect x="134" y="342" width="34" height="20" className="fill"/><rect x="180" y="342" width="34" height="20" className="fill"/><rect x="226" y="342" width="34" height="20" className="fill"/>
    <rect x="350" y="320" width="130" height="66" rx="6" className="ln"/>
    <path d="M370 342h20M370 356h50M370 370h34" className="txt"/>
    <rect x="440" y="340" width="22" height="26" rx="2" className="accent"/>
  </svg>;
}

export default function Home() {
  const ano = new Date().getFullYear();
  return <>
    <header className="topbar">
      <div className="wrap header-row">
        <Brand/>
        <nav className="nav" aria-label="Navegação principal">
          <a href="#produtos">Produtos</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#orgaos-publicos">Órgãos públicos</a>
          <a href="#contato">Contato</a>
        </nav>
        <a className="button small" href="#contato">Pedir orçamento</a>
      </div>
    </header>

    <main id="inicio">
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Revenda de informática · {empresa.cidade}/{empresa.uf}</span>
            <h1>Computadores, peças e periféricos para a sua empresa.</h1>
            <p>A KALVEX fornece equipamentos de informática para empresas e órgãos públicos. Envie a sua lista ou especificação e receba uma proposta com preço, marca e prazo de entrega.</p>
            <div className="hero-buttons">
              <a className="button" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsIcon/>Orçamento pelo WhatsApp</a>
              <a className="button outline" href={emailUrl}>Enviar por e-mail</a>
            </div>
          </div>
          <HeroArt/>
        </div>
      </section>

      <section className="section" id="produtos">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">O que fornecemos</span>
            <h2>Equipamento de TI do desktop à rede</h2>
            <p>Trabalhamos sob encomenda: você diz o que precisa e nós cotamos com os distribuidores. Não há catálogo fixo nem loja on-line.</p>
          </div>
          <div className="card-grid">
            {linhas.map(l => <article className="card" key={l.titulo}>
              <Icon name={l.icon}/>
              <h3>{l.titulo}</h3>
              <p>{l.texto}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section alt" id="como-funciona">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Como funciona</span>
            <h2>Do pedido à entrega, sem complicação</h2>
          </div>
          <ol className="steps">
            {passos.map((p, i) => <li key={p.titulo}>
              <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>)}
          </ol>
        </div>
      </section>

      <section className="section dark" id="orgaos-publicos">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Órgãos públicos</span>
            <h2>Fornecimento para prefeituras, autarquias e demais órgãos</h2>
            <p>Atendemos dispensas de licitação, pregões eletrônicos e pedidos de cotação para pesquisa de preços. Como empresa de pequeno porte, a KALVEX tem o tratamento diferenciado previsto na Lei Complementar nº 123/2006.</p>
            <p>Para pesquisa de preços ou proposta, envie o termo de referência para <a className="link" href={emailUrl}>{empresa.email}</a>.</p>
          </div>
          <dl className="datasheet">
            <div><dt>Razão social</dt><dd>{empresa.razaoSocial}</dd></div>
            <div><dt>CNPJ</dt><dd>{empresa.cnpj}</dd></div>
            <div><dt>Inscrição estadual (SC)</dt><dd>{empresa.inscricaoEstadual}</dd></div>
            <div><dt>Porte</dt><dd>{empresa.porte}</dd></div>
            <div><dt>Atividade principal</dt><dd>{empresa.cnaePrincipal}</dd></div>
            <div><dt>Atividade secundária</dt><dd>{empresa.cnaeSecundario}</dd></div>
            <div><dt>Sede</dt><dd>{empresa.cidade}/{empresa.uf}</dd></div>
          </dl>
        </div>
      </section>

      <section className="section" id="contato">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Contato</span>
            <h2>Peça um orçamento</h2>
            <p>Mande a lista de itens com as quantidades e, se houver, a especificação técnica. A proposta volta pelo mesmo canal.</p>
          </div>
          <div className="contact-grid">
            <a className="contact-card primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <span className="contact-label">WhatsApp</span>
              <strong>{empresa.telefone}</strong>
              <span className="contact-go">Abrir conversa →</span>
            </a>
            <a className="contact-card" href={emailUrl}>
              <span className="contact-label">E-mail</span>
              <strong>{empresa.email}</strong>
              <span className="contact-go">Escrever e-mail →</span>
            </a>
            <div className="contact-card">
              <span className="contact-label">Localização</span>
              <strong>{empresa.cidade} – {empresa.uf}</strong>
              <span className="contact-go">Atendimento por WhatsApp e e-mail</span>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer className="site-footer">
      <div className="wrap footer-row">
        <Brand/>
        <p>{empresa.razaoSocial}<br/>CNPJ {empresa.cnpj} · IE {empresa.inscricaoEstadual} · {empresa.cidade}/{empresa.uf}</p>
        <p>© {ano} {empresa.fantasia}</p>
      </div>
    </footer>
  </>;
}
