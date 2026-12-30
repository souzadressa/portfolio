// Portfólio de Andressa Souza
// Menu mobile, botão de copiar e-mail e formulário de contato.

const menuBotao = document.getElementById("menu-botao");
const menu = document.getElementById("menu");

// Abre e fecha o menu no celular
menuBotao.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  menuBotao.setAttribute("aria-expanded", aberto);
  menuBotao.textContent = aberto ? "✕" : "☰";
});

// Fecha o menu ao clicar em um link
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    menuBotao.setAttribute("aria-expanded", "false");
    menuBotao.textContent = "☰";
  });
});

// Copia o e-mail de contato
const botaoCopiarEmail = document.getElementById("copiar-email");
const contatoMensagem = document.getElementById("contato-mensagem");

botaoCopiarEmail.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("souzaandressa07@gmail.com");
    contatoMensagem.textContent = "E-mail copiado!";
  } catch (erro) {
    contatoMensagem.textContent = "Não foi possível copiar. O e-mail é souzaandressa07@gmail.com";
  }
});

// Formulário de contato: abre o aplicativo de e-mail com a mensagem pronta
const formularioContato = document.getElementById("contato-formulario");

formularioContato.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = document.getElementById("contato-nome").value.trim();
  const email = document.getElementById("contato-email").value.trim();
  const mensagem = document.getElementById("contato-texto").value.trim();

  if (!nome || !email || !mensagem) {
    contatoMensagem.textContent = "Preencha nome, e-mail e mensagem para enviar.";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    contatoMensagem.textContent = "Confira o e-mail informado e tente de novo.";
    return;
  }

  const assunto = encodeURIComponent(`Contato pelo portfólio — ${nome}`);
  const corpo = encodeURIComponent(`Nome: ${nome}\nE-mail: ${email}\n\n${mensagem}`);
  contatoMensagem.textContent = "Abrindo o seu aplicativo de e-mail com a mensagem pronta.";
  window.location.href = `mailto:souzaandressa07@gmail.com?subject=${assunto}&body=${corpo}`;
});



// Mapa orbital de projetos: buraco negro central com projetos em órbita
const canvasOrbita = document.getElementById("orbita");
const tooltipOrbita = document.getElementById("orbita-tooltip");

