/* ============================================
   GARIMPO — App Principal
   Menos bagunça, mais desconto.
   ============================================ */

// ── Estado global ──────────────────────────
const STATE = {
  screen: 'landing',        // landing | onboard | app | success
  onboardStep: 1,           // 1–5
  user: {
    name: '',
    email: '',
    phone: '',
    state: 'Florida',
    plan: 'pro',
    interests: ['tools','clothes','watches'],
    notifs: ['push','whatsapp'],
  },
  activeTab: 'feed',        // feed | search | alerts | profile
  activeFilters: [],
  searchQuery: '',
  searchResults: [],
  searching: false,
};

// ── Dados de demo ──────────────────────────
const INTERESTS = [
  { id:'tools',    emoji:'🔧', label:'Ferramentas' },
  { id:'clothes',  emoji:'👕', label:'Roupas' },
  { id:'watches',  emoji:'⌚', label:'Relógios' },
  { id:'eletro',   emoji:'📱', label:'Eletrônicos' },
  { id:'fishing',  emoji:'🎣', label:'Pesca & Caça' },
  { id:'home',     emoji:'🏡', label:'Casa & Jardim' },
  { id:'food',     emoji:'🥩', label:'Alimentos' },
  { id:'shoes',    emoji:'👟', label:'Calçados' },
  { id:'beauty',   emoji:'💄', label:'Beleza' },
  { id:'auto',     emoji:'🚗', label:'Automotivo' },
  { id:'kids',     emoji:'🧸', label:'Crianças' },
  { id:'fitness',  emoji:'🏋️', label:'Academia' },
];

const STATES = ['Florida','New York','California','Texas','Massachusetts','New Jersey','Georgia','Arizona','Outro'];

const STORES = [
  { id:'amazon',  label:'Amazon',     emoji:'📦' },
  { id:'walmart', label:'Walmart',    emoji:'🛒' },
  { id:'macys',   label:"Macy's",     emoji:'🏬' },
  { id:'bass',    label:'Bass Pro',   emoji:'🎣' },
  { id:'target',  label:'Target',     emoji:'🎯' },
  { id:'home',    label:'Home Depot', emoji:'🔨' },
];

const DEMO_DEALS = [
  { id:1, store:'Amazon',   emoji:'📦', name:'Milwaukee M18 FUEL Drill + Impact Combo Kit', cat:'tools',   price:189, was:329,  hot:true,  badge:'Ferramenta' },
  { id:2, store:"Macy's",   emoji:'🏬', name:'Calvin Klein Slim Fit Dress Shirt (vários tamanhos)', cat:'clothes', price:24.99, was:59.99, hot:false, badge:'Liquidação' },
  { id:3, store:'Amazon',   emoji:'📦', name:'Casio G-Shock GA-2100 Black',        cat:'watches', price:79.99, was:99.99,  hot:false, badge:'Relógio' },
  { id:4, store:'Bass Pro', emoji:'🎣', name:'Shimano Spinning Rod & Reel Combo 7ft',  cat:'fishing', price:54.99, was:89.99, hot:false, badge:'Pesca' },
  { id:5, store:'Walmart',  emoji:'🛒', name:'Samsung 65" 4K QLED Smart TV 2024',  cat:'eletro',  price:497,   was:799,    hot:true,  badge:'Flash Deal' },
  { id:6, store:'Amazon',   emoji:'📦', name:'DeWalt 20V MAX Circular Saw Kit',    cat:'tools',   price:129,   was:199,    hot:false, badge:'Ferramenta' },
  { id:7, store:'Target',   emoji:'🎯', name:'Levi\'s 501 Original Jeans (size 32x32)', cat:'clothes', price:39.99, was:69.99, hot:false, badge:'Jeans' },
  { id:8, store:'Amazon',   emoji:'📦', name:'Seiko 5 Sports Automatic SNXS73',    cat:'watches', price:109,   was:159,    hot:false, badge:'Automático' },
];

const DEMO_ALERTS = [
  { id:1, emoji:'⌚', name:'Seiko Prospex SRPE05',        target:'Abaixo de $250', status:'watching' },
  { id:2, emoji:'👟', name:'Nike Air Force 1 sz 11',      target:'Abaixo de $80',  status:'triggered' },
  { id:3, emoji:'🔧', name:'DeWalt Router Kit DWP611PK',  target:'Abaixo de $150', status:'watching' },
];

