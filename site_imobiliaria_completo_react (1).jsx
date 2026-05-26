import React, { useMemo, useState } from "react";

const BRAND = {
  name: "Albuquerque Engenharia",
  segment: "Engenharia & Imobiliária",
  city: "Ariquemes",
  state: "RO",
  phone: "(69) 99333-8793",
  whatsapp: "https://wa.me/5569993338793",
  instagram: "@engeltonalbuquerque",
  creci: "CREA/CRECI a informar",
  address: "Ariquemes - RO",
};

const navItems = [
  ["Início", "#home"],
  ["Regularização", "#regularizacao"],
  ["Imobiliária", "#imobiliaria"],
  ["Serviços", "#servicos"],
  ["Checklist", "#checklist"],
  ["Conteúdo", "#conteudo"],
  ["Contato", "#contato"],
];

const properties = [
  {
    id: 301,
    status: "Venda",
    type: "Casa",
    title: "Casa familiar com documentação em análise",
    district: "Setor Institucional",
    city: "Ariquemes",
    price: 520000,
    beds: 3,
    baths: 2,
    parking: 2,
    area: 168,
    tag: "Análise documental",
  },
  {
    id: 302,
    status: "Venda",
    type: "Casa",
    title: "Imóvel pronto para financiamento",
    district: "Jardim América",
    city: "Ariquemes",
    price: 680000,
    beds: 3,
    baths: 3,
    parking: 2,
    area: 210,
    tag: "Documentação regular",
  },
  {
    id: 303,
    status: "Venda",
    type: "Terreno",
    title: "Terreno urbano com situação cadastral conferida",
    district: "Cidade Alta",
    city: "Ariquemes",
    price: 185000,
    beds: 0,
    baths: 0,
    parking: 0,
    area: 360,
    tag: "Cadastro conferido",
  },
];

const serviceCards = [
  {
    icon: "clipboard",
    label: "Casa regular em Ariquemes",
    title: "Regularização de imóvel",
    text: "Levantamento da situação existente, análise de documentos, orientação técnica e definição do caminho mais seguro para regularizar.",
  },
  {
    icon: "compass",
    label: "Projeto e adequação",
    title: "Projeto, ampliação e reforma",
    text: "Apoio técnico para quem construiu, ampliou ou reformou e precisa organizar projeto, memorial, área construída e documentação.",
  },
  {
    icon: "fileCheck",
    label: "Antes de vender",
    title: "Análise técnica e documental",
    text: "Verificação prévia para reduzir risco de venda travada por área divergente, cadastro desatualizado ou pendência documental.",
  },
  {
    icon: "landmark",
    label: "Órgãos competentes",
    title: "Acompanhamento de processos",
    text: "Organização de etapas, documentos e orientações para protocolo, atualização cadastral, habite-se e demais exigências aplicáveis.",
  },
];

const checklistItems = [
  ["clipboard", "Projeto aprovado, quando exigível"],
  ["fileCheck", "Licença ou alvará de construção, quando aplicável"],
  ["home", "Habite-se, quando necessário"],
  ["folder", "Cadastro imobiliário atualizado"],
  ["ruler", "Área construída compatível com a realidade"],
  ["building", "Numeração predial regular"],
  ["scale", "Matrícula ou escritura conferida"],
  ["pin", "Situação do terreno analisada"],
];

const serviceProblems = [
  ["warning", "Pendências antes da venda", "Área divergente, cadastro desatualizado, ausência de projeto ou documentação incompleta."],
  ["shield", "Mais segurança na negociação", "A análise técnica reduz surpresa para vendedor, comprador e instituição financeira."],
  ["building", "Imóveis com contexto", "Cards podem mostrar documentação, área, bairro, status técnico e potencial de financiamento."],
  ["calculator", "Financiamento mais previsível", "Organização prévia ajuda a entender o que pode travar ou fortalecer a operação."],
];

const serviceSteps = [
  ["home", "Construção ou ampliação sem projeto", "Levantamento da construção existente, análise documental, adequação de projeto e orientação junto aos órgãos competentes."],
  ["clipboard", "Checklist da casa regular", "Projeto, alvará, habite-se, cadastro imobiliário, área construída, numeração predial, matrícula e terreno."],
  ["hammer", "Reforma e adequação", "Organização técnica para atualizar a realidade física do imóvel e preparar documentação futura."],
  ["search", "Intermediação com análise prévia", "Captação e venda de imóveis com leitura técnica antes da negociação."],
];