if (canvasOrbita) {
  const ctx = canvasOrbita.getContext("2d");
  const projetosOrbita = [
    { nome: "GamerTeam Manager", slug: "gamerteam-manager", descricao: "Sistema de console para gerenciar jogadores de e-sports.", raio: 105, velocidade: 0.0016, angulo: 0.5 },
    { nome: "Formulário com Validação", slug: "formulario-validacao", descricao: "Formulário de cadastro com validação em JavaScript.", raio: 140, velocidade: 0.0013, angulo: 2.7 },
    { nome: "Calculadora", slug: "calculadora", descricao: "Calculadora funcional com CSS Grid e DOM.", raio: 175, velocidade: 0.0011, angulo: 4.5 },
    { nome: "Gerador de Senhas", slug: "gerador-de-senhas", descricao: "Senhas aleatórias configuráveis com botão copiar.", raio: 210, velocidade: 0.0009, angulo: 1.6 },
    { nome: "Lista de Tarefas", slug: "lista-de-tarefas-react", descricao: "Tarefas com filtros e persistência em localStorage.", raio: 245, velocidade: 0.0008, angulo: 5.7 },
    { nome: "Amigo Secreto", slug: "amigo-secreto", descricao: "Aplicação de sorteio de amigo secreto em JavaScript.", raio: 280, velocidade: 0.0007, angulo: 3.5 },
  ];

  // Nuvem de partículas: densa perto do centro, esparsa longe
  const particulas = Array.from({ length: 650 }, () => {
    const angulo = Math.random() * Math.PI * 2;
    const distancia = 58 + Math.pow(Math.random(), 1.8) * 300;
    return {
      angulo,
      distancia,
      r: Math.random() * 1.7 + 0.4,
      brilho: Math.random() * 0.75 + 0.25,
      dourada: Math.random() < 0.55,
      velocidade: 0.00035 + 40 / (distancia * distancia),
    };
  });

  let projetoSobMouse = null;

  function posicao(projeto) {
    const centro = canvasOrbita.width / 2;
    return {
      x: centro + Math.cos(projeto.angulo) * projeto.raio,
      y: centro + Math.sin(projeto.angulo) * projeto.raio,
    };
  }

  function desenhar() {
    const tamanho = canvasOrbita.width;
    const centro = tamanho / 2;
    ctx.clearRect(0, 0, tamanho, tamanho);

    // Órbitas circulares tracejadas
    projetosOrbita.forEach((projeto) => {
      const destacado = projeto === projetoSobMouse;
      ctx.beginPath();
      ctx.arc(centro, centro, projeto.raio, 0, Math.PI * 2);
      ctx.strokeStyle = destacado ? "rgba(240,232,242,0.85)" : "rgba(192,192,200,0.32)";
      ctx.lineWidth = destacado ? 1.6 : 1;
      ctx.setLineDash([3, 7]);
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Partículas girando lentamente
    particulas.forEach((p) => {
      p.angulo += p.velocidade;
      const x = centro + Math.cos(p.angulo) * p.distancia;
      const y = centro + Math.sin(p.angulo) * p.distancia;
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.dourada
        ? `rgba(240,214,160,${p.brilho})`
        : `rgba(205,177,212,${p.brilho})`;
      ctx.fill();
    });

    // Halo
    const halo = ctx.createRadialGradient(centro, centro, 40, centro, centro, 150);
    halo.addColorStop(0, "rgba(201,155,216,0.5)");
    halo.addColorStop(0.55, "rgba(67,40,90,0.22)");
    halo.addColorStop(1, "rgba(67,40,90,0)");
    ctx.beginPath();
    ctx.arc(centro, centro, 150, 0, Math.PI * 2);
    ctx.fillStyle = halo;
    ctx.fill();

    // Buraco negro: círculo preto com anel de fótons
    ctx.beginPath();
    ctx.arc(centro, centro, 52, 0, Math.PI * 2);
    ctx.fillStyle = "#000000";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,235,245,0.95)";
    ctx.lineWidth = 2;
    ctx.shadowColor = "rgba(201,155,216,0.95)";
    ctx.shadowBlur = 28;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 1;

    // Projetos como faróis magenta com halo dourado
    projetosOrbita.forEach((projeto) => {
      projeto.angulo += projeto.velocidade;
      const pos = posicao(projeto);

      const brilho = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 20);
      brilho.addColorStop(0, "rgba(240,214,160,0.75)");
      brilho.addColorStop(1, "rgba(240,214,160,0)");
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 20, 0, Math.PI * 2);
      ctx.fillStyle = brilho;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#e05ad8";
      ctx.shadowColor = "rgba(224,90,216,0.95)";
      ctx.shadowBlur = 14;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 9, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(240,232,242,0.65)";
      ctx.stroke();

      // Rótulo troca de lado conforme o hemisfério
      ctx.font = "12px 'JetBrains Mono', monospace";
      ctx.fillStyle = projeto === projetoSobMouse ? "#ffffff" : "rgba(220,220,235,0.72)";
      if (pos.x < centro) {
        ctx.textAlign = "left";
        ctx.fillText(projeto.nome, pos.x + 16, pos.y + 4);
      } else {
        ctx.textAlign = "right";
        ctx.fillText(projeto.nome, pos.x - 16, pos.y + 4);
      }
      ctx.textAlign = "left";
    });

    // Tooltip acompanha o projeto sob o mouse
    if (projetoSobMouse) {
      const pos = posicao(projetoSobMouse);
      const retangulo = canvasOrbita.getBoundingClientRect();
      tooltipOrbita.style.left = `${(pos.x / tamanho) * retangulo.width}px`;
      tooltipOrbita.style.top = `${(pos.y / tamanho) * retangulo.height}px`;
    }

    requestAnimationFrame(desenhar);
  }

  function projetoNaPosicao(evento) {
    const retangulo = canvasOrbita.getBoundingClientRect();
    const x = (evento.clientX - retangulo.left) * (canvasOrbita.width / retangulo.width);
    const y = (evento.clientY - retangulo.top) * (canvasOrbita.height / retangulo.height);
    return projetosOrbita.find((projeto) => {
      const pos = posicao(projeto);
      return Math.hypot(x - pos.x, y - pos.y) < 24;
    }) || null;
  }

  canvasOrbita.addEventListener("mousemove", (evento) => {
    projetoSobMouse = projetoNaPosicao(evento);
    canvasOrbita.style.cursor = projetoSobMouse ? "pointer" : "default";
    if (projetoSobMouse) {
      tooltipOrbita.innerHTML =
        `<span class="tooltip-caminho">~/projects/${projetoSobMouse.slug}</span>` +
        `<strong>${projetoSobMouse.nome}</strong>` +
        `<span>${projetoSobMouse.descricao}</span>` +
        `<span class="tooltip-clique">Clique para visualizar</span>`;
      tooltipOrbita.classList.add("visivel");
    } else {
      tooltipOrbita.classList.remove("visivel");
    }
  });

  canvasOrbita.addEventListener("mouseleave", () => {
    projetoSobMouse = null;
    tooltipOrbita.classList.remove("visivel");
  });

  canvasOrbita.addEventListener("click", (evento) => {
    const projeto = projetoNaPosicao(evento);
    if (projeto) {
      document.getElementById(`projeto-${projeto.slug}`)
        .scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  desenhar();
}

// Barra de progresso de leitura e botão voltar ao topo
const barraProgresso = document.getElementById("progresso");
const botaoTopo = document.getElementById("voltar-topo");
window.addEventListener("scroll", () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  barraProgresso.style.width = `${(window.scrollY / total) * 100}%`;
  botaoTopo.classList.toggle("visivel", window.scrollY > 600);
});
botaoTopo.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));


