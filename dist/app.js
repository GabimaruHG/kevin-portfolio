(function () {
  "use strict";
  const root = document.getElementById("site-root");
  const demo = document.body.dataset.demo || "";
  const profileUrl = "https://www.linkedin.com/in/kevin-eduardo-silva-694705447/";
  const basePath = location.pathname.startsWith("/kevin-portfolio/") ? "/kevin-portfolio" : "";
  let locale = localStorage.getItem("portfolio-locale") === "en" ? "en" : "pt";
  const isEn = () => locale === "en";
  const text = (pt, en) => (isEn() ? en : pt);
  const projects = [
    { id: "motionscope", icon: "◉", kind: text("Física · visão computacional", "Physics · computer vision"), name: "MotionScope", description: text("Rastreie um marcador em quadros sintéticos e explore deslocamento, velocidade e aceleração.", "Track a marker across synthetic frames and explore displacement, speed, and acceleration."), tags: ["Canvas", "JavaScript", text("Física", "Physics")] },
    { id: "queuedesk", icon: "⌘", kind: text("Suporte de TI", "IT support"), name: "QueueDesk", description: text("Um fluxo de chamados fictícios com busca, filtros e atualização de status.", "A fictional ticket workflow with search, filters, and status updates."), tags: ["JavaScript", text("Suporte", "Support"), text("Fluxos", "Workflows")] },
    { id: "accessicheck", icon: "◐", kind: text("Acessibilidade web", "Web accessibility"), name: "AccessiCheck", description: text("Teste o contraste de cores e veja a proporção calculada em tempo real.", "Test color contrast and see the calculated ratio in real time."), tags: ["WCAG", text("Acessibilidade", "Accessibility"), "JavaScript"] },
    { id: "pixelsprint", icon: "▣", kind: text("Jogo de navegador", "Browser game"), name: "Pixel Sprint", description: text("Colete pontos, desvie de obstáculos e controle o jogo pelo teclado.", "Collect points, avoid obstacles, and control the game with your keyboard."), tags: ["Canvas", "Game loop", "Keyboard"] },
    { id: "shopframe", icon: "▤", kind: text("E-commerce fictício", "Fictional e-commerce"), name: "ShopFrame", description: text("Um catálogo conceitual com filtros e carrinho local — sem checkout nem pagamentos.", "A concept catalog with filters and a local cart—no checkout or payments."), tags: ["UI", text("Filtros", "Filters"), text("Carrinho local", "Local cart")] },
    { id: "buildboard", icon: "⌁", kind: text("Painel de desenvolvimento", "Developer dashboard"), name: "BuildBoard", description: text("Acompanhe estados e registros simulados de builds e serviços.", "Explore simulated build and service states with sample logs."), tags: ["Dashboard", "Status", text("Dados fictícios", "Sample data")] }
  ];

  function localeButton() {
    return `<button class="locale-toggle" type="button" data-action="locale" aria-label="${text("Trocar idioma para inglês", "Switch language to Portuguese")}">${isEn() ? "EN" : "PT"}</button>`;
  }
  function brand() {
    return `<a class="brand" href="${basePath}/" aria-label="Kevin Eduardo Silva — ${text("início", "home")}"><span class="brand-mark" aria-hidden="true">K.</span><span>KEVIN EDUARDO SILVA</span></a>`;
  }
  function header() {
    return `<header class="topbar wrap">${brand()}<div class="top-actions">${localeButton()}<a class="back-link" href="${basePath}/">${text("Início", "Home")}</a></div></header>`;
  }
  function footer() {
    return `<footer class="footer"><div class="wrap footer-row"><span>© ${new Date().getFullYear()} Kevin Eduardo Silva · ${text("Demonstrações de portfólio", "Portfolio demonstrations")}</span><span>${text("Feito com assistência de IA; dados e marcas das demos são fictícios.", "Built with AI assistance; demo data and brands are fictional.")}</span></div></footer>`;
  }
  function credit() {
    return `<div class="demo-credit">${text("Demonstração de portfólio criada com assistência de IA. Dados e situações são fictícios; não representa trabalho para cliente, emprego anterior ou serviço comercial.", "Portfolio demo built with AI assistance. Data and scenarios are fictional; this is not client work, past employment, or a commercial service.")}</div>`;
  }
  function card(project) {
    return `<article class="project-card"><div class="card-top"><span class="card-icon" aria-hidden="true">${project.icon}</span><span class="card-kind">${project.kind}</span></div><h3>${project.name}</h3><p>${project.description}</p><div class="card-bottom"><div class="tag-list">${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div><a class="card-link" href="${basePath}/demos/${project.id}/">${text("Abrir demo", "Open demo")} <span aria-hidden="true">›</span></a></div></article>`;
  }
  function renderHome() {
    document.title = isEn() ? "Kevin Eduardo Silva — IT Portfolio" : "Kevin Eduardo Silva — Portfólio de TI";
    document.documentElement.lang = isEn() ? "en" : "pt-BR";
    root.innerHTML = `${header()}<main class="wrap"><section class="hero"><div class="eyebrow">${text("Portfólio de tecnologia · Campinas, Brasil", "Technology portfolio · Campinas, Brazil")}</div><h1>${text("Construindo ideias em", "Building ideas into")} <span class="accent">${text("experiências digitais.", "digital experiences.")}</span></h1><p class="hero-copy">${text("Sou estudante do Ensino Médio e estou buscando minha primeira oportunidade remota em TI. Aqui reúno seis demos interativas que mostram diferentes ideias de programação, desenvolvimento web, suporte e acessibilidade.", "I am a high school student looking for my first remote opportunity in IT. This portfolio brings together six interactive demos covering programming, web development, support, and accessibility.")}</p><div class="hero-actions"><a class="primary-button" href="#projetos">${text("Explorar projetos", "Explore projects")}</a><a class="secondary-button" href="${profileUrl}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a class="secondary-button" href="https://github.com/GabimaruHG/kevin-portfolio" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div><div class="hero-meta"><span class="chip">${text("Primeira oportunidade em TI", "First IT opportunity")}</span><span class="chip">${text("Remoto · contratação compatível com o Brasil", "Remote · open to Brazil-based hiring")}</span><span class="chip">PT / EN</span></div></section><section class="section" id="projetos"><div class="section-head"><div><div class="eyebrow">01 / ${text("Demonstrações", "Demonstrations")}</div><h2>${text("Seis projetos, seis desafios.", "Six projects, six challenges.")}</h2></div><p>${text("Cada demo é independente, usa conteúdo fictício e foi criada para demonstrar uma habilidade específica. Abra qualquer projeto para experimentar.", "Each demo is independent, uses fictional content, and was created to demonstrate a specific skill. Open any project to try it.")}</p></div><div class="project-grid">${projects.map(card).join("")}</div><div class="notice" style="margin-top:18px">${text("Transparência: estes são projetos demonstrativos criados com assistência de IA. Não são trabalhos para clientes nem produtos comerciais.", "Transparency: these are demonstration projects built with AI assistance. They are not client work or commercial products.")}</div></section><section class="section"><div class="section-head"><div><div class="eyebrow">02 / ${text("Sobre", "About")}</div><h2>${text("Aprender fazendo.", "Learning by building.")}</h2></div></div><div class="about-grid"><article class="info-card"><h3>${text("O que você encontra aqui", "What you will find here")}</h3><ul><li>${text("Interfaces responsivas com interações acessíveis.", "Responsive interfaces with accessible interactions.")}</li><li>${text("Lógica de programação explicada em projetos pequenos.", "Programming logic shown through focused projects.")}</li><li>${text("Dados e marcas de demonstração, sem informações pessoais.", "Demo data and brands, with no personal information.")}</li></ul></article><article class="info-card"><h3>${text("Próximo passo", "Next step")}</h3><p>${text("Estou aberto a conversar sobre estágio ou vaga de entrada remota em TI, especialmente em desenvolvimento e suporte.", "I am open to discussing remote IT internships and entry-level roles, especially in development and support.")}</p><a class="card-link" href="${profileUrl}" target="_blank" rel="noopener noreferrer">${text("Ver perfil no LinkedIn", "View LinkedIn profile")} <span aria-hidden="true">›</span></a></article></div></section></main>${footer()}`;
    bindCommon();
  }

  const demoMeta = {
    motionscope: { icon: "◉", title: "MotionScope", pt: "Experimente como pontos rastreados em uma cena sintética podem virar medidas de movimento.", en: "Explore how tracked points in a synthetic scene can become motion measurements.", notePt: "A cena e o marcador são gerados no navegador. O exemplo usa uma regra simples de cor e não é um sistema de visão computacional treinado.", noteEn: "The scene and marker are generated in your browser. This example uses a simple color rule; it is not a trained computer-vision system." },
    queuedesk: { icon: "⌘", title: "QueueDesk", pt: "Um painel fictício para organizar chamados, filtrar filas e acompanhar resolução.", en: "A fictional dashboard for organizing tickets, filtering queues, and tracking resolution." },
    accessicheck: { icon: "◐", title: "AccessiCheck", pt: "Compare duas cores e veja a razão de contraste calculada em tempo real.", en: "Compare two colors and see their contrast ratio calculated in real time." },
    pixelsprint: { icon: "▣", title: "Pixel Sprint", pt: "Um jogo curto de teclado com movimento, colisão e pontuação local.", en: "A short keyboard game with movement, collision, and a local score." },
    shopframe: { icon: "▤", title: "ShopFrame", pt: "Um catálogo fictício para testar busca, filtros e estado de carrinho no navegador.", en: "A fictional catalog for testing search, filters, and browser-local cart state." },
    buildboard: { icon: "⌁", title: "BuildBoard", pt: "Um painel interativo de builds e serviços com estados e registros simulados.", en: "An interactive build and service dashboard with simulated states and logs." }
  };

  function demoHeader(meta) {
    document.documentElement.lang = isEn() ? "en" : "pt-BR";
    document.title = `${meta.title} — ${text("demo de portfólio", "portfolio demo")}`;
    return `${header()}<main class="wrap demo-page" data-demo="${demo}"><section class="demo-header"><a class="demo-back" href="${basePath}/">← ${text("Voltar ao portfólio", "Back to portfolio")}</a><div class="demo-kicker" style="margin-top:22px"><span aria-hidden="true">${meta.icon}</span><span>${text("Projeto demonstrativo", "Portfolio demonstration")}</span></div><h1>${meta.title}</h1><p>${isEn() ? meta.en : meta.pt}</p></section>`;
  }
  function renderDemo() {
    const meta = demoMeta[demo];
    if (!meta) { renderHome(); return; }
    let body = "";
    if (demo === "motionscope") body = motionMarkup(meta);
    if (demo === "queuedesk") body = queueMarkup(meta);
    if (demo === "accessicheck") body = accessMarkup(meta);
    if (demo === "pixelsprint") body = pixelMarkup(meta);
    if (demo === "shopframe") body = shopMarkup(meta);
    if (demo === "buildboard") body = buildMarkup(meta);
    root.innerHTML = `${demoHeader(meta)}<div class="demo-content">${body}</div>${credit()}</main>${footer()}`;
    bindCommon();
    bindDemo();
  }
  function motionMarkup(meta) {
    return `<section class="demo-panel"><div class="panel-label">${text("Cena sintética · rastreamento por cor", "Synthetic scene · color tracking")}</div><h2>${text("Rastreie o marcador", "Track the marker")}</h2><p>${text("O navegador gera quadros de uma cena simples e encontra o centro do marcador vermelho por limiar de cor.", "Your browser generates frames from a simple scene and finds the red marker centroid using a color threshold.")}</p><canvas class="scene-canvas" id="motion-canvas" width="720" height="300" aria-label="${text("Cena sintética com marcador e trajetória", "Synthetic scene with marker and trajectory")}"></canvas><div class="control-row"><div class="field"><label for="motion-fps">${text("Quadros por segundo", "Frames per second")}</label><input id="motion-fps" type="number" min="1" max="120" value="30"></div><div class="field"><label for="motion-scale">${text("Escala · cm por pixel", "Scale · cm per pixel")}</label><input id="motion-scale" type="number" min="0.1" max="20" step="0.1" value="0.5"></div><button class="action-button" data-action="motion-recompute">${text("Recalcular", "Recalculate")}</button></div><div class="stat-grid" id="motion-stats" aria-live="polite"></div><div class="demo-note">${isEn() ? meta.noteEn : meta.notePt}</div></section><aside class="demo-panel"><div class="panel-label">${text("Como funciona", "How it works")}</div><h2>${text("Do pixel à medida", "From pixels to measurements")}</h2><ol><li>${text("Uma sequência de quadros sintéticos é desenhada localmente.", "A sequence of synthetic frames is drawn locally.")}</li><li>${text("Uma regra de cor calcula o centro do marcador em cada quadro.", "A color rule calculates the marker center in each frame.")}</li><li>${text("A escala e o FPS convertem pixels em medidas ilustrativas.", "Scale and FPS turn pixels into illustrative measurements.")}</li></ol><p>${text("Nenhuma imagem é enviada ou salva.", "No image is uploaded or saved.")}</p></aside>`;
  }
  function queueMarkup() {
    return `<section class="demo-panel"><div class="panel-label">${text("Simulador · dados fictícios", "Simulator · fictional data")}</div><h2>${text("Fila de chamados", "Ticket queue")}</h2><div class="control-row"><div class="field"><label for="ticket-search">${text("Buscar chamado", "Search tickets")}</label><input class="search-input" id="ticket-search" type="search" placeholder="${text("ID, assunto ou área", "ID, title, or team")}"></div><div class="field"><label for="ticket-status">${text("Status", "Status")}</label><select id="ticket-status"><option value="all">${text("Todos", "All")}</option><option value="open">${text("Aberto", "Open")}</option><option value="closed">${text("Resolvido", "Resolved")}</option></select></div></div><div class="stat-grid"><div class="stat"><strong id="ticket-open-count">0</strong><span>${text("Abertos", "Open")}</span></div><div class="stat"><strong id="ticket-closed-count">0</strong><span>${text("Resolvidos", "Resolved")}</span></div><div class="stat"><strong>0</strong><span>${text("SLA real", "Real SLA")}</span></div></div><div class="ticket-list" id="ticket-list"></div></section><aside class="demo-panel"><div class="panel-label">${text("Fluxo demonstrativo", "Demo workflow")}</div><h2>${text("Organizar para resolver", "Organize to resolve")}</h2><p>${text("Os chamados podem ser filtrados por texto ou status. Marque um chamado como resolvido para atualizar a fila.", "Filter tickets by text or status. Mark a ticket as resolved to update the queue.")}</p><div class="demo-note">${text("Tickets e horários são exemplos inventados; não há integração com sistemas de atendimento.", "Tickets and times are fictional examples; there is no connection to a support system.")}</div></aside>`;
  }
  function accessMarkup() {
    return `<section class="demo-panel"><div class="panel-label">${text("Ferramenta demonstrativa", "Demonstration tool")}</div><h2>${text("Teste duas cores", "Test two colors")}</h2><div class="control-row"><div class="field"><label for="contrast-fg">${text("Cor do texto", "Text color")}</label><input id="contrast-fg" type="color" value="#172237"></div><div class="field"><label for="contrast-bg">${text("Cor do fundo", "Background color")}</label><input id="contrast-bg" type="color" value="#f5f0e8"></div></div><div id="contrast-preview" class="contrast-preview"><span>${text("Texto de exemplo", "Sample text")}</span></div><div class="stat-grid"><div class="stat"><strong class="contrast-result" id="contrast-ratio">—</strong><span>${text("Razão de contraste", "Contrast ratio")}</span></div><div class="stat"><strong id="contrast-aa">—</strong><span>${text("Texto normal · 4,5:1", "Normal text · 4.5:1")}</span></div><div class="stat"><strong id="contrast-large">—</strong><span>${text("Texto grande · 3:1", "Large text · 3:1")}</span></div></div><p id="contrast-message" aria-live="polite"></p></section><aside class="demo-panel"><div class="panel-label">${text("Leitura responsável", "Responsible guidance")}</div><h2>${text("Uma verificação, não uma auditoria", "One check, not an audit")}</h2><p>${text("A ferramenta calcula contraste de cor pela fórmula usada nas recomendações WCAG. Ela não avalia navegação, estrutura, texto alternativo nem a conformidade completa de um site.", "This tool calculates color contrast using the formula in WCAG guidance. It does not review navigation, structure, alt text, or full website conformance.")}</p><div class="demo-note">${text("Use o resultado como uma checagem inicial e valide a experiência completa com outras avaliações.", "Use the result as an initial check and review the complete experience with additional evaluations.")}</div></aside>`;
  }
  function pixelMarkup() {
    return `<section class="demo-panel"><div class="panel-label">${text("Jogo de navegador · somente local", "Browser game · local only")}</div><h2>${text("Uma corrida de 30 segundos", "A 30-second sprint")}</h2><div class="game-wrap"><canvas class="game-canvas" id="game-canvas" width="640" height="360" tabindex="0" aria-label="${text("Jogo: mova o quadrado e colete os círculos", "Game: move the square and collect the dots")}"></canvas><div class="control-row"><div class="stat" style="flex:1"><strong id="game-score">0</strong><span>${text("Pontos", "Score")}</span></div><div class="stat" style="flex:1"><strong id="game-time">30</strong><span>${text("Segundos", "Seconds")}</span></div><button class="action-button" id="game-start">${text("Começar jogo", "Start game")}</button></div><p class="game-hint">${text("Use", "Use")} <span class="kbd">←</span> <span class="kbd">↑</span> <span class="kbd">↓</span> <span class="kbd">→</span> ${text("ou WASD. No celular, toque no campo para mover.", "or WASD. On mobile, tap the playfield to move.")}</p></div></section><aside class="demo-panel"><div class="panel-label">${text("Mecânicas", "Mechanics")}</div><h2>${text("Loop, colisão, pontuação", "Loop, collision, score")}</h2><p>${text("O jogo usa um canvas, controles de teclado, colisão por distância e um cronômetro local.", "The game uses a canvas, keyboard controls, distance-based collision, and a local timer.")}</p><div class="demo-note">${text("Não há ranking, conta ou envio de pontuação.", "There are no leaderboards, accounts, or score uploads.")}</div></aside>`;
  }
  function shopMarkup() {
    return `<section class="demo-panel shop-panel"><div class="panel-label">${text("Conceito fictício · sem pagamentos", "Fictional concept · no payments")}</div><h2>${text("Objetos para uma mesa criativa", "Tools for a creative desk")}</h2><div class="control-row"><div class="field"><label for="shop-search">${text("Buscar produto", "Search products")}</label><input id="shop-search" type="search" placeholder="${text("Nome do item", "Item name")}"></div><div class="field"><label for="shop-category">${text("Categoria", "Category")}</label><select id="shop-category"><option value="all">${text("Todas", "All")}</option><option value="desk">${text("Mesa", "Desk")}</option><option value="audio">${text("Áudio", "Audio")}</option></select></div></div><div class="card-top" style="margin:10px 0 16px"><span class="chip">${text("Catálogo de conceito", "Concept catalog")}</span><span class="chip">${text("Carrinho", "Cart")}: <strong id="cart-count">0</strong></span></div><div class="product-grid" id="product-grid"></div></section><aside class="demo-panel"><div class="panel-label">${text("Interação de interface", "Interface interaction")}</div><h2>${text("Sem checkout", "No checkout")}</h2><p>${text("Use busca, filtros e o carrinho para testar o estado da interface. Os produtos e preços são inventados.", "Use search, filters, and the cart to test interface state. Products and prices are fictional.")}</p><div class="demo-note">${text("O botão do carrinho não inicia compra nem coleta dados.", "The cart button does not start a purchase or collect data.")}</div></aside>`;
  }
  function buildMarkup() {
    return `<section class="demo-panel"><div class="panel-label">${text("Ambiente de demonstração", "Demo environment")}</div><h2>${text("Serviços e builds", "Services and builds")}</h2><div class="stat-grid"><div class="stat"><strong id="build-count">4</strong><span>${text("Serviços de exemplo", "Sample services")}</span></div><div class="stat"><strong id="build-success">2</strong><span>${text("Builds OK", "Passing builds")}</span></div><div class="stat"><strong>0</strong><span>${text("Integrações reais", "Real integrations")}</span></div></div><div class="build-list" id="build-list"></div><div class="demo-note">${text("Os estados, nomes e registros são gerados como exemplos. Nenhum sistema real é consultado.", "States, names, and logs are sample data. No real system is queried.")}</div></section><aside class="demo-panel"><div class="panel-label">${text("Observabilidade básica", "Basic observability")}</div><h2>${text("Inspecione um registro", "Inspect a log")}</h2><p id="build-detail-hint">${text("Selecione um item da lista para ver um registro fictício.", "Select an item to see a fictional log entry.")}</p><pre class="build-log" id="build-log">${text("Aguardando seleção…", "Waiting for selection…")}</pre></aside>`;
  }

  function bindCommon() {
    root.querySelectorAll('[data-action="locale"]').forEach((button) => button.addEventListener("click", () => {
      locale = isEn() ? "pt" : "en";
      localStorage.setItem("portfolio-locale", locale);
      window.location.reload();
    }));
  }

  const tickets = [
    { id: "HD-104", title: text("Acesso à pasta compartilhada", "Shared folder access"), area: text("Contas", "Accounts"), priority: text("Normal", "Normal"), status: "open" },
    { id: "HD-103", title: text("Wi-Fi instável na estação 04", "Unstable Wi-Fi at workstation 04"), area: text("Rede", "Network"), priority: text("Alta", "High"), status: "open" },
    { id: "HD-102", title: text("Atualização do navegador", "Browser update"), area: text("Software", "Software"), priority: text("Baixa", "Low"), status: "closed" },
    { id: "HD-101", title: text("Teclado não reconhecido", "Keyboard not recognized"), area: text("Hardware", "Hardware"), priority: text("Normal", "Normal"), status: "open" }
  ];
  function renderTickets() {
    const list = document.getElementById("ticket-list");
    if (!list) return;
    const filtered = window.PortfolioCore.filterTickets(tickets, document.getElementById("ticket-search").value, document.getElementById("ticket-status").value);
    const openCount = tickets.filter((ticket) => ticket.status === "open").length;
    document.getElementById("ticket-open-count").textContent = openCount;
    document.getElementById("ticket-closed-count").textContent = tickets.length - openCount;
    list.innerHTML = filtered.length ? filtered.map((ticket) => `<article class="ticket"><div><div class="ticket-title">${ticket.id} · ${ticket.title}</div><div class="ticket-meta">${ticket.area} · ${text("Prioridade", "Priority")}: ${ticket.priority}</div></div><div class="card-top"><span class="status-pill ${ticket.status}"><span class="status-dot"></span>${ticket.status === "open" ? text("Aberto", "Open") : text("Resolvido", "Resolved")}</span>${ticket.status === "open" ? `<button class="small-button" data-resolve="${ticket.id}">${text("Resolver", "Resolve")}</button>` : ""}</div></article>`).join("") : `<div class="empty-state">${text("Nenhum chamado nessa busca.", "No tickets match this search.")}</div>`;
    list.querySelectorAll("[data-resolve]").forEach((button) => button.addEventListener("click", () => {
      const ticket = tickets.find((row) => row.id === button.dataset.resolve);
      if (ticket) ticket.status = "closed";
      renderTickets();
    }));
  }

  function renderContrast() {
    const foreground = document.getElementById("contrast-fg");
    const background = document.getElementById("contrast-bg");
    if (!foreground || !background) return;
    const ratio = window.PortfolioCore.contrastRatio(foreground.value, background.value);
    const preview = document.getElementById("contrast-preview");
    preview.style.color = foreground.value;
    preview.style.backgroundColor = background.value;
    document.getElementById("contrast-ratio").textContent = `${ratio.toFixed(2)}:1`;
    document.getElementById("contrast-aa").textContent = ratio >= 4.5 ? text("Passa", "Pass") : text("Rever", "Review");
    document.getElementById("contrast-large").textContent = ratio >= 3 ? text("Passa", "Pass") : text("Rever", "Review");
    document.getElementById("contrast-message").textContent = ratio >= 4.5 ? text("A combinação atinge os limites de contraste para texto normal e grande.", "This combination meets the contrast thresholds for normal and large text.") : ratio >= 3 ? text("A combinação atinge o limite para texto grande; aumente o contraste para texto normal.", "This combination meets the large-text threshold; increase contrast for normal text.") : text("Aumente o contraste entre as cores.", "Increase the contrast between the colors.");
  }

  function initMotion() {
    const canvas = document.getElementById("motion-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let tracked = [];
    function scan() {
      const frames = 14;
      const positions = [];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#07101c"; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(143,175,210,.12)"; ctx.lineWidth = 1;
      for (let x = 30; x < canvas.width; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
      for (let y = 20; y < canvas.height; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }
      for (let i = 0; i < frames; i++) {
        const x = 60 + i * 42;
        const y = 203 - Math.sin(i / 2.2) * 90;
        const frame = document.createElement("canvas"); frame.width = 32; frame.height = 32;
        const fctx = frame.getContext("2d", { willReadFrequently: true });
        fctx.fillStyle = "#ff4040"; fctx.beginPath(); fctx.arc(16, 16, 9, 0, Math.PI * 2); fctx.fill();
        const pixels = fctx.getImageData(0, 0, 32, 32).data;
        let sumX = 0, sumY = 0, count = 0;
        for (let py = 0; py < 32; py++) for (let px = 0; px < 32; px++) {
          const offset = (py * 32 + px) * 4;
          if (pixels[offset] > 180 && pixels[offset + 1] < 100 && pixels[offset + 2] < 100) { sumX += px; sumY += py; count++; }
        }
        const point = { x: x + (sumX / count - 16), y: y + (sumY / count - 16) };
        positions.push(point);
      }
      tracked = positions;
      ctx.beginPath(); ctx.moveTo(positions[0].x, positions[0].y);
      positions.forEach((point) => ctx.lineTo(point.x, point.y));
      ctx.strokeStyle = "#6be4c5"; ctx.lineWidth = 3; ctx.stroke();
      positions.forEach((point, index) => { ctx.fillStyle = index === positions.length - 1 ? "#ffce78" : "#ff5454"; ctx.beginPath(); ctx.arc(point.x, point.y, 7, 0, Math.PI * 2); ctx.fill(); });
      updateStats();
    }
    function updateStats() {
      const fps = Number(document.getElementById("motion-fps").value);
      const scale = Number(document.getElementById("motion-scale").value);
      const target = document.getElementById("motion-stats");
      try {
        const result = window.PortfolioCore.kinematics(tracked, fps, scale);
        target.innerHTML = `<div class="stat"><strong>${result.displacement.toFixed(1)}</strong><span>${text("Deslocamento · cm", "Displacement · cm")}</span></div><div class="stat"><strong>${result.averageSpeed.toFixed(1)}</strong><span>${text("Velocidade média · cm/s", "Average speed · cm/s")}</span></div><div class="stat"><strong>${result.averageAcceleration.toFixed(1)}</strong><span>${text("Aceleração média · cm/s²", "Average acceleration · cm/s²")}</span></div>`;
      } catch { target.innerHTML = `<div class="empty-state">${text("Confira FPS e escala.", "Check FPS and scale.")}</div>`; }
    }
    scan();
    document.getElementById("motion-fps").addEventListener("input", updateStats);
    document.getElementById("motion-scale").addEventListener("input", updateStats);
    document.querySelector('[data-action="motion-recompute"]').addEventListener("click", scan);
  }

  function initGame() {
    const canvas = document.getElementById("game-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const player = { x: 70, y: 150, r: 13, speed: 4 };
    const target = { x: 470, y: 180, r: 11 };
    const keys = new Set();
    let score = 0, active = false, endAt = 0, frame = 0;
    function draw() {
      ctx.fillStyle = "#0a1713"; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(143,242,168,.09)";
      for (let x = 0; x < canvas.width; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
      for (let y = 0; y < canvas.height; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }
      ctx.fillStyle = "#ffce78"; ctx.beginPath(); ctx.arc(target.x, target.y, target.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#8ff2a8"; ctx.fillRect(player.x - player.r, player.y - player.r, player.r * 2, player.r * 2);
      ctx.fillStyle = "#b7c8bf"; ctx.font = "14px DM Mono, monospace"; ctx.fillText(text("COLETE O PONTO", "COLLECT THE DOT"), 18, 25);
    }
    function loop(now) {
      if (!active) return;
      const directions = [["ArrowUp", 0, -1], ["w", 0, -1], ["ArrowDown", 0, 1], ["s", 0, 1], ["ArrowLeft", -1, 0], ["a", -1, 0], ["ArrowRight", 1, 0], ["d", 1, 0]];
      directions.forEach(([key, dx, dy]) => { if (keys.has(key)) { player.x += dx * player.speed; player.y += dy * player.speed; } });
      player.x = Math.max(player.r, Math.min(canvas.width - player.r, player.x)); player.y = Math.max(player.r, Math.min(canvas.height - player.r, player.y));
      if (Math.hypot(player.x - target.x, player.y - target.y) < player.r + target.r) { score++; target.x = 35 + Math.random() * (canvas.width - 70); target.y = 55 + Math.random() * (canvas.height - 90); document.getElementById("game-score").textContent = score; }
      draw();
      const remaining = Math.max(0, Math.ceil((endAt - now) / 1000)); document.getElementById("game-time").textContent = remaining;
      if (remaining <= 0) { active = false; document.getElementById("game-start").textContent = text("Jogar novamente", "Play again"); draw(); return; }
      frame = requestAnimationFrame(loop);
    }
    document.addEventListener("keydown", (event) => { if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(event.key)) { keys.add(event.key); if (event.key.startsWith("Arrow")) event.preventDefault(); } });
    document.addEventListener("keyup", (event) => keys.delete(event.key));
    canvas.addEventListener("pointerdown", (event) => { if (!active) return; const rect = canvas.getBoundingClientRect(); player.x = (event.clientX - rect.left) * canvas.width / rect.width; player.y = (event.clientY - rect.top) * canvas.height / rect.height; });
    document.getElementById("game-start").addEventListener("click", () => { cancelAnimationFrame(frame); score = 0; player.x = 70; player.y = 150; target.x = 470; target.y = 180; active = true; endAt = performance.now() + 30000; document.getElementById("game-score").textContent = "0"; document.getElementById("game-start").textContent = text("Reiniciar", "Restart"); canvas.focus(); loop(performance.now()); });
    draw();
  }

  const products = [
    { id: "arc", name: text("Luminária Arc", "Arc desk lamp"), category: "desk", price: 89.9, icon: "◒", description: text("Luz suave para leitura.", "Soft reading light.") },
    { id: "wave", name: text("Fone Wave", "Wave headphones"), category: "audio", price: 129.9, icon: "◉", description: text("Conceito de áudio para foco.", "A focus-audio concept.") },
    { id: "grid", name: text("Caderno Grid", "Grid notebook"), category: "desk", price: 24.9, icon: "▦", description: text("Papel para organizar ideias.", "Paper for organizing ideas.") },
    { id: "loop", name: text("Caixa Loop", "Loop speaker"), category: "audio", price: 74.5, icon: "◍", description: text("Peça fictícia de demonstração.", "A fictional demo item.") }
  ];
  const cart = new Map();
  function renderProducts() {
    const grid = document.getElementById("product-grid"); if (!grid) return;
    const query = document.getElementById("shop-search").value.trim().toLocaleLowerCase();
    const category = document.getElementById("shop-category").value;
    const rows = products.filter((product) => (category === "all" || product.category === category) && product.name.toLocaleLowerCase().includes(query));
    grid.innerHTML = rows.length ? rows.map((product) => `<article class="product-card"><div class="product-art" aria-hidden="true">${product.icon}</div><h3>${product.name}</h3><p>${product.description}</p><div class="card-top"><span class="product-price">R$ ${product.price.toFixed(2).replace(".", ",")}</span><button class="small-button" data-add="${product.id}">${text("Adicionar", "Add")}</button></div></article>`).join("") : `<div class="empty-state">${text("Nenhum produto encontrado.", "No products found.")}</div>`;
    grid.querySelectorAll("[data-add]").forEach((button) => button.addEventListener("click", () => { const id = button.dataset.add; cart.set(id, (cart.get(id) || 0) + 1); document.getElementById("cart-count").textContent = Array.from(cart.values()).reduce((sum, value) => sum + value, 0); }));
  }

  const builds = [
    { id: "web-ui", name: "web-ui", status: "success", duration: "42 s", log: "[sample] dependencies installed\n[sample] static build completed\n[sample] deploy preview ready" },
    { id: "api-mock", name: "api-mock", status: "running", duration: "18 s", log: "[sample] lint passed\n[sample] mock test suite running\n[sample] no network request made" },
    { id: "design-tokens", name: "design-tokens", status: "success", duration: "11 s", log: "[sample] color tokens validated\n[sample] contrast report generated\n[sample] demo status: success" },
    { id: "legacy-demo", name: "legacy-demo", status: "failed", duration: "8 s", log: "[sample] lint warning: unused demo variable\n[sample] build halted for illustration\n[sample] no real pipeline exists" }
  ];
  function renderBuilds() {
    const list = document.getElementById("build-list"); if (!list) return;
    list.innerHTML = builds.map((build) => `<button class="build-row" data-build="${build.id}"><span class="build-info"><strong>${build.name}</strong><span class="ticket-meta">${text("Duração simulada", "Simulated duration")}: ${build.duration}</span></span><span class="status-pill ${build.status}"><span class="status-dot"></span>${build.status}</span></button>`).join("");
    list.querySelectorAll("[data-build]").forEach((button) => button.addEventListener("click", () => { const item = builds.find((build) => build.id === button.dataset.build); document.getElementById("build-log").textContent = item.log; document.getElementById("build-detail-hint").textContent = `${text("Registro demonstrativo de", "Sample log for")} ${item.name}.`; }));
  }

  function bindDemo() {
    if (demo === "motionscope") initMotion();
    if (demo === "queuedesk") { renderTickets(); document.getElementById("ticket-search").addEventListener("input", renderTickets); document.getElementById("ticket-status").addEventListener("change", renderTickets); }
    if (demo === "accessicheck") { renderContrast(); document.getElementById("contrast-fg").addEventListener("input", renderContrast); document.getElementById("contrast-bg").addEventListener("input", renderContrast); }
    if (demo === "pixelsprint") initGame();
    if (demo === "shopframe") { renderProducts(); document.getElementById("shop-search").addEventListener("input", renderProducts); document.getElementById("shop-category").addEventListener("change", renderProducts); }
    if (demo === "buildboard") renderBuilds();
  }
  function render() { if (demo) renderDemo(); else renderHome(); }
  render();
})();