const contentPosts = [
  {
    date: "Regularização",
    category: "Orientação",
    title: "Você não construiu errado. Você construiu como pôde.",
    excerpt: "Muitas casas foram feitas em etapas. O ponto agora é organizar documentos, área construída e caminho técnico com segurança.",
  },
  {
    date: "Venda",
    category: "Imobiliária",
    title: "Antes de anunciar, veja se o imóvel está pronto para financiamento",
    excerpt: "Área divergente, cadastro desatualizado e falta de regularização podem atrasar a venda e reduzir força na negociação.",
  },
  {
    date: "Ampliação",
    category: "Engenharia",
    title: "Garagem, varanda e área gourmet também precisam aparecer na documentação",
    excerpt: "Quando a casa cresce, a documentação precisa acompanhar para evitar problemas em venda, inventário ou atualização cadastral.",
  },
];

const testimonials = [
  "Recebi orientação clara sobre os documentos que faltavam e entendi qual etapa deveria resolver primeiro.",
  "A análise mostrou divergência de área e evitou que colocássemos o imóvel à venda sem preparo documental.",
  "A consulta técnica trouxe mais segurança antes de avançar com proposta e financiamento.",
];

const validIconNames = new Set([
  "search",
  "home",
  "building",
  "pin",
  "phone",
  "menu",
  "x",
  "message",
  "star",
  "calendar",
  "arrow",
  "check",
  "shield",
  "calculator",
  "clipboard",
  "fileCheck",
  "warning",
  "folder",
  "ruler",
  "compass",
  "hammer",
  "landmark",
  "scale",
  "bookmark",
  "instagram",
]);