// Nebulosa animada: fundo ondulando como um mar, com estrelas
// cintilando e derivando lentamente pelo céu
const canvasNebulosa = document.getElementById("nebulosa");
if (canvasNebulosa) {
  const ctxNeb = canvasNebulosa.getContext("2d");
  const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let larguraNeb = 0;
  let alturaNeb = 0;
  const escalaNeb = 0.22;
  const bufferNeb = document.createElement("canvas");
  const ctxBuffer = bufferNeb.getContext("2d");

  const estrelasNeb = Array.from({ length: 900 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.9 + 0.3,
    brilho: Math.random() * 0.7 + 0.25,
    dourada: Math.random() < 0.3,
    fase: Math.random() * Math.PI * 2,
    velocidade: 0.004 + Math.random() * 0.01,
  }));

  // Faixa de Via Láctea: estrelas concentradas numa diagonal
  const viaLactea = Array.from({ length: 700 }, () => {
    const t = Math.random();
    const desvio = (Math.random() + Math.random() + Math.random() - 1.5) * 0.16;
    return {
      x: t,
      y: 0.85 - t * 0.7 + desvio,
      r: Math.random() * 1.3 + 0.3,
      brilho: Math.random() * 0.65 + 0.2,
      dourada: Math.random() < 0.45,
      fase: Math.random() * Math.PI * 2,
      velocidade: 0.004 + Math.random() * 0.01,
    };
  });

  // Deriva das estrelas: as maiores e mais brilhantes parecem mais
  // perto e passam um pouco mais rápido; as menores, bem devagar.
  // A velocidade é em fração da tela por milissegundo.
  [...estrelasNeb, ...viaLactea].forEach((estrela) => {
    const profundidade = Math.min(1, estrela.r / 2.2) * 0.7 + estrela.brilho * 0.3;
    estrela.deriva = 0.0000035 + profundidade * 0.000016;
  });

  // Estrela cadente ocasional e discreta
  let cadente = null;
  let proximaCadente = performance.now() + 5000 + Math.random() * 7000;

  function redimensionarNebulosa() {
    larguraNeb = canvasNebulosa.width = window.innerWidth;
    alturaNeb = canvasNebulosa.height = window.innerHeight;
    bufferNeb.width = Math.max(2, Math.floor(larguraNeb * escalaNeb));
    bufferNeb.height = Math.max(2, Math.floor(alturaNeb * escalaNeb));
    if (movimentoReduzido) desenharNebulosa(0);
  }
  window.addEventListener("resize", redimensionarNebulosa);

  let tempoNeb = 0;
  let quadroAnterior = performance.now();
  function desenharNebulosa(agora) {
    const delta = movimentoReduzido ? 0 : Math.min(50, agora - quadroAnterior);
    quadroAnterior = agora;
    tempoNeb += 0.006;
    const bw = bufferNeb.width;
    const bh = bufferNeb.height;
    const imagem = ctxBuffer.createImageData(bw, bh);
    const dados = imagem.data;

    for (let y = 0; y < bh; y++) {
      for (let x = 0; x < bw; x++) {
        const cx = x / bw - 0.5;
        const cy = y / bh - 0.5;
        const distanciaCentro = Math.hypot(cx, cy);
        const giro = tempoNeb * 0.35 + distanciaCentro * 2.6;
        const cosGiro = Math.cos(giro);
        const senGiro = Math.sin(giro);
        const nx = cx * cosGiro - cy * senGiro + 0.5;
        const ny = cx * senGiro + cy * cosGiro + 0.5;

        // Ondas sobrepostas, como um mar se movendo
        const onda1 = Math.sin(nx * 4.2 + tempoNeb * 1.1 + Math.sin(ny * 3.1 - tempoNeb * 0.7) * 1.4);
        const onda2 = Math.sin(ny * 5.3 - tempoNeb * 0.9 + Math.sin(nx * 2.7 + tempoNeb * 0.5) * 1.6);
        const onda3 = Math.sin((nx + ny) * 3.4 + tempoNeb * 0.6 + Math.sin(nx * 6.0 - tempoNeb) * 0.8);
        const onda4 = Math.sin(Math.hypot(nx - 0.78, ny - 0.38) * 9.0 - tempoNeb * 1.4);

        let valor = (onda1 + onda2 + onda3 + onda4 * 0.6) / 3.6;
        valor = valor * 0.5 + 0.5;
        const intensidade = Math.pow(valor, 3.1);

        const i = (y * bw + x) * 4;
        dados[i] = 2 + intensidade * 16;
        dados[i + 1] = 4 + intensidade * 18;
        dados[i + 2] = 10 + intensidade * 42;
        dados[i + 3] = 255;
      }
    }

    ctxBuffer.putImageData(imagem, 0, 0);
    ctxNeb.imageSmoothingEnabled = true;
    ctxNeb.drawImage(bufferNeb, 0, 0, larguraNeb, alturaNeb);

    // Estrelas cintilando e derivando sobre a nebulosa: passeiam
    // para a esquerda, descendo só um pouquinho, e voltam pelo
    // outro lado ao sair da tela
    function desenharEstrelas(lista) {
      lista.forEach((estrela) => {
        estrela.x -= estrela.deriva * delta;
        estrela.y += estrela.deriva * delta * 0.18;
        if (estrela.x < -0.01) estrela.x += 1.02;
        if (estrela.y > 1.01) estrela.y -= 1.02;

        const cintila = estrela.brilho * (0.65 + Math.sin(tempoNeb * 90 * estrela.velocidade + estrela.fase) * 0.35);
        ctxNeb.beginPath();
        ctxNeb.arc(estrela.x * larguraNeb, estrela.y * alturaNeb, estrela.r, 0, Math.PI * 2);
        ctxNeb.fillStyle = estrela.dourada
          ? `rgba(245,215,142,${cintila})`
          : `rgba(232,238,245,${cintila})`;
        ctxNeb.fill();
      });
    }
    desenharEstrelas(estrelasNeb);
    desenharEstrelas(viaLactea);

    // Estrela cadente: nasce de tempos em tempos, cruza um trecho
    // do céu com uma cauda fina e some
    if (!movimentoReduzido) {
      if (!cadente && agora > proximaCadente) {
        cadente = {
          x: 0.25 + Math.random() * 0.65,
          y: Math.random() * 0.35,
          vx: -(0.00045 + Math.random() * 0.00025),
          vy: 0.00022 + Math.random() * 0.00012,
          vida: 0,
          duracao: 900 + Math.random() * 500,
        };
      }
      if (cadente) {
        cadente.vida += delta;
        cadente.x += cadente.vx * delta;
        cadente.y += cadente.vy * delta;
        const progresso = cadente.vida / cadente.duracao;
        if (progresso >= 1) {
          cadente = null;
          proximaCadente = agora + 7000 + Math.random() * 9000;
        } else {
          const forca = Math.sin(progresso * Math.PI) * 0.75;
          const cabecaX = cadente.x * larguraNeb;
          const cabecaY = cadente.y * alturaNeb;
          const caudaX = cabecaX - cadente.vx * larguraNeb * 130;
          const caudaY = cabecaY - cadente.vy * alturaNeb * 130;
          const rastro = ctxNeb.createLinearGradient(cabecaX, cabecaY, caudaX, caudaY);
          rastro.addColorStop(0, `rgba(245,248,255,${forca})`);
          rastro.addColorStop(1, "rgba(245,248,255,0)");
          ctxNeb.beginPath();
          ctxNeb.moveTo(cabecaX, cabecaY);
          ctxNeb.lineTo(caudaX, caudaY);
          ctxNeb.strokeStyle = rastro;
          ctxNeb.lineWidth = 1.6;
          ctxNeb.lineCap = "round";
          ctxNeb.stroke();
          ctxNeb.beginPath();
          ctxNeb.arc(cabecaX, cabecaY, 1.8, 0, Math.PI * 2);
          ctxNeb.fillStyle = `rgba(255,255,255,${forca})`;
          ctxNeb.fill();
        }
      }
    }

    if (!movimentoReduzido) requestAnimationFrame(desenharNebulosa);
  }
  redimensionarNebulosa();
  if (!movimentoReduzido) requestAnimationFrame(desenharNebulosa);
}