// ── Helpers ────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const fmt = (n) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (now, was) => Math.round((1 - now / was) * 100);
const save = (now, was) => fmt(was - now);

function setScreen(id) {
  $$('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
  STATE.screen = id;
}

// ── RENDER: Landing ────────────────────────
function renderLanding() {
  return `
    <div class="landing">
      <div class="landing-hero">
        <div class="logo-lockup">
          <span class="logo-gem">💎</span>
          <span class="logo-name">Garimpo</span>
        </div>
        <h1 class="hero-title">Menos bagunça,<br>mais desconto</h1>
        <p class="hero-slogan">Promoções personalizadas para brasileiros nos EUA</p>
      </div>

      <div class="landing-body">
        <div class="feature-list">
          <div class="feature-item">
            <div class="feature-emoji">🎯</div>
            <div class="feature-text">
              <div class="feature-title">Só o que você quer ver</div>
              <div class="feature-desc">Chega de grupo de WhatsApp com coisa que você nunca compraria. Você escolhe as categorias e lojas.</div>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-emoji">🔔</div>
            <div class="feature-text">
              <div class="feature-title">Alerta quando o preço cair</div>
              <div class="feature-desc">Quer um produto mas tá caro? A gente te avisa no WhatsApp quando chegar no preço que você quer.</div>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-emoji">🛒</div>
            <div class="feature-text">
              <div class="feature-title">Amazon, Walmart, Macy's e mais</div>
              <div class="feature-desc">Comparamos 40+ lojas americanas de uma vez pra você não ter que ficar abrindo uma por uma.</div>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-emoji">💵</div>
            <div class="feature-text">
              <div class="feature-title">Economize muito mais do que $5/mês</div>
              <div class="feature-desc">Em uma compra você já paga a assinatura do mês todo. O resto é economia no bolso.</div>
            </div>
          </div>
        </div>

        <div class="store-logos">
          ${STORES.map(s => `<span class="store-chip">${s.emoji} ${s.label}</span>`).join('')}
        </div>

        <div class="landing-cta">
          <button class="btn btn-primary" onclick="startOnboard()">Começar grátis →</button>
          <button class="btn btn-secondary" onclick="goToApp()">Ver demonstração</button>
        </div>
      </div>

      <p class="affiliate-note">
        Links são de afiliado. Garimpo pode receber comissão sem nenhum custo adicional para você.
      </p>
    </div>
  `;
}

// ── RENDER: Onboarding ─────────────────────
function renderOnboard() {
  const step = STATE.onboardStep;
  const progress = (step / 5) * 100;

  const stepContent = {
    1: renderOnboard1,
    2: renderOnboard2,
    3: renderOnboard3,
    4: renderOnboard4,
    5: renderOnboard5,
  }[step]();

  return `
    <div class="onboard-header">
      <div class="progress-bar">
        <div class="progress-fill" style="width:${progress}%"></div>
      </div>
    </div>
    ${stepContent}
  `;
}

function renderOnboard1() {
  return `
    <div class="onboard-body" style="padding-top:4px">
      <p class="onboard-step-label">Passo 1 de 5</p>
      <h2 class="onboard-title">Crie sua conta</h2>
      <p class="onboard-sub">Rápido, sem complicação.</p>

      <div class="input-row">
        <div class="input-group">
          <label class="input-label">Nome</label>
          <input class="input-field" id="inp-fname" placeholder="João" value="${STATE.user.name.split(' ')[0] || ''}" oninput="STATE.user.name = this.value"/>
        </div>
        <div class="input-group">
          <label class="input-label">Sobrenome</label>
          <input class="input-field" id="inp-lname" placeholder="Silva"/>
        </div>
      </div>

      <div class="input-group">
        <label class="input-label">Email</label>
        <input class="input-field" id="inp-email" type="email" placeholder="joao@email.com" value="${STATE.user.email}" oninput="STATE.user.email = this.value"/>
      </div>

      <div class="input-group">
        <label class="input-label">Senha</label>
        <input class="input-field" id="inp-pwd" type="password" placeholder="Mínimo 8 caracteres"/>
      </div>

      <div class="divider-or">ou entre com</div>
      <button class="btn btn-secondary" style="font-size:14px" onclick="nextStep()">🇬 Continuar com Google</button>
    </div>
    <div class="onboard-footer">
      <button class="btn btn-primary" onclick="nextStep()">Criar conta →</button>
      <p class="small-note">Ao continuar você aceita nossos Termos de Uso e Política de Privacidade.</p>
    </div>
  `;
}

function renderOnboard2() {
  return `
    <div class="onboard-body" style="padding-top:4px">
      <p class="onboard-step-label">Passo 2 de 5</p>
      <h2 class="onboard-title">Onde você mora?</h2>
      <p class="onboard-sub">Usamos para mostrar lojas e promoções disponíveis na sua região.</p>

      <div class="state-grid">
        ${STATES.map(s => `
          <div class="state-btn ${STATE.user.state === s ? 'selected' : ''}" onclick="selState('${s}')">
            ${s}
          </div>
        `).join('')}
      </div>

      <div class="input-group">
        <label class="input-label">Cidade (opcional)</label>
        <input class="input-field" placeholder="Ex: Miami, Orlando, Newark..."/>
      </div>
    </div>
    <div class="onboard-footer">
      <button class="btn btn-primary" onclick="nextStep()">Continuar →</button>
      <button class="btn btn-secondary" onclick="prevStep()">Voltar</button>
    </div>
  `;
}

function renderOnboard3() {
  return `
    <div class="onboard-body" style="padding-top:4px">
      <p class="onboard-step-label">Passo 3 de 5</p>
      <h2 class="onboard-title">O que você gosta de comprar?</h2>
      <p class="onboard-sub">Escolha ao menos 2. Seu feed só mostrará o que é relevante pra você — nada de bagunça.</p>

      <div class="interest-grid" id="int-grid">
        ${INTERESTS.map(i => `
          <div class="int-card ${STATE.user.interests.includes(i.id) ? 'selected' : ''}" onclick="toggleInterest('${i.id}')">
            <span class="int-emoji">${i.emoji}</span>
            <span class="int-label">${i.label}</span>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="onboard-footer">
      <button class="btn btn-primary" id="btn-int-next" onclick="nextStep()" ${STATE.user.interests.length < 2 ? 'disabled' : ''}>
        Continuar →
      </button>
      <button class="btn btn-secondary" onclick="prevStep()">Voltar</button>
    </div>
  `;
}

function renderOnboard4() {
  return `
    <div class="onboard-body" style="padding-top:4px">
      <p class="onboard-step-label">Passo 4 de 5</p>
      <h2 class="onboard-title">Como quer receber alertas?</h2>
      <p class="onboard-sub">Você escolhe — cada canal serve pra uma coisa.</p>

      <div class="notif-options">
        <div class="notif-row ${STATE.user.notifs.includes('push') ? 'selected' : ''}" onclick="toggleNotif('push')">
          <div class="notif-left">
            <span class="notif-icon">🔔</span>
            <div>
              <div class="notif-name">Notificação no app</div>
              <div class="notif-desc">Push no celular • gratuito</div>
            </div>
          </div>
          <div class="check-circle ${STATE.user.notifs.includes('push') ? 'on' : ''}">✓</div>
        </div>

        <div class="notif-row ${STATE.user.notifs.includes('whatsapp') ? 'selected' : ''}" onclick="toggleNotif('whatsapp')">
          <div class="notif-left">
            <span class="notif-icon">💬</span>
            <div>
              <div class="notif-name">WhatsApp</div>
              <div class="notif-desc">Mensagem direta no celular • plano Pro</div>
            </div>
          </div>
          <div class="check-circle ${STATE.user.notifs.includes('whatsapp') ? 'on' : ''}">✓</div>
        </div>
      </div>

      <div class="input-group">
        <label class="input-label">WhatsApp (número com código do país)</label>
        <input class="input-field" id="inp-phone" type="tel" placeholder="+1 (305) 000-0000" value="${STATE.user.phone}" oninput="STATE.user.phone = this.value"/>
      </div>

      <div class="input-group">
        <label class="input-label">Frequência do feed</label>
        <select class="input-field" style="cursor:pointer">
          <option>Tempo real — assim que aparecer</option>
          <option>Resumo diário — 9h da manhã</option>
          <option>Resumo semanal — segunda-feira</option>
        </select>
      </div>
    </div>
    <div class="onboard-footer">
      <button class="btn btn-primary" onclick="nextStep()">Continuar →</button>
      <button class="btn btn-secondary" onclick="prevStep()">Voltar</button>
    </div>
  `;
}

function renderOnboard5() {
  return `
    <div class="onboard-body" style="padding-top:4px">
      <p class="onboard-step-label">Passo 5 de 5</p>
      <h2 class="onboard-title">Escolha seu plano</h2>
      <p class="onboard-sub">Economize em uma compra e o plano já se paga.</p>

      <div class="plan-grid">
        <div class="plan-card ${STATE.user.plan === 'free' ? 'selected free' : ''}" onclick="selPlan('free')">
          <div class="plan-tier">Free</div>
          <div class="plan-amount">$0</div>
          <div class="plan-period">para sempre</div>
          <div class="plan-feats">
            <div class="plan-feat">3 buscas por dia</div>
            <div class="plan-feat">5 promoções no feed</div>
            <div class="plan-feat">2 alertas de preço</div>
            <div class="plan-feat">Push no app</div>
            <div class="plan-feat" style="opacity:0.4;text-decoration:line-through">WhatsApp</div>
            <div class="plan-feat" style="opacity:0.4;text-decoration:line-through">40+ lojas</div>
          </div>
        </div>

        <div class="plan-card pro ${STATE.user.plan === 'pro' ? 'selected pro' : ''}" onclick="selPlan('pro')">
          <div class="plan-badge">Mais popular</div>
          <div class="plan-tier">Pro</div>
          <div class="plan-amount">$5</div>
          <div class="plan-period">por mês</div>
          <div class="plan-feats">
            <div class="plan-feat">Buscas ilimitadas</div>
            <div class="plan-feat">Feed completo</div>
            <div class="plan-feat">Alertas ilimitados</div>
            <div class="plan-feat">WhatsApp direto</div>
            <div class="plan-feat">40+ lojas</div>
            <div class="plan-feat">Histórico de preços</div>
          </div>
        </div>
      </div>

      <p class="small-note">Cancele quando quiser. Sem fidelidade.</p>
    </div>
    <div class="onboard-footer">
      <button class="btn btn-primary" onclick="finishOnboard()">
        ${STATE.user.plan === 'pro' ? 'Começar com Pro — $5/mês →' : 'Começar grátis →'}
      </button>
      <button class="btn btn-secondary" onclick="prevStep()">Voltar</button>
    </div>
  `;
}

// ── RENDER: Success ────────────────────────
function renderSuccess() {
  const firstName = STATE.user.name || 'seja bem-vindo';
  const selected = INTERESTS.filter(i => STATE.user.interests.includes(i.id));

  return `
    <div class="success-screen">
      <div class="success-icon">🎉</div>
      <h2 class="success-title">Tudo pronto, ${firstName}!</h2>
      <p class="success-sub">Seu Garimpo está configurado.<br>As promoções certas vão chegar pra você.</p>

      <div class="summary-box">
        <div class="summary-row">
          <span class="summary-label">Plano</span>
          <span class="summary-val">${STATE.user.plan === 'pro' ? 'Pro · $5/mês' : 'Gratuito'}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Estado</span>
          <span class="summary-val">${STATE.user.state}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Alertas via</span>
          <span class="summary-val">${STATE.user.notifs.map(n => n === 'push' ? 'App' : 'WhatsApp').join(' + ')}</span>
        </div>
        <div class="summary-row" style="border:none">
          <span class="summary-label">Interesses</span>
          <div class="tags-mini">
            ${selected.map(i => `<span class="tag-mini">${i.emoji} ${i.label}</span>`).join('')}
          </div>
        </div>
      </div>

      <button class="btn btn-primary" onclick="goToApp()">Ver meu feed de promoções →</button>
    </div>
  `;
}

// ── RENDER: App principal ──────────────────
function renderApp() {
  const tabs = {
    feed:    renderFeed,
    search:  renderSearch,
    alerts:  renderAlerts,
    profile: renderProfile,
  };

  return `
    <div class="app-layout">
      <div class="top-bar">
        <div class="top-logo">
          <span class="top-logo-icon">💎</span>
          <span class="top-logo-name">Garimpo</span>
        </div>
        <div class="top-actions">
          <span class="plan-pill" onclick="goUpgrade()">
            ${STATE.user.plan === 'pro' ? 'Pro ✓' : 'Upgrade →'}
          </span>
          <div class="avatar">${getInitials()}</div>
        </div>
      </div>

      <div class="content-area" id="tab-content">
        ${tabs[STATE.activeTab]()}
      </div>

      <div class="bottom-nav">
        ${[
          { id:'feed',    icon:'🏠', label:'Feed' },
          { id:'search',  icon:'🔍', label:'Buscar' },
          { id:'alerts',  icon:'🔔', label:'Alertas' },
          { id:'profile', icon:'👤', label:'Perfil' },
        ].map(t => `
          <div class="nav-item ${STATE.activeTab === t.id ? 'active' : ''}" onclick="switchTab('${t.id}')">
            <span class="nav-icon">${t.icon}</span>
            <span class="nav-label">${t.label}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ── RENDER: Feed ───────────────────────────
function renderFeed() {
  const filtered = DEMO_DEALS.filter(d =>
    STATE.activeFilters.length === 0 || STATE.activeFilters.includes(d.cat)
  );

  const filters = [
    { id:'tools',   label:'🔧 Ferramentas' },
    { id:'clothes', label:'👕 Roupas' },
    { id:'watches', label:'⌚ Relógios' },
    { id:'eletro',  label:'📱 Eletrônicos' },
    { id:'fishing', label:'🎣 Pesca' },
  ];

  return `
    <div class="filter-scroll">
      <div class="filter-chip ${STATE.activeFilters.length === 0 ? 'active' : ''}" onclick="clearFilters()">Tudo</div>
      ${filters.map(f => `
        <div class="filter-chip ${STATE.activeFilters.includes(f.id) ? 'active' : ''}" onclick="toggleFilter('${f.id}')">
          ${f.label}
        </div>
      `).join('')}
    </div>

    <div class="section-header">
      <span class="section-title">Promoções pra você</span>
      <span class="section-count">${filtered.length} ofertas</span>
    </div>

    <div class="deals-list">
      ${filtered.map(d => renderDealCard(d)).join('')}
    </div>

    <p class="affiliate-note">
      Links de afiliado — Garimpo pode receber comissão sem custo para você.
    </p>
  `;
}

function renderDealCard(d) {
  return `
    <div class="deal-card ${d.hot ? 'hot' : ''}">
      <div class="deal-store-icon">${d.emoji}</div>
      <div class="deal-body">
        <div class="deal-store">${d.store}</div>
        <div class="deal-name">${d.name}</div>
        <div class="deal-tags">
          ${d.hot ? '<span class="badge badge-hot">🔥 Hot</span>' : ''}
          <span class="badge badge-cat">${d.badge}</span>
        </div>
      </div>
      <div class="deal-price-block">
        <div class="deal-price-was">${fmt(d.was)}</div>
        <div class="deal-price-now">${fmt(d.price)}</div>
        <div class="deal-price-save">-${pct(d.price, d.was)}% · economiza ${save(d.price, d.was)}</div>
        <button class="btn-deal" onclick="openDeal(${d.id})">Ver oferta →</button>
      </div>
    </div>
  `;
}

// ── RENDER: Search ─────────────────────────
function renderSearch() {
  return `
    <div class="search-bar-wrap">
      <div class="search-bar">
        <input
          class="search-input"
          id="search-input"
          placeholder="Ex: Stanley thermos, Nike Air Force, DeWalt..."
          value="${STATE.searchQuery}"
          onkeydown="if(event.key==='Enter') doSearch()"
        />
        <button class="btn-search-go" onclick="doSearch()">Buscar</button>
      </div>
    </div>

    <div class="store-filters">
      ${STORES.map(s => `
        <div class="filter-chip active" onclick="this.classList.toggle('active')">${s.emoji} ${s.label}</div>
      `).join('')}
    </div>

    <div id="search-content">
      ${STATE.searching
        ? `<div class="search-loading">
            <div class="dots"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>
            <span>Comparando preços em 40+ lojas...</span>
           </div>`
        : STATE.searchResults.length > 0
          ? renderSearchResults()
          : `<div class="search-empty">
              <div class="search-empty-icon">🔍</div>
              <div>Digite um produto para comparar<br>os preços em tempo real</div>
            </div>`
      }
    </div>
  `;
}

function renderSearchResults() {
  return `
    <div class="section-header">
      <span class="section-title">Resultados para "${STATE.searchQuery}"</span>
      <span class="section-count">${STATE.searchResults.length} lojas</span>
    </div>
    <div class="deals-list">
      ${STATE.searchResults.map((r, i) => `
        <div class="deal-card" style="${i === 0 ? 'border-color:rgba(26,107,58,0.4)' : ''}">
          <div class="deal-store-icon">${r.emoji}</div>
          <div class="deal-body">
            <div class="deal-store">${r.store}</div>
            <div class="deal-name">${STATE.searchQuery}</div>
            <div class="deal-tags">
              ${i === 0 ? '<span class="badge" style="background:var(--green-light);color:var(--green-text)">✓ Menor preço</span>' : ''}
              ${r.was ? `<span class="badge badge-new">-${Math.round((1-r.price/r.was)*100)}% OFF</span>` : ''}
            </div>
          </div>
          <div class="deal-price-block">
            ${r.was ? `<div class="deal-price-was">${fmt(r.was)}</div>` : ''}
            <div class="deal-price-now">${fmt(r.price)}</div>
            ${r.was ? `<div class="deal-price-save">economiza ${fmt(r.was - r.price)}</div>` : ''}
            <button class="btn-deal" onclick="alert('Abrindo ${r.store}...')">Ver oferta →</button>
          </div>
        </div>
      `).join('')}
    </div>
    <p class="affiliate-note">Links de afiliado — Garimpo pode receber comissão sem custo para você.</p>
  `;
}

// ── RENDER: Alerts ─────────────────────────
function renderAlerts() {
  const triggered = DEMO_ALERTS.filter(a => a.status === 'triggered');

  return `
    ${triggered.length > 0 ? `
      <div class="alert-banner">
        <div>
          <div class="alert-banner-text">🎉 ${triggered.length} alerta${triggered.length > 1 ? 's' : ''} disparado${triggered.length > 1 ? 's' : ''} hoje!</div>
          <div class="alert-banner-sub">${triggered[0].name} atingiu seu preço alvo</div>
        </div>
        <div class="alert-count">${DEMO_ALERTS.length}</div>
      </div>
    ` : ''}

    <button class="new-alert-btn" onclick="toggleAddAlert()">
      <span>+</span> Criar novo alerta de preço
    </button>

    <div class="add-alert-form" id="add-alert-form">
      <div class="input-group">
        <label class="input-label">Produto</label>
        <input class="input-field" placeholder="Ex: Nike Air Force 1 sz 11"/>
      </div>
      <div class="input-group">
        <label class="input-label">Me avisa quando baixar de</label>
        <input class="input-field" type="number" placeholder="Ex: 80.00" step="0.01"/>
      </div>
      <div class="input-group">
        <label class="input-label">Loja (opcional)</label>
        <select class="input-field" style="cursor:pointer">
          <option value="">Qualquer loja</option>
          ${STORES.map(s => `<option>${s.label}</option>`).join('')}
        </select>
      </div>
      <button class="btn btn-primary" onclick="saveAlert()">Criar alerta →</button>
    </div>

    <div class="section-header">
      <span class="section-title">Alertas ativos</span>
    </div>

    <div class="alerts-list">
      ${DEMO_ALERTS.map(a => `
        <div class="alert-item ${a.status === 'triggered' ? 'triggered' : ''}">
          <span class="alert-emoji">${a.emoji}</span>
          <div class="alert-info">
            <div class="alert-name">${a.name}</div>
            <div class="alert-target">${a.target}</div>
          </div>
          <span class="alert-status ${a.status === 'triggered' ? 'status-triggered' : 'status-watching'}">
            ${a.status === 'triggered' ? '🎉 Disponível!' : 'Monitorando'}
          </span>
        </div>
      `).join('')}
    </div>

    ${STATE.user.plan === 'free' ? `
      <div class="upgrade-card" style="margin-top:16px">
        <div class="upgrade-title">Alertas ilimitados no Pro</div>
        <div class="upgrade-sub">No plano grátis você tem 2 alertas. Faça upgrade para monitorar quantos produtos quiser e receber no WhatsApp.</div>
        <button class="btn-upgrade" onclick="goUpgrade()">Assinar por $5/mês →</button>
      </div>
    ` : ''}
  `;
}

// ── RENDER: Profile ────────────────────────
function renderProfile() {
  const firstName = STATE.user.name || 'Usuário';
  const initials = getInitials();

  return `
    <div class="profile-header">
      <div class="profile-avatar">${initials}</div>
      <div class="profile-name">${firstName}</div>
      <div class="profile-plan">${STATE.user.plan === 'pro' ? 'Garimpo Pro · $5/mês' : 'Plano Gratuito'}</div>
    </div>

    ${STATE.user.plan === 'free' ? `
      <div class="upgrade-card">
        <div class="upgrade-title">Faça upgrade para o Pro</div>
        <div class="upgrade-sub">WhatsApp, alertas ilimitados e 40+ lojas por só $5/mês. Economize em uma compra e já se paga.</div>
        <button class="btn-upgrade" onclick="goUpgrade()">Assinar Pro →</button>
      </div>
    ` : ''}

    <div class="profile-section">
      <div class="profile-section-title">Minha conta</div>
      <div class="profile-menu">
        <div class="profile-row" onclick="switchTab('feed')">
          <span class="profile-row-icon">🎯</span>
          <span class="profile-row-label">Meus interesses</span>
          <span class="profile-row-arrow">›</span>
        </div>
        <div class="profile-row" onclick="switchTab('alerts')">
          <span class="profile-row-icon">🔔</span>
          <span class="profile-row-label">Meus alertas</span>
          <span class="profile-row-arrow">›</span>
        </div>
        <div class="profile-row" onclick="alert('Em breve!')">
          <span class="profile-row-icon">💬</span>
          <span class="profile-row-label">Configurar WhatsApp</span>
          <span class="profile-row-arrow">›</span>
        </div>
        <div class="profile-row" onclick="alert('Em breve!')">
          <span class="profile-row-icon">🏪</span>
          <span class="profile-row-label">Lojas favoritas</span>
          <span class="profile-row-arrow">›</span>
        </div>
      </div>
    </div>

    <div class="profile-section" style="margin-top:16px">
      <div class="profile-section-title">Suporte</div>
      <div class="profile-menu">
        <div class="profile-row" onclick="alert('suporte@garimpo.app')">
          <span class="profile-row-icon">✉️</span>
          <span class="profile-row-label">Falar com suporte</span>
          <span class="profile-row-arrow">›</span>
        </div>
        <div class="profile-row" onclick="alert('Em breve!')">
          <span class="profile-row-icon">📄</span>
          <span class="profile-row-label">Política de privacidade</span>
          <span class="profile-row-arrow">›</span>
        </div>
        <div class="profile-row" onclick="alert('Em breve!')">
          <span class="profile-row-icon">📋</span>
          <span class="profile-row-label">Termos de uso</span>
          <span class="profile-row-arrow">›</span>
        </div>
      </div>
    </div>

    <p class="affiliate-note" style="margin-top:24px">
      Garimpo v1.0 · Links são de afiliado. Pode receber comissão sem custo para você.
    </p>
  `;
}

// ── Ações ──────────────────────────────────
function startOnboard() {
  STATE.onboardStep = 1;
  render();
  setScreen('screen-onboard');
}

function goToApp() {
  render();
  setScreen('screen-app');
}

function nextStep() {
  if (STATE.onboardStep < 5) {
    STATE.onboardStep++;
    renderOnboardScreen();
  } else {
    finishOnboard();
  }
}

function prevStep() {
  if (STATE.onboardStep > 1) {
    STATE.onboardStep--;
    renderOnboardScreen();
  } else {
    setScreen('screen-landing');
  }
}

function renderOnboardScreen() {
  const el = document.getElementById('screen-onboard');
  if (el) el.innerHTML = renderOnboard();
}

function selState(s) {
  STATE.user.state = s;
  renderOnboardScreen();
}

function selPlan(p) {
  STATE.user.plan = p;
  renderOnboardScreen();
}

function toggleInterest(id) {
  const idx = STATE.user.interests.indexOf(id);
  if (idx >= 0) STATE.user.interests.splice(idx, 1);
  else STATE.user.interests.push(id);
  renderOnboardScreen();
}

function toggleNotif(id) {
  const idx = STATE.user.notifs.indexOf(id);
  if (idx >= 0) STATE.user.notifs.splice(idx, 1);
  else STATE.user.notifs.push(id);
  renderOnboardScreen();
}

function finishOnboard() {
  const fname = document.getElementById('inp-fname');
  const lname = document.getElementById('inp-lname');
  if (fname) STATE.user.name = fname.value + (lname && lname.value ? ' ' + lname.value : '');

  const el = document.getElementById('screen-success');
  if (el) el.innerHTML = renderSuccess();
  setScreen('screen-success');
}

function switchTab(tab) {
  STATE.activeTab = tab;
  const el = document.getElementById('tab-content');
  const tabs = { feed: renderFeed, search: renderSearch, alerts: renderAlerts, profile: renderProfile };
  if (el && tabs[tab]) el.innerHTML = tabs[tab]();

  $$('.nav-item').forEach(n => n.classList.remove('active'));
  const navItems = $$('.nav-item');
  const tabOrder = ['feed','search','alerts','profile'];
  const idx = tabOrder.indexOf(tab);
  if (navItems[idx]) navItems[idx].classList.add('active');
}

function toggleFilter(id) {
  const idx = STATE.activeFilters.indexOf(id);
  if (idx >= 0) STATE.activeFilters.splice(idx, 1);
  else STATE.activeFilters.push(id);
  const el = document.getElementById('tab-content');
  if (el) el.innerHTML = renderFeed();
}

function clearFilters() {
  STATE.activeFilters = [];
  const el = document.getElementById('tab-content');
  if (el) el.innerHTML = renderFeed();
}

function doSearch() {
  const input = document.getElementById('search-input');
  const q = input ? input.value.trim() : STATE.searchQuery;
  if (!q) return;

  STATE.searchQuery = q;
  STATE.searching = true;
  STATE.searchResults = [];

  const el = document.getElementById('tab-content');
  if (el) el.innerHTML = renderSearch();

  setTimeout(() => {
    const base = 40 + Math.floor(Math.random() * 150);
    STATE.searchResults = STORES.map(s => ({
      ...s,
      price: base + Math.floor(Math.random() * base * 0.3),
      was: Math.random() > 0.4 ? base + Math.floor(Math.random() * base * 0.4) + 20 : null,
    })).sort((a, b) => a.price - b.price);
    STATE.searching = false;
    if (el) el.innerHTML = renderSearch();
  }, 1300);
}

function toggleAddAlert() {
  const form = document.getElementById('add-alert-form');
  if (form) form.classList.toggle('open');
}

function saveAlert() {
  alert('Alerta criado! Você será avisado assim que o preço baixar.');
  const form = document.getElementById('add-alert-form');
  if (form) form.classList.remove('open');
}

function openDeal(id) {
  const deal = DEMO_DEALS.find(d => d.id === id);
  if (deal) alert(`Abrindo ${deal.store} — ${deal.name}\n${fmt(deal.price)}\n\nEm produção, este botão abre o link de afiliado da loja.`);
}

function goUpgrade() {
  STATE.user.plan = 'free';
  STATE.onboardStep = 5;
  renderOnboardScreen();
  setScreen('screen-onboard');
}

function getInitials() {
  const n = STATE.user.name || 'G';
  const parts = n.trim().split(' ');
  return parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : n[0].toUpperCase();
}

// ── Bootstrap ──────────────────────────────
function render() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="screen active" id="screen-landing">${renderLanding()}</div>
    <div class="screen" id="screen-onboard">${renderOnboard()}</div>
    <div class="screen" id="screen-success">${renderSuccess()}</div>
    <div class="screen" id="screen-app">${renderApp()}</div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  render();
  setScreen('screen-landing');

  // Registrar service worker (PWA)
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
});
