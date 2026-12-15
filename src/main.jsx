import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Gamepad2, Headset, UsersRound, MessageCircle, Clock3, Sparkles, Tag, ChevronLeft, ChevronRight } from 'lucide-react';
import './style.css';

const discord = 'https://discord.com/invite/PcM7ntRnj';
const tiktok = 'https://www.tiktok.com/@santxs.1v1010';
const WHATSAPP_NUMBER = '557598164933';
const PIX_KEY = 'ab3f0dbd-0485-45b5-aec5-80ea5ae4bb9e';
const supportWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Preciso de suporte humano da SAN Store BR.')}`;

const categories = [
  { id: 'pcs-virtuais', name: 'PCs Virtuais', icon: '&#8984;' },
  { id: 'jogos', name: 'Jogos', icon: '&#127918;' },
  { id: 'planos', name: 'Planos', icon: '&#9719;' },
  { id: 'free-fire', name: 'Free Fire', icon: '&#9678;' },
  { id: 'blox-fruits', name: 'Blox Fruits', icon: '&#9672;' },
];

const products = [
  { id: 'netflix-premium', name: 'Netflix', folder: 'netflix', image: 'bannernetflix.jfif', desc: 'Netflix Premium.', tag: 'DIGITAL', category: 'planos', price: 8.99, available: true },
  { id: 'xbox-ultimo-30-dias', name: 'Xbox Ultimate', folder: 'xbox', image: 'banner.jfif', desc: 'Xbox Premium.', tag: 'GAME', category: 'planos', price: 6.99, available: true },
  { id: 'fifa-23', name: 'FIFA 23', folder: 'fifa23', image: 'banner.jfif', desc: 'FIFA 23.', tag: 'GAME', category: 'jogos', price: 8.99, available: true },
  { id: 'fortnite-external-private-cheat', name: 'Fortnite External Private Cheat', folder: 'fortniteexternal', image: 'banner.jfif', desc: 'Fortnite External Private Cheat', tag: 'JOGO', category: 'jogos', variants: [{ group: 'Duração', options: [{ name: '1 dia', price: 55 }, { name: '3 dias', price: 90 }, { name: '7 dias', price: 172.75 }, { name: '30 dias', price: 350 }] }], available: true },
  { id: 'ff-2019', name: 'Free Fire 2019', folder: 'FF-2019', image: 'banner.jfif', desc: 'Produto digital para Free Fire.', tag: 'MOBILE', category: 'free-fire', price: 7.99, available: true },
  { id: 'ff-2022', name: 'Free Fire 2022', folder: 'FF-2022', image: 'banner.jfif', desc: 'Produto digital para Free Fire Mobile.', tag: 'MOBILE', category: 'free-fire', price: 9.99, available: true },
  { id: 'ffh4x-safe', name: 'FFH4X SAFE', folder: 'ffh4xsafe', image: 'banner.jfif', desc: 'FFH4X SAFE.', tag: 'MOBILE', category: 'free-fire', variants: [{ group: 'Duração', options: [{ name: '1 dia', price: 25.90 }, { name: '3 dias', price: 30.90 }, { name: '7 dias', price: 27.90 }, { name: '30 dias', price: 60.90 }, { name: 'Permanente', price: 300.90 }] }], available: true },
  { id: 'bypass-iphone', name: 'BYPASS IPHONE', folder: 'bypassiphone', image: 'banner.jfif', desc: 'BYPASS IPHONE.', tag: 'MOBILE', category: 'free-fire', variants: [{ group: 'Duração', options: [{ name: '1 dia', price: 25.90 }, { name: '3 dias', price: 30.90 }, { name: '7 dias', price: 27.90 }, { name: '30 dias', price: 50.90 }] }], available: true },
  { id: 'cloud-pc-rtx-5070', name: 'PC RTX 5070', folder: 'cloud-pc-rtx-5070', image: 'banner.jfif', desc: 'Conheça o Cloud PC RTX 5070.', tag: 'CLOUD PC', category: 'pcs-virtuais', price: 8.99, available: true },
  { id: 'cloud-gaming-ilimitado', name: 'Cloud Gaming Ilimitado', folder: 'cloudgamingilimitado', image: 'banner.jfif', desc: 'Cloud Gaming Ilimitado.', tag: 'CLOUD GAMING', category: 'pcs-virtuais', variants: [{ group: 'Plano', options: [{ name: 'Permanente', price: 18.99 }] }], available: true },
  { id: 'pc-virtual-rtx-3060', name: 'PC RTX 3060', folder: 'pc-virtual-rtx-3060', image: 'banner.jfif', desc: 'Conheça o PC Virtual RTX 3060.', tag: 'PC VIRTUAL', category: 'pcs-virtuais', price: 7.99, available: true },
  { id: 'pc-para-fivem', name: 'PC para FiveM', folder: 'cloud-pc-rtx-5070', image: 'banner.jfif', desc: 'PC para FiveM.', tag: 'CLOUD PC', category: 'pcs-virtuais', price: 10.99, available: true },
  { id: 'pc-moonlight', name: 'PC Moonlight', folder: 'pcmoonlight', image: '8e10211c-1986-44dc-8ae0-ee58e429e34b.jfif', desc: 'Acesso ao PC Moonlight. Escolha a duração ou o plano desejado.', tag: 'CLOUD PC', category: 'pcs-virtuais', variants: [
    { group: 'Planos disponíveis', options: [{ name: '1 hora', price: 12.99 }, { name: 'Mensal Basic', price: 79.99 }, { name: 'Mensal Premium', price: 129.99 }] },
  ], available: true },
  { id: 'gta-5-lite', name: 'GTA 5 LITE', folder: 'gta-5-lite', image: 'bannernovogta.jfif', desc: 'Versão Lite de GTA 5.', tag: 'GAME', category: 'jogos', price: 9.99, available: true },
  { id: 'gta-6', name: 'GTA 6', folder: 'gta6', image: '904af84f-78bf-4bd8-9866-edd5d30a5b71.jfif', desc: 'Produto digital relacionado ao GTA 6.', tag: 'GAME', category: 'jogos', price: 14.99, available: true },
  { id: 'forza-horizon-6', name: 'Forza Horizon 6', folder: 'forza6', image: 'f334851d-8bba-45cf-96b5-d4c4e1205f52.jfif', desc: 'Produto digital relacionado ao Forza Horizon 6.', tag: 'GAME', category: 'jogos', price: 7.99, available: true },
  { id: 'astro-bot-mobile', name: 'Astro Bot Mobile', folder: 'astrobot', image: 'c51fae0f-1038-4968-8b68-662dba5cb374.jfif', desc: 'Produto digital relacionado ao Astro Bot Mobile.', tag: 'GAME', category: 'jogos', price: 9.99, available: true },
  { id: 'up-contas-blox-fruits', name: 'UP de Contas Blox Fruits', folder: 'upcontasbloxfruits', image: '26e0227f-f8e1-435c-bae2-94fb98294279.jfif', desc: 'Serviços de evolução e aprimoramento de contas Blox Fruits. Escolha entre farms, estilos de luta e espadas disponíveis. Cada opção possui seu próprio preço.', tag: 'BLOX FRUITS', category: 'blox-fruits', variants: [
    { group: 'Farms', options: [{ name: 'Beli (a cada 1M)', price: 2.50 }, { name: 'Maestria (a cada 100)', price: 4 }, { name: 'Fragmentos (a cada 1K)', price: 3 }, { name: 'Níveis (a cada 100, até nível 2800)', price: 4 }] },
    { group: 'Estilos de luta', options: [{ name: 'God Human', price: 20 }, { name: 'Sanguine Art', price: 25 }] },
    { group: 'Espadas', options: [{ name: 'True Triple Katana', price: 15 }, { name: 'Cursed Dual Katana', price: 10 }, { name: 'Hallow Scythe', price: 15 }, { name: 'Dark Dagger', price: 25 }, { name: 'Shark Anchor', price: 15 }, { name: 'Fox Lamp', price: 13 }, { name: 'Pole (2ª Forma)', price: 13 }, { name: 'Pole (1ª Forma)', price: 7 }, { name: 'Tushita', price: 7 }, { name: 'Rengoku', price: 8 }] },
  ], available: true },
  { id: 'conta-blox-fruits', name: 'Conta Blox Fruits', folder: 'contasbloxfruits', image: 'afdd11e4-704d-402c-919e-fe64e904960c.jfif', desc: 'Conta de Blox Fruits. Consulte as características e condições da conta antes da aquisição.', tag: 'BLOX FRUITS', category: 'blox-fruits', price: 7.99, available: true },
  { id: 'god-level-kitsune', name: 'God + Level Max + Kitsune Ingerida', folder: 'godlevelmaxkitsune', image: '850159ad-8e9d-4c85-a47d-3d84a0a0214d.jfif', desc: 'Pacote de conta Blox Fruits com God, Level Max e Kitsune ingerida.', tag: 'BLOX FRUITS', category: 'blox-fruits', price: 19.99, available: true },
  { id: 'combo-pvp', name: 'Combo PvP', folder: 'combopvp', image: '3298578a-de34-4ee5-a258-a85cc72ac84e.jfif', desc: 'Combo de conteúdo relacionado ao PvP de Blox Fruits.', tag: 'BLOX FRUITS', category: 'blox-fruits', price: 14.99, available: true },
  { id: 'script-blox-fruits', name: 'Script Blox Fruits', folder: 'upcontasbloxfruits', image: '26e0227f-f8e1-435c-bae2-94fb98294279.jfif', desc: 'Script Blox Fruits.', tag: 'BLOX FRUITS', category: 'blox-fruits', price: 5.99, available: true },
];