function Icon({ name, size = 20, className = "", fill = "none" }) {
  const common = {
    fill,
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  let body;
  switch (name) {
    case "search":
      body = <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>;
      break;
    case "building":
      body = <><path d="M4 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16" /><path d="M2 21h20" /><path d="M8 7h1" /><path d="M13 7h1" /><path d="M8 12h1" /><path d="M13 12h1" /></>;
      break;
    case "pin":
      body = <><path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></>;
      break;
    case "phone":
      body = <><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" /></>;
      break;
    case "menu":
      body = <><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>;
      break;
    case "x":
      body = <><path d="M18 6 6 18" /><path d="M6 6l12 12" /></>;
      break;
    case "message":
      body = <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" /><path d="M8 10h8" /><path d="M8 14h5" /></>;
      break;
    case "star":
      body = <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.2l-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />;
      break;
    case "calendar":
      body = <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M8 2v4" /><path d="M16 2v4" /><path d="M3 10h18" /></>;
      break;
    case "arrow":
      body = <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>;
      break;
    case "check":
      body = <><circle cx="12" cy="12" r="9" /><path d="M8 12l2.5 2.5L16 9" /></>;
      break;
    case "shield":
      body = <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="M9 12l2 2 4-5" /></>;
      break;
    case "calculator":
      body = <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M8 6h8" /><path d="M8 10h.01" /><path d="M12 10h.01" /><path d="M16 10h.01" /><path d="M8 14h.01" /><path d="M12 14h.01" /></>;
      break;
    case "clipboard":
      body = <><rect x="7" y="3" width="10" height="4" rx="1" /><path d="M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3" /><path d="M9 14l2 2 4-5" /></>;
      break;
    case "fileCheck":
      body = <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M9 15l2 2 4-5" /></>;
      break;
    case "warning":
      body = <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M12 11v4" /><path d="M12 18h.01" /></>;
      break;
    case "folder":
      body = <><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /><path d="M9 14l2 2 4-5" /></>;
      break;
    case "ruler":
      body = <><path d="M4 19 19 4l1 1L5 20Z" /><path d="M8 15l1 1" /><path d="M11 12l1 1" /><path d="M14 9l1 1" /></>;
      break;
    case "compass":
      body = <><circle cx="12" cy="12" r="9" /><path d="M15 9l-2 6-6 2 2-6Z" /></>;
      break;
    case "hammer":
      body = <><path d="M14 6l4 4" /><path d="M13 7 5 15l4 4 8-8" /><path d="M8 12l4 4" /><path d="M16 4l4 4" /></>;
      break;
    case "landmark":
      body = <><path d="M3 21h18" /><path d="M5 21V10" /><path d="M9 21V10" /><path d="M15 21V10" /><path d="M19 21V10" /><path d="M2 10h20" /><path d="M12 3 3 8h18Z" /></>;
      break;
    case "scale":
      body = <><path d="M12 3v18" /><path d="M6 6h12" /><path d="M6 6l-4 7h8Z" /><path d="M18 6l-4 7h8Z" /></>;
      break;
    case "bookmark":
      body = <path d="M6 3h12a1 1 0 0 1 1 1v18l-7-4-7 4V4a1 1 0 0 1 1-1Z" />;
      break;
    case "instagram":
      body = <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>;
      break;
    case "home":
    default:
      body = <><path d="M3 11.5 12 4l9 7.5" /><path d="M5 10.5V20h14v-9.5" /><path d="M9 20v-6h6v6" /></>;
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true" {...common}>
      {body}
    </svg>
  );
}

function formatCurrency(value, status) {
  const formatted = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
  return status === "Aluguel" ? `${formatted}/mês` : formatted;
}

function runSelfTests() {
  const saleText = formatCurrency(520000, "Venda");
  const rentText = formatCurrency(2500, "Aluguel");
  const serviceIconNames = serviceCards.map((card) => card.icon);
  const checklistIconNames = checklistItems.map((item) => item[0]);
  const problemIconNames = serviceProblems.map((item) => item[0]);
  const stepIconNames = serviceSteps.map((item) => item[0]);

  console.assert(typeof saleText === "string" && saleText.includes("520"), "formatCurrency deve formatar venda em BRL.");
  console.assert(rentText.includes("/mês"), "formatCurrency deve incluir /mês para aluguel.");
  console.assert(BRAND.whatsapp.includes("5569993338793"), "WhatsApp deve conter o número principal.");
  console.assert(Array.isArray(navItems) && navItems.every((item) => Array.isArray(item) && item.length === 2), "navItems deve conter pares [label, href].");
  console.assert(Array.isArray(checklistItems) && checklistItems.length === 8, "Checklist principal deve conter 8 itens.");
  console.assert(serviceCards.every((card) => validIconNames.has(card.icon)), "Todos os cards de serviço devem usar ícones existentes.");
  console.assert(serviceIconNames.concat(checklistIconNames, problemIconNames, stepIconNames).every((name) => validIconNames.has(name)), "Todos os blocos devem usar ícones existentes.");
  console.assert(properties.every((item) => typeof item.price === "number"), "Todos os imóveis devem ter preço numérico.");
}

runSelfTests();

function LogoMark({ size = "md" }) {
  const box = size === "lg" ? "h-20 w-20" : "h-12 w-12";
  const bar = size === "lg" ? "w-4" : "w-2.5";
  return (
    <div className={`${box} relative flex items-end justify-center gap-1`} aria-label="Marca Albuquerque Engenharia">
      <div className={`${bar} h-[48%] rounded-t-sm bg-gradient-to-t from-[#7A4308] via-[#B87512] to-[#F7C86A] shadow-lg`} />
      <div className={`${bar} h-[78%] rounded-t-sm bg-gradient-to-t from-[#8A4A08] via-[#D99A2B] to-[#FFE0A0] shadow-lg`} />
      <div className={`${bar} h-[60%] rounded-t-sm bg-gradient-to-t from-[#6A3804] via-[#B87512] to-[#F7C86A] shadow-lg`} />
      <div className="absolute -bottom-1 h-1 w-[72%] rounded-full bg-[#D99A2B]" />
    </div>
  );
}

function SectionHeader({ eyebrow, title, subtitle, align = "center" }) {
  return (
    <div className={`mb-10 max-w-3xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}>
      <p className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-[#B87512]">{eyebrow}</p>
      <h2 className="text-3xl font-black tracking-tight text-neutral-950 md:text-5xl">{title}</h2>
      {subtitle ? <p className="mt-4 text-base leading-7 text-neutral-600">{subtitle}</p> : null}
    </div>
  );
}

function ArchitecturalBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
      <div className="absolute right-[-6rem] top-12 h-[520px] w-[520px] border border-[#D99A2B]/25" />
      <div className="absolute right-8 top-28 h-[320px] w-[360px] border border-[#D99A2B]/20" />
      <div className="absolute right-28 top-0 h-[520px] w-px bg-[#D99A2B]/20" />
      <div className="absolute right-0 top-72 h-px w-[620px] bg-[#D99A2B]/20" />
      <div className="absolute right-56 top-32 h-[360px] w-px rotate-45 bg-[#D99A2B]/20" />
      <div className="absolute right-20 top-8 h-[420px] w-px -rotate-45 bg-[#D99A2B]/15" />
    </div>
  );
}

function PropertyCard({ property }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-[#E8D4B9] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 bg-gradient-to-br from-neutral-950 via-[#7A4308] to-[#D99A2B]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,.22),transparent_30%),linear-gradient(to_top,rgba(0,0,0,.62),transparent_58%)]" />
        <ArchitecturalBackdrop />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-black uppercase text-neutral-950">{property.status}</span>
          <span className="rounded-full bg-[#D99A2B] px-3 py-1 text-xs font-black uppercase text-white">{property.tag}</span>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-sm font-semibold text-white/80">Código {property.id}</p>
          <h3 className="mt-1 line-clamp-2 text-xl font-black text-white">{property.title}</h3>
        </div>
      </div>
      <div className="p-5">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-neutral-500">
          <Icon name="pin" size={16} className="text-[#B87512]" />
          <span>{property.district}, {property.city}</span>
        </div>
        <p className="mb-5 text-2xl font-black text-neutral-950">{formatCurrency(property.price, property.status)}</p>
        <div className="grid grid-cols-4 gap-2 border-t border-[#F0DEC6] pt-4 text-sm text-neutral-600">
          <div className="flex flex-col items-center gap-1 rounded-2xl bg-[#FFF8EE] p-2"><Icon name="home" size={17} /><span>{property.beds || "-"}</span></div>
          <div className="flex flex-col items-center gap-1 rounded-2xl bg-[#FFF8EE] p-2"><Icon name="clipboard" size={17} /><span>{property.baths || "-"}</span></div>
          <div className="flex flex-col items-center gap-1 rounded-2xl bg-[#FFF8EE] p-2"><Icon name="building" size={17} /><span>{property.parking || "-"}</span></div>
          <div className="flex flex-col items-center gap-1 rounded-2xl bg-[#FFF8EE] p-2"><Icon name="ruler" size={17} /><span>{property.area}m²</span></div>
        </div>
        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-neutral-950 px-4 py-3 font-bold text-white transition group-hover:bg-[#B87512]">
          Ver análise do imóvel <Icon name="arrow" size={17} />
        </button>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [serviceFocus, setServiceFocus] = useState("Regularização");
  const [propertyType, setPropertyType] = useState("Todos");
  const [district, setDistrict] = useState("");
  const [cookieVisible, setCookieVisible] = useState(true);

  const filtered = useMemo(() => {
    return properties.filter((item) => {
      const matchType = propertyType === "Todos" || item.type === propertyType;
      const matchDistrict = !district || item.district.toLowerCase().includes(district.toLowerCase());
      return matchType && matchDistrict;
    });
  }, [propertyType, district]);

  return (
    <main className="min-h-screen bg-[#FFF8EE] text-neutral-950">
      <header className="sticky top-0 z-40 border-b border-[#D99A2B]/20 bg-white/95 text-neutral-950 shadow-xl shadow-neutral-950/5 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs text-neutral-600 md:px-6">
          <a href={BRAND.whatsapp} className="flex items-center gap-2 font-bold text-neutral-950">
            <Icon name="phone" size={14} className="text-[#B87512]" /> {BRAND.phone} Atendimento
          </a>
          <div className="hidden items-center gap-5 md:flex">
            <a className="hover:text-[#B87512]" href={BRAND.whatsapp}>WhatsApp</a>
            <a className="hover:text-[#B87512]" href="#checklist">Checklist da casa regular</a>
            <a className="hover:text-[#B87512]" href="#contato">Análise inicial</a>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <a href="#home" className="flex items-center gap-3">
            <LogoMark />
            <div>
              <p className="text-xl font-black leading-none tracking-tight">{BRAND.name}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.22em] text-[#B87512]">{BRAND.segment}</p>
            </div>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-bold lg:flex">
            {navItems.map(([item, href]) => (
              <a key={item} href={href} className="text-neutral-700 transition hover:text-[#B87512]">{item}</a>
            ))}
          </nav>
          <button className="rounded-2xl border border-[#D99A2B]/30 p-3 lg:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label="Abrir menu">
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>
        {menuOpen ? (
          <div className="border-t border-[#D99A2B]/20 bg-white px-4 py-4 lg:hidden">
            <div className="grid gap-3 text-sm font-bold">
              {navItems.map(([item, href]) => (
                <a key={item} href={href} className="rounded-2xl bg-[#FFF8EE] px-4 py-3 text-neutral-800">{item}</a>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <section id="home" className="relative overflow-hidden bg-[#FFF8EE] text-neutral-950">
        <ArchitecturalBackdrop />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(217,154,43,.18),transparent_28%),linear-gradient(to_bottom,#fff,#FFF8EE)]" />
        <div className="relative mx-auto grid min-h-[780px] max-w-7xl items-center gap-10 px-4 py-16 md:px-6 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="mb-8 flex items-center gap-4">
              <LogoMark size="lg" />
              <div>
                <p className="font-serif text-2xl font-black uppercase tracking-wide text-[#8A4A08]">Albuquerque</p>
                <p className="font-serif text-sm font-bold uppercase tracking-[0.18em] text-[#8A4A08]">Engenharia & Imobiliária</p>
                <div className="mt-3 h-1 w-44 rounded-full bg-gradient-to-r from-transparent via-[#D99A2B] to-transparent" />
              </div>
            </div>
            <p className="mb-5 inline-flex rounded-full border border-[#D99A2B]/40 bg-white px-4 py-2 text-sm font-black uppercase tracking-[0.2em] text-[#B87512] shadow-sm">Regularização, engenharia e intermediação imobiliária</p>
            <h1 className="max-w-4xl text-5xl font-black uppercase tracking-tight md:text-7xl">Você não construiu errado. <span className="text-[#B87512]">Agora pode organizar.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-700">Atendimento técnico para quem construiu, ampliou, herdou, quer vender, financiar ou regularizar imóvel em Ariquemes e região. Análise documental, engenharia e estratégia imobiliária no mesmo processo.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={BRAND.whatsapp} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#B87512] px-6 py-4 font-black text-white shadow-lg shadow-[#B87512]/20 transition hover:bg-[#7A4308]">Pedir análise inicial <Icon name="message" size={19} /></a>
              <a href="#checklist" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#D99A2B]/35 bg-white px-6 py-4 font-black text-neutral-950 transition hover:border-[#B87512]">Ver checklist <Icon name="clipboard" size={19} /></a>
            </div>
          </div>

          <div className="relative rounded-[2rem] border border-[#E8D4B9] bg-white p-5 text-neutral-950 shadow-2xl shadow-[#7A4308]/10">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#D99A2B]/20 blur-2xl" />
            <div className="mb-5 flex rounded-3xl bg-[#FFF8EE] p-1">
              {["Regularização", "Venda", "Ampliação"].map((item) => (
                <button key={item} onClick={() => setServiceFocus(item)} className={`flex-1 rounded-2xl px-3 py-3 text-xs font-black uppercase transition md:text-sm ${serviceFocus === item ? "bg-neutral-950 text-white shadow" : "text-neutral-500"}`}>{item}</button>
              ))}
            </div>
            <div className="rounded-[1.5rem] border border-[#E8D4B9] bg-gradient-to-br from-white to-[#FFF8EE] p-5">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#B87512]">Diagnóstico inicial</p>
              <h2 className="mt-3 text-3xl font-black uppercase tracking-tight">Qual é a situação do seu imóvel?</h2>
              <p className="mt-3 leading-7 text-neutral-600">Responda ao formulário e direcione o atendimento para documentação, projeto, venda, financiamento ou regularização.</p>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-neutral-700">Tipo de necessidade<select className="rounded-2xl border border-[#E8D4B9] bg-white px-4 py-3 outline-none focus:border-[#B87512]"><option>Regularizar imóvel</option><option>Vender imóvel</option><option>Financiar imóvel</option><option>Ampliar ou reformar</option></select></label>
              <label className="grid gap-2 text-sm font-bold text-neutral-700">Localização<input placeholder="Ex.: Ariquemes, Setor 03" className="rounded-2xl border border-[#E8D4B9] px-4 py-3 outline-none focus:border-[#B87512]" /></label>
              <label className="grid gap-2 text-sm font-bold text-neutral-700">Situação atual<select className="rounded-2xl border border-[#E8D4B9] bg-white px-4 py-3 outline-none focus:border-[#B87512]"><option>Construído em etapas</option><option>Ampliado sem atualizar documentos</option><option>Sem projeto</option><option>Documentação incompleta</option></select></label>
              <label className="grid gap-2 text-sm font-bold text-neutral-700">Objetivo<select className="rounded-2xl border border-[#E8D4B9] bg-white px-4 py-3 outline-none focus:border-[#B87512]"><option>Quero orientação</option><option>Quero vender</option><option>Quero financiar</option><option>Quero atualizar cadastro</option></select></label>
            </div>
            <a href={BRAND.whatsapp} className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#B87512] px-5 py-4 font-black text-white shadow-lg shadow-[#B87512]/20 transition hover:bg-[#7A4308]">Chamar no direct/WhatsApp <Icon name="message" size={18} /></a>
          </div>
        </div>
      </section>

      <section id="regularizacao" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeader eyebrow="Regularização técnica" title="Regularizar é cuidar da história da sua família" subtitle="A identidade visual segue o padrão das suas peças: branco, preto, dourado/caramelo, ícones lineares, arquitetura técnica e comunicação direta." />
          <div className="grid gap-6 lg:grid-cols-4">
            {serviceCards.map((item) => (
              <article key={item.title} className="rounded-[2rem] border border-[#E8D4B9] bg-[#FFF8EE] p-6 shadow-sm transition hover:-translate-y-1 hover:bg-white hover:shadow-xl">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D99A2B]/40 bg-white text-[#B87512] shadow-sm"><Icon name={item.icon} size={28} /></div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#B87512]">{item.label}</p>
                <h3 className="mt-3 text-2xl font-black text-neutral-950">{item.title}</h3>
                <p className="mt-4 leading-7 text-neutral-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="imobiliaria" className="relative overflow-hidden bg-neutral-950 py-24 text-white">
        <ArchitecturalBackdrop />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div className="rounded-[2rem] border border-[#D99A2B]/20 bg-white/5 p-8 shadow-2xl backdrop-blur">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#D99A2B]">Engenharia & Imobiliária</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">Antes de vender, faça uma análise técnica e documental.</h2>
            <p className="mt-5 leading-8 text-white/72">O comprador pode gostar do imóvel, mas o financiamento pode travar se a documentação não estiver em ordem. A Albuquerque Engenharia conecta regularização, venda segura e decisão imobiliária.</p>
            <a href={BRAND.whatsapp} className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-[#D99A2B] px-6 py-4 font-black text-neutral-950">Falar com especialista <Icon name="message" size={18} /></a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {serviceProblems.map(([icon, title, text]) => (
              <div key={title} className="rounded-3xl border border-[#D99A2B]/20 bg-white/5 p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D99A2B] text-neutral-950"><Icon name={icon} size={24} /></div>
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="servicos" className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeader align="left" eyebrow="Serviços principais" title="Um site para captar casos reais: regularizar, vender, ampliar e financiar" subtitle="A comunicação foi desenhada para converter pessoas que têm casa construída, ampliada, herdada ou prestes a ser vendida." />
            <div className="rounded-[2rem] border border-[#E8D4B9] bg-white p-6 shadow-sm">
              <p className="text-lg font-black">Mensagem central da marca</p>
              <p className="mt-3 leading-7 text-neutral-600">Você construiu como pôde. Agora pode organizar com mais segurança. Essa frase passa acolhimento, autoridade técnica e direciona o visitante para uma análise inicial sem julgamento.</p>
            </div>
          </div>
          <div className="grid gap-5">
            {serviceSteps.map(([icon, title, text]) => (
              <article key={title} className="flex gap-4 rounded-[2rem] border border-[#E8D4B9] bg-white p-5 shadow-sm">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#B87512] text-white"><Icon name={icon} size={26} /></div>
                <div><h3 className="text-xl font-black">{title}</h3><p className="mt-2 leading-7 text-neutral-600">{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="checklist" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeader align="left" eyebrow="Checklist" title="Checklist da casa regular em Ariquemes" subtitle="Seção baseada no conteúdo das suas artes. Ela pode virar formulário, página de captura ou material gratuito para WhatsApp." />
            <div className="rounded-[2rem] border border-[#E8D4B9] bg-[#FFF8EE] p-5">
              <div className="flex items-start gap-4"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#B87512] text-white"><Icon name="bookmark" size={22} /></div><div><p className="text-xl font-black">Salve este checklist antes de construir, reformar ou vender.</p><p className="mt-2 text-neutral-600">Cada caso exige análise técnica e documental.</p></div></div>
            </div>
          </div>
          <div className="grid gap-3">
            {checklistItems.map(([icon, text], index) => (
              <div key={text} className="flex items-center gap-4 rounded-2xl border border-[#D99A2B]/45 bg-[#FFF8EE] p-4 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#B87512] text-white"><Icon name="check" size={22} /></div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D99A2B]/40 bg-white text-[#B87512]"><Icon name={icon} size={22} /></div>
                <p className="font-bold text-neutral-800"><span className="mr-2 text-[#B87512]">{index + 1}.</span>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#B87512] py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-6 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div><p className="text-sm font-black uppercase tracking-[0.25em] text-white/75">Prova social</p><h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">Clareza técnica gera confiança.</h2><p className="mt-5 leading-8 text-white/80">Depois substituímos estes textos por depoimentos reais, prints autorizados ou avaliações do Google.</p></div>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((text, index) => (
              <article key={text} className="rounded-3xl bg-white p-6 text-neutral-950 shadow-lg"><div className="mb-4 flex gap-1 text-[#B87512]">{Array.from({ length: 5 }).map((_, starIndex) => <Icon key={starIndex} name="star" size={16} fill="currentColor" />)}</div><p className="text-sm leading-6 text-neutral-600">{text}</p><p className="mt-5 font-black">Cliente {index + 1}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <SectionHeader eyebrow="Imóveis" title="Imobiliária com diferencial técnico" subtitle="A listagem de imóveis pode destacar documentação regular, análise pendente, possibilidade de financiamento e status técnico." />
        <div className="mb-8 grid gap-4 rounded-[2rem] border border-[#E8D4B9] bg-white p-5 shadow-sm md:grid-cols-3">
          <label className="grid gap-2 text-sm font-bold text-neutral-700">Tipo de imóvel<select value={propertyType} onChange={(event) => setPropertyType(event.target.value)} className="rounded-2xl border border-[#E8D4B9] bg-white px-4 py-3 outline-none focus:border-[#B87512]"><option>Todos</option><option>Casa</option><option>Terreno</option></select></label>
          <label className="grid gap-2 text-sm font-bold text-neutral-700">Bairro<input value={district} onChange={(event) => setDistrict(event.target.value)} placeholder="Ex.: Jardim América" className="rounded-2xl border border-[#E8D4B9] px-4 py-3 outline-none focus:border-[#B87512]" /></label>
          <div className="flex items-end"><div className="w-full rounded-2xl bg-[#FFF8EE] px-4 py-3"><p className="text-xs font-black uppercase tracking-[0.2em] text-[#B87512]">Resultado</p><p className="text-xl font-black">{filtered.length} imóveis</p></div></div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{filtered.map((property) => <PropertyCard key={property.id} property={property} />)}</div>
      </section>

      <section id="conteudo" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeader eyebrow="Conteúdo estratégico" title="Pautas que combinam engenharia, documentação e venda" subtitle="O site pode funcionar como base dos posts do Instagram, capturando leads por tema: venda, ampliação, inventário, financiamento e regularização." />
          <div className="grid gap-6 md:grid-cols-3">
            {contentPosts.map((post) => (
              <article key={post.title} className="rounded-[2rem] border border-[#E8D4B9] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><div className="mb-5 flex items-center justify-between text-sm font-bold text-neutral-500"><span className="flex items-center gap-2"><Icon name="calendar" size={16} className="text-[#B87512]" /> {post.date}</span><span className="rounded-full bg-[#FFF8EE] px-3 py-1 text-[#B87512]">{post.category}</span></div><h3 className="text-2xl font-black leading-tight">{post.title}</h3><p className="mt-4 leading-7 text-neutral-600">{post.excerpt}</p><button className="mt-6 inline-flex items-center gap-2 font-black text-[#B87512]">Ler orientação <Icon name="arrow" size={17} /></button></article>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="relative overflow-hidden bg-neutral-950 py-20 text-white">
        <ArchitecturalBackdrop />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 md:px-6 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#D99A2B]">Contato</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">Quer conversar sobre seu imóvel sem compromisso?</h2>
            <p className="mt-5 leading-8 text-white/70">Me chame no direct ou WhatsApp. O formulário pode ser conectado depois ao WhatsApp, e-mail, Google Sheets, CRM ou automação.</p>
            <div className="mt-8 grid gap-3 text-white/80">
              <p className="flex items-center gap-3"><Icon name="phone" size={18} className="text-[#D99A2B]" /> {BRAND.phone}</p>
              <p className="flex items-center gap-3"><Icon name="instagram" size={18} className="text-[#D99A2B]" /> {BRAND.instagram}</p>
              <p className="flex items-center gap-3"><Icon name="pin" size={18} className="text-[#D99A2B]" /> {BRAND.address}</p>
            </div>
          </div>
          <form className="rounded-[2rem] bg-white p-6 text-neutral-950 shadow-2xl">
            <div className="grid gap-4 md:grid-cols-2">
              <input placeholder="Nome" className="rounded-2xl border border-[#E8D4B9] px-4 py-4 outline-none focus:border-[#B87512]" />
              <input placeholder="Telefone/WhatsApp" className="rounded-2xl border border-[#E8D4B9] px-4 py-4 outline-none focus:border-[#B87512]" />
              <input placeholder="E-mail" className="rounded-2xl border border-[#E8D4B9] px-4 py-4 outline-none focus:border-[#B87512] md:col-span-2" />
              <select className="rounded-2xl border border-[#E8D4B9] bg-white px-4 py-4 outline-none focus:border-[#B87512] md:col-span-2"><option>Quero regularizar meu imóvel</option><option>Construí ou ampliei sem projeto</option><option>Quero vender minha casa</option><option>Quero análise para financiamento</option></select>
              <textarea placeholder="Conte rapidamente a situação do imóvel" rows={5} className="rounded-2xl border border-[#E8D4B9] px-4 py-4 outline-none focus:border-[#B87512] md:col-span-2" />
            </div>
            <button type="button" className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#B87512] px-5 py-4 font-black text-white transition hover:bg-[#7A4308]">Enviar análise inicial <Icon name="message" size={18} /></button>
          </form>
        </div>
      </section>

      <footer className="bg-[#070707] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-2 md:px-6 lg:grid-cols-5">
          <div className="lg:col-span-2"><div className="flex items-center gap-3"><LogoMark /><div><p className="text-xl font-black">{BRAND.name}</p><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D99A2B]">{BRAND.segment}</p></div></div><p className="mt-5 max-w-md leading-7 text-white/60">Site institucional e comercial para engenharia, regularização documental e atuação imobiliária com identidade visual Albuquerque.</p></div>
          {["Regularização", "Engenharia", "Imobiliária"].map((title) => (<div key={title}><p className="mb-4 font-black uppercase tracking-[0.18em] text-[#D99A2B]">{title}</p><div className="grid gap-3 text-sm text-white/60"><a href="#regularizacao" className="hover:text-white">Casa regular</a><a href="#servicos" className="hover:text-white">Análise técnica</a><a href="#contato" className="hover:text-white">Contato</a></div></div>))}
        </div>
        <div className="border-t border-white/10 px-4 py-6 text-center text-sm text-white/45">© 2026 {BRAND.name}. Versão inicial do site. Substituir dados técnicos, registros profissionais, textos jurídicos e imagens antes da publicação.</div>
      </footer>

      <a href={BRAND.whatsapp} className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#B87512] text-white shadow-2xl shadow-[#7A4308]/30 transition hover:scale-105" aria-label="Falar no WhatsApp"><Icon name="message" size={26} /></a>

      {cookieVisible ? (
        <div className="fixed bottom-5 left-5 right-5 z-50 mx-auto max-w-3xl rounded-3xl border border-[#E8D4B9] bg-white p-4 shadow-2xl md:left-6 md:right-auto"><div className="flex flex-col gap-4 md:flex-row md:items-center"><p className="text-sm leading-6 text-neutral-600">Usamos cookies para melhorar navegação, medir acessos e personalizar atendimento. Ajuste a política de privacidade antes do lançamento.</p><button onClick={() => setCookieVisible(false)} className="shrink-0 rounded-2xl bg-neutral-950 px-5 py-3 text-sm font-black text-white">Aceitar</button></div></div>
      ) : null}
    </main>
  );
}

                “Você construiu como pôde. Agora pode organizar com mais segurança.” Essa frase passa acolhimento, autoridade técnica e direciona o visitante para uma análise inicial sem julgamento.
              </p>
            </div>
          </div>
          <div className="grid gap-5">
            {serviceSteps.map(([icon, title, text]) => (
              <article key={title} className="flex gap-4 rounded-[2rem] border border-[#E8D4B9] bg-white p-5 shadow-sm">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#B87512] text-white">
                  <I