const benefits = [
  { Icon: Gamepad2, title: 'Variedade de produtos', text: 'Diferentes categorias digitais reunidas em um só lugar.' },
  { Icon: Headset, title: 'Atendimento próximo', text: 'Fale diretamente com a equipe pelo servidor da loja.' },
  { Icon: UsersRound, title: 'Comunidade Discord', text: 'Um espaço para conhecer a loja e entrar em contato.' },
  { Icon: MessageCircle, title: 'Contato simples', text: 'Acesse nosso canal de atendimento de forma prática.' },
];

const money = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
const productLabel = (product) => `${product.name}${product.selectedVariant ? ` — ${product.selectedVariant.name}` : ''}`;
const paymentWhatsApp = (product) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Olá! Já realizei o pagamento do produto ${productLabel(product)} no valor de ${money(product.price)}. Segue o comprovante.`)}`;
const sellerWhatsApp = (product) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Olá! Tenho mais dúvidas e gostaria de comprar o produto ${productLabel(product)} por ${money(product.price)} diretamente com o vendedor.`)}`;
const productImage = (product) => {
  const path = product.folder
    ? `/produtos/${product.folder}/${product.image}`
    : `/${product.image}`;
  return product.id === 'gta-5-lite' ? `${path}?v=20261214-2` : path;
};

function App() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [purchaseProduct, setPurchaseProduct] = useState(null);
  const [pixCopied, setPixCopied] = useState(false);
  const [pendingFeaturedProduct, setPendingFeaturedProduct] = useState(null);
  const bestsellerTrack = useRef(null);
  const close = () => setMenu(false);
  const openPurchase = (product) => { setPixCopied(false); setPurchaseProduct({ ...product, selectedVariant: product.variants ? null : undefined, price: product.variants ? null : product.price }); };
  const selectVariant = (variant) => setPurchaseProduct((current) => ({ ...current, selectedVariant: variant, price: variant.price }));
  const copyPixKey = async () => {
    try { await navigator.clipboard.writeText(PIX_KEY); setPixCopied(true); }
    catch { setPixCopied(false); }
  };
  const showCategory = (id, productId) => {
    setActiveCategory(id);
    close();
    setPendingFeaturedProduct(productId ? { categoryId: id, productId } : null);
  };

  useLayoutEffect(() => {
    if (!pendingFeaturedProduct || activeCategory !== pendingFeaturedProduct.categoryId) return;
    const { productId } = pendingFeaturedProduct;
    const target = document.getElementById(`product-${productId}`);
    if (!target) return;
    document.querySelector('#catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.classList.add('product-highlight');
    const timer = window.setTimeout(() => target.classList.remove('product-highlight'), 1800);
    setPendingFeaturedProduct(null);
    return () => window.clearTimeout(timer);
  }, [activeCategory, pendingFeaturedProduct]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  useEffect(() => {
    if (!purchaseProduct) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event) => { if (event.key === 'Escape') setPurchaseProduct(null); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [purchaseProduct]);

  useEffect(() => {
    const track = bestsellerTrack.current;
    if (!track) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer;
    let resumeTimer;
    let hoverPaused = false;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let dragging = false;
    const stop = () => window.clearInterval(timer);
    const advance = () => {
      const card = track.querySelector('.featured-card');
      if (!card) return;
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      const step = card.getBoundingClientRect().width + gap;
      const max = track.scrollWidth - track.clientWidth;
      if (max <= 2) return;
      if (track.scrollLeft >= max - step / 2) track.scrollTo({ left: 0, behavior: 'smooth' });
      else track.scrollBy({ left: step, behavior: 'smooth' });
    };
    const start = () => {
      stop();
      if (!reducedMotion && !hoverPaused) timer = window.setInterval(advance, 4200);
    };
    const pauseBriefly = () => {
      stop();
      window.clearTimeout(resumeTimer);
      if (!hoverPaused && !reducedMotion) resumeTimer = window.setTimeout(start, 6500);
    };
    const onWheel = (event) => {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        track.scrollBy({ left: event.deltaY, behavior: 'smooth' });
        pauseBriefly();
      }
    };
    const onEnter = () => { hoverPaused = true; stop(); window.clearTimeout(resumeTimer); };
    const onLeave = () => { hoverPaused = false; start(); };
    const onPointerDown = (event) => {
      pauseBriefly();
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      dragging = true;
      dragStartX = event.clientX;
      dragStartScroll = track.scrollLeft;
      track.classList.add('is-dragging');
      track.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event) => {
      if (dragging) track.scrollLeft = dragStartScroll - (event.clientX - dragStartX);
    };
    const onPointerUp = () => { dragging = false; track.classList.remove('is-dragging'); };
    track.addEventListener('wheel', onWheel, { passive: false });
    track.addEventListener('pointerenter', onEnter);
    track.addEventListener('pointerleave', onLeave);
    track.addEventListener('pointerdown', onPointerDown);
    track.addEventListener('pointermove', onPointerMove);
    track.addEventListener('pointerup', onPointerUp);
    track.addEventListener('pointercancel', onPointerUp);
    track.addEventListener('touchstart', pauseBriefly, { passive: true });
    track.addEventListener('focusin', onEnter);
    track.addEventListener('focusout', onLeave);
    start();
    return () => {
      stop(); window.clearTimeout(resumeTimer);
      track.removeEventListener('wheel', onWheel);
      track.removeEventListener('pointerenter', onEnter);
      track.removeEventListener('pointerleave', onLeave);
      track.removeEventListener('pointerdown', onPointerDown);
      track.removeEventListener('pointermove', onPointerMove);
      track.removeEventListener('pointerup', onPointerUp);
      track.removeEventListener('pointercancel', onPointerUp);
      track.removeEventListener('touchstart', pauseBriefly);
      track.removeEventListener('focusin', onEnter);
      track.removeEventListener('focusout', onLeave);
    };
  }, [activeCategory]);

  const moveBestsellers = (direction) => bestsellerTrack.current?.scrollBy({ left: direction * bestsellerTrack.current.clientWidth * 0.78, behavior: 'smooth' });

  const productCard = (product, index) => <article id={`product-${product.id}`} className="product-card reveal visible" style={{ '--delay': `${index * 45}ms` }} key={product.id}>
    <div className="product-image"><img loading="lazy" src={productImage(product)} alt={`Imagem de ${product.name}`} onError={(event) => { event.currentTarget.src = '/identidade/bannersemtexto.jfif'; }}/><span className="product-tag">{product.tag}</span><span className="image-arrow"><ArrowUpRight size={16}/></span></div>
    <div className="product-info"><div><h3>{product.name}</h3><p>{product.desc}</p></div><div className="product-price-row"><strong>{product.variants ? `A partir de ${money(Math.min(...product.variants.flatMap((group) => group.options.map((option) => option.price))))}` : money(product.price)}</strong><span className={product.available ? 'availability available' : 'availability'}>{product.available ? 'Disponível' : 'Em breve'}</span></div><button className="product-link" type="button" disabled={!product.available} onClick={() => openPurchase(product)}>{product.variants ? 'Ver opções' : 'Comprar'} <ArrowRight size={14}/></button></div>
  </article>;

  const categoriesWithProducts = categories.map((category) => ({ ...category, items: products.filter((product) => product.category === category.id) }));
  const featured = ['pc-virtual-rtx-3060', 'gta-5-lite', 'gta-6', 'netflix-premium', 'xbox-ultimo-30-dias', 'astro-bot-mobile', 'forza-horizon-6', 'cloud-pc-rtx-5070'].map((id) => products.find((product) => product.id === id)).filter(Boolean);
  const selectedProducts = activeCategory === 'all' ? [] : products.filter((product) => product.category === activeCategory);

  return <>
    <div className="announcement"><span><Tag size={14}/> OFERTAS E NOVIDADES DA LOJA</span><a href={discord} target="_blank" rel="noreferrer">Entre no Discord para conferir <ArrowUpRight size={14}/></a></div>
    <header className={scrolled ? 'header scrolled' : 'header'}><div className="nav wrap">
      <a className="brand" href="#inicio" onClick={close}><img src="/identidade/logo.jpeg" alt="SAN STORE BR"/><span>SAN STORE <b>BR</b></span></a>
      <button className="menu-toggle" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
      <nav className={menu ? 'nav-links open' : 'nav-links'}><a href="#inicio" onClick={close}>Início</a><a href="#categorias" onClick={close}>Categorias</a><a href="#catalogo" onClick={close}>Produtos</a><a href="#sobre" onClick={close}>Sobre</a><a className="nav-cta" href={discord} target="_blank" rel="noreferrer">Entrar no Discord <ArrowUpRight size={16}/></a></nav>
    </div></header>
    <main>
      <section id="inicio" className="hero"><div className="hero-grid wrap"><div className="hero-copy"><div className="eyebrow"><span className="live-dot"/> LOJA DIGITAL • COMUNIDADE GAMER</div><h1>SUA LOJA DIGITAL<br/>DE <em>CONFIANÇA.</em></h1><p>Games, PCs virtuais e produtos digitais para a sua comunidade. Encontre sua próxima novidade na SAN Store BR.</p><div className="hero-actions"><a className="btn primary" href="#categorias">Explorar categorias <ArrowRight size={17}/></a><a className="btn secondary" href={discord} target="_blank" rel="noreferrer">Fale com a loja <ArrowUpRight size={17}/></a></div><div className="hero-note"><span className="note-line"/> Atendimento pelo Discord</div></div><div className="hero-art"><div className="art-glow"/><img className="mascot" src="/identidade/bannerpatinhascomamigos.jfif" alt="Arte da SAN STORE BR com Patinhas e seus amigos"/><div className="art-caption"><span>SAN STORE BR</span><span>PRODUTOS DIGITAIS</span></div><div className="art-mark">SAN<br/><b>STORE</b></div></div></div><a className="scroll-cue" href="#categorias" aria-label="Explorar categorias"><ArrowDown size={16}/><span>ROLE PARA EXPLORAR</span></a><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/></section>
      <section id="destaques" className="section featured"><div className="wrap"><div className="section-head reveal"><div><div className="eyebrow"><span className="eyebrow-mark">01</span> SELEÇÃO SAN STORE</div><h2>MAIS <em>VENDIDOS</em></h2></div><div className="carousel-controls"><span>Deslize para explorar</span><button aria-label="Anterior" onClick={() => moveBestsellers(-1)}><ChevronLeft size={18}/></button><button aria-label="Próximo" onClick={() => moveBestsellers(1)}><ChevronRight size={18}/></button></div></div><div className="featured-grid bestseller-track" ref={bestsellerTrack} aria-label="Produtos mais vendidos">{featured.map((product, i) => <article className={`featured-card featured-${i % 2 === 0 ? 'gta' : 'cloud'} reveal visible`} key={product.id}><img src={productImage(product)} alt={`Imagem de ${product.name}`}/><div className="featured-shade"/><div className="featured-content"><span className="featured-kicker">MAIS VENDIDO</span><h3>{product.name}</h3><p>{product.desc}</p></div></article>)}</div><div className="featured-cta"><a href="#categorias" className="btn primary">Explore nossas categorias <ArrowRight size={16}/></a></div></div></section>
      <section id="catalogo" className="section catalog"><div className="wrap">
        <div className="section-head reveal"><div><div className="eyebrow"><span className="eyebrow-mark">02</span> SAN STORE BR</div><h2>ESCOLHA UMA <em>CATEGORIA.</em></h2></div><p>Selecione uma categoria. Os produtos aparecem aqui para voc&ecirc; consultar pelo WhatsApp.</p></div>
        <nav id="categorias" className="category-cards category-menu" aria-label="Escolha uma categoria">{categoriesWithProducts.map((category) => <button className={`category-card ${activeCategory === category.id ? 'selected' : ''}`} key={category.id} aria-pressed={activeCategory === category.id} onClick={() => showCategory(category.id)}><span className="category-art"><img src={category.items[0] ? productImage(category.items[0]) : '/identidade/bannersemtexto.jfif'} alt=""/><span className="category-art-shade"/><span className="category-icon">{category.icon}</span><span className="category-count">{category.items.length} PRODUTOS</span></span><span className="category-card-title">{category.name}<ChevronRight size={17}/></span></button>)}</nav>
        <div id="resultado-categoria" className="catalog-results">{activeCategory === 'all' ? <div className="empty-category"><h3>Escolha uma categoria</h3><p>Toque em uma categoria acima para ver os produtos dispon&iacute;veis.</p></div> : <><div className="catalog-toolbar"><span>{categories.find((category) => category.id === activeCategory)?.name}</span><button className="back-to-shelves" onClick={() => { setActiveCategory('all'); window.setTimeout(() => document.querySelector('#categorias')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40); }}>Voltar &agrave;s categorias</button></div>{selectedProducts.length ? <div className="product-grid">{selectedProducts.map(productCard)}</div> : <div className="empty-category"><h3>Produtos desta categoria em breve</h3><p>Confira as novidades no Discord da SAN Store BR.</p></div>}</>}</div>
      </div></section>
      <section className="community"><div className="community-inner wrap reveal"><div className="community-stamp"><Sparkles size={25}/><span>SS<br/>BR</span></div><div className="community-copy"><div className="eyebrow"><span className="live-dot"/> NOS ENCONTRAMOS NO DISCORD</div><h2>Faça parte da comunidade<br/><em>SAN STORE BR.</em></h2><p>Conheça nossos produtos e fale diretamente com a equipe.</p></div><a className="btn light" href={discord} target="_blank" rel="noreferrer">Entrar na comunidade <ArrowUpRight size={17}/></a><div className="community-lines"/></div></section>
      <section id="sobre" className="section about"><div className="wrap about-grid"><div className="about-visual reveal"><div className="about-frame"><video src="/identidade/logo_animada.mp4" autoPlay muted loop playsInline aria-label="Logo animada da SAN STORE BR"/></div><div className="since-card"><span>DESDE</span><b>16.10.26</b></div></div><div className="about-copy reveal"><div className="eyebrow"><span className="eyebrow-mark">01</span> SOBRE NÓS</div><h2>Digital, gamer<br/>e <em>feito pra comunidade.</em></h2><p>A SAN STORE BR reúne diferentes produtos digitais e soluções em um só lugar, com atendimento próximo e uma comunidade para encontrar novas opções.</p><p>Uma loja de produtos digitais presente na comunidade gamer e tecnológica.</p><a className="text-link" href={discord} target="_blank" rel="noreferrer">Conheça nossa comunidade <ArrowRight size={16}/></a></div></div></section>
      <section className="section benefits"><div className="wrap"><div className="section-head reveal"><div><div className="eyebrow"><span className="eyebrow-mark">02</span> POR QUE SAN STORE</div><h2>UMA EXPERIÊNCIA<br/><em>SIMPLES E DIRETA.</em></h2></div><p>Nosso foco é facilitar seu contato com a loja e deixar as opções ao seu alcance.</p></div><div className="benefit-grid">{benefits.map(({ Icon, title, text }, i) => <article className="benefit-card reveal" style={{ '--delay': `${i * 70}ms` }} key={title}><span className="benefit-icon"><Icon size={21}/></span><span className="benefit-index">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section id="suporte" className="section support"><div className="wrap support-row reveal"><div><div className="eyebrow"><span className="eyebrow-mark">03</span> SUPORTE</div><h2>Fale com a <em>equipe.</em></h2><p>Escolha Discord ou WhatsApp para conversar com nossa equipe.</p></div><div className="support-actions"><a className="btn secondary" href={discord} target="_blank" rel="noreferrer">Acessar Discord <ArrowUpRight size={16}/></a><a className="btn primary whatsapp-button" href={supportWhatsApp} target="_blank" rel="noreferrer">Falar com suporte humano <MessageCircle size={17}/></a></div><div className="support-hours"><Clock3 size={17}/><span>ATENDIMENTO<br/><b>SUPORTE HUMANO</b></span></div></div></section>
    </main>
    <footer className="footer"><div className="wrap"><div className="footer-main"><a href="#inicio" className="brand footer-brand"><img src="/identidade/logo.jpeg" alt=""/><span>SAN STORE <b>BR</b></span></a><p>Produtos digitais, tecnologia e comunidade gamer. Atendimento via Discord e WhatsApp.</p><div className="footer-social"><a href={discord} target="_blank" rel="noreferrer">Discord <ArrowUpRight size={15}/></a><a href={tiktok} target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={15}/></a><a href={supportWhatsApp} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={15}/></a></div></div><div className="footer-bottom"><span>© 2026 SAN STORE BR &amp; D7 STUDIO. Todos os direitos reservados.</span><span>Fundação em 16/10/2026</span><div><a href="#inicio">Início</a><a href="#categorias">Categorias</a><a href="#catalogo">Produtos</a><a href="#suporte">Suporte</a></div></div></div></footer>
    <a className="whatsapp-float" href={supportWhatsApp} target="_blank" rel="noreferrer" aria-label="Falar com suporte humano no WhatsApp"><MessageCircle size={20}/><span>Suporte humano</span></a>
    <a className="discord-float" href={discord} target="_blank" rel="noreferrer" aria-label="Acessar Discord da SAN STORE BR"><MessageCircle size={20}/><span>Fale com a loja</span></a>
    {purchaseProduct && <div className="purchase-backdrop" onClick={() => setPurchaseProduct(null)}><section className="purchase-dialog" role="dialog" aria-modal="true" aria-labelledby="purchase-title" onClick={(event) => event.stopPropagation()}>
      <div className="purchase-dialog-header"><div><span className="eyebrow"><span className="eyebrow-mark">SAN STORE BR</span> PAGAMENTO VIA PIX</span><h2 id="purchase-title">Finalize sua <em>compra.</em></h2></div><button className="purchase-close" type="button" aria-label="Fechar janela de compra" onClick={() => setPurchaseProduct(null)}><X size={20}/></button></div>
      <div className="purchase-product"><img src={productImage(purchaseProduct)} alt=""/><div><span>PRODUTO</span><strong>{purchaseProduct.name}</strong></div><div className="purchase-price"><span>VALOR</span><strong>{Number.isFinite(purchaseProduct.price) ? money(purchaseProduct.price) : 'Selecione uma opção'}</strong></div></div>
      {purchaseProduct.variants && <div className="variant-groups">{purchaseProduct.variants.map((group) => <fieldset className="variant-group" key={group.group}><legend>{group.group}</legend><div className="variant-options">{group.options.map((option) => { const selected = purchaseProduct.selectedVariant?.name === option.name; return <button type="button" key={option.name} className={`variant-option ${selected ? 'selected' : ''}`} aria-pressed={selected} onClick={() => selectVariant(option)}><span>{option.name}</span><strong>{money(option.price)}</strong></button>; })}</div></fieldset>)}</div>}
      <div className="pix-key-box"><div><span>CHAVE PIX</span><strong>{PIX_KEY}</strong></div><button type="button" onClick={copyPixKey}>{pixCopied ? 'Chave copiada' : 'Copiar chave'}</button></div>
      <p className="receipt-notice" role="note"><MessageCircle size={18}/> Ap&oacute;s o pagamento, anexe o comprovante na conversa do WhatsApp antes de enviar a mensagem.</p>
      <a className="purchase-action payment-confirmation" aria-disabled={!Number.isFinite(purchaseProduct.price)} href={Number.isFinite(purchaseProduct.price) ? paymentWhatsApp(purchaseProduct) : undefined} onClick={(event) => { if (!Number.isFinite(purchaseProduct.price)) event.preventDefault(); }} target="_blank" rel="noreferrer">J&aacute; paguei {productLabel(purchaseProduct)}{Number.isFinite(purchaseProduct.price) ? ` — ${money(purchaseProduct.price)}; enviar comprovante` : ' — selecione uma opção'} <ArrowUpRight size={17}/></a>
      <a className="purchase-action seller-question" aria-disabled={!Number.isFinite(purchaseProduct.price)} href={Number.isFinite(purchaseProduct.price) ? sellerWhatsApp(purchaseProduct) : undefined} onClick={(event) => { if (!Number.isFinite(purchaseProduct.price)) event.preventDefault(); }} target="_blank" rel="noreferrer">Tenho d&uacute;vidas e quero comprar {productLabel(purchaseProduct)}{Number.isFinite(purchaseProduct.price) ? ` por ${money(purchaseProduct.price)} direto com o vendedor` : ' — selecione uma opção'} <ArrowUpRight size={17}/></a>
    </section></div>}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
