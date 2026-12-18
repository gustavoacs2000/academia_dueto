// Conteúdo compartilhado pelas 3 versões e pelo painel admin.
// No protótipo, as edições do painel ficam salvas só neste navegador (localStorage).
window.DUETO_PADRAO = {
  nome: "Dueto Academia de Música",
  slogan: "Aulas de música para todas as fases da vida",
  chamada: "Aprenda violino, viola de arco, violoncelo, piano e violão em um espaço onde a música é vivida diariamente, com atenção a cada detalhe do seu desenvolvimento.",
  sobre: "A Dueto é um espaço acolhedor e inspirador, pensado para receber alunos a partir de 5 anos que desejam se desenvolver musicalmente com qualidade e sensibilidade. Nossa proposta é abrangente e personalizada, respeitando o ritmo, os objetivos e a história de cada aluno, seja para iniciar na música, aprimorar a técnica ou aprofundar-se artisticamente.",
  sobre2: "Valorizamos o repertório escolhido pelo próprio aluno, aliando seus interesses a uma base técnica sólida e ao acompanhamento atento dos professores.",
  diferenciais: [
    "Alunos a partir de 5 anos",
    "Ambiente climatizado e acolhedor",
    "Instrumentos disponíveis para a aula experimental",
    "Partituras, apostilas, áudios e vídeos exclusivos",
    "Orquestra de cordas e recitais semestrais"
  ],
  cursos: [
    { nome: "Violino", texto: "Do primeiro arco às obras do repertório, com técnica sólida desde o início." },
    { nome: "Viola de arco", texto: "O timbre quente das cordas, para quem quer um som com mais profundidade." },
    { nome: "Violoncelo", texto: "Postura, sonoridade e repertório brasileiro e erudito." },
    { nome: "Piano", texto: "Leitura, técnica e preparação para a Escola de Música de Brasília." },
    { nome: "Violão", texto: "Tocar a primeira música já na primeira aula, com base técnica de verdade." }
  ],
  professores: [
    { nome: "Guilherme Alexander", cargo: "Sócio e professor de violino", bio: "", foto: "" },
    { nome: "Jordana Rodrigues", cargo: "Sócia e professora de violino", bio: "", foto: "" },
    { nome: "Gabriel Mendes", cargo: "Professor de violino", bio: "", foto: "" },
    { nome: "Lucas Rezende", cargo: "Professor de violão", bio: "Quase 20 anos de experiência no violão. Licenciado em Música pela UnB e com formação em violão erudito pela Escola de Música de Brasília.", foto: "" },
    { nome: "Hellen Alvares", cargo: "Professora de violoncelo", bio: "Educadora musical e violoncelista em Brasília, com experiência no ensino coletivo de cordas e em projetos culturais de formação musical.", foto: "" },
    { nome: "Alfredo Siqueira", cargo: "Professor de piano", bio: "Pianista e professor há mais de 20 anos. Licenciado em Música pela UFMS e mestre em Regência pela UnB. Também maestro, compositor e arranjador.", foto: "" }
  ],
  depoimentos: [
    { texto: "Sou aluno há cinco anos e só tenho a agradecer essa experiência incrível!", autor: "Arthur Henrique" },
    { texto: "Excelentes profissionais, muito atenciosos e dedicados aos seus alunos. Ótimos professores.", autor: "André Barros" },
    { texto: "Aula maravilhosa, professora excepcional.", autor: "Maria de Fátima" },
    { texto: "Excelentes profissionais, comprometidos com o aprendizado e também com os resultados.", autor: "Fernanda Vieira" }
  ],
  fotoCapa: "",
  galeria: [
    { foto: "", legenda: "Recital de fim de semestre" },
    { foto: "", legenda: "Orquestra de cordas" },
    { foto: "", legenda: "Nosso espaço" },
    { foto: "", legenda: "Aula de violoncelo" },
    { foto: "", legenda: "Alunos em apresentação" },
    { foto: "", legenda: "Sala de piano" }
  ],
  endereco: "QI 25, Bloco A, Ed. Real Mix, Cobertura 5, Guará II, Brasília - DF",
  whatsapp: "61 99502-9627",
  telefone: "61 98493-9255",
  email: "academiademusicadueto@gmail.com",
  instagram: "duetoacademiademusica",
  horarios: [
    { dia: "Segunda a sexta", hora: "8h às 19h" },
    { dia: "Sábado", hora: "8h às 16h" },
    { dia: "Domingo", hora: "Fechado" }
  ]
};

window.DUETO_CHAVE = "dueto-site-v1";

window.duetoCarregar = function () {
  const p = JSON.parse(JSON.stringify(window.DUETO_PADRAO));
  try {
    const s = localStorage.getItem(window.DUETO_CHAVE);
    if (s) return Object.assign(p, JSON.parse(s));
  } catch (e) {}
  return p;
};

window.duetoSalvar = function (d) {
  localStorage.setItem(window.DUETO_CHAVE, JSON.stringify(d));
};

window.esc = function (s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
};

window.waLink = function (n, msg) {
  const num = "55" + String(n).replace(/\D/g, "");
  return "https://wa.me/" + num + (msg ? "?text=" + encodeURIComponent(msg) : "");
};

// Imagem provisória: desenho de instrumento enquanto não há foto real.
window.fotoOu = function (src, legenda, tom) {
  if (src) return `<img src="${esc(src)}" alt="${esc(legenda)}" loading="lazy">`;
  const t = tom || "#1D4570";
  return `<div class="ph" style="--t:${t}"><svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M60 8v34"/><path d="M52 14h16M52 22h16"/><path d="M60 42c-14 0-20 10-16 20-8 6-10 20 0 30 8 8 24 8 32 0 10-10 8-24 0-30 4-10-2-20-16-20z"/><path d="M53 66c3 2 4 5 3 8M67 66c-3 2-4 5-3 8"/><path d="M60 60v40"/></g></svg><span>${esc(legenda || "Foto")}</span></div>`;
};

// Arquivos das 3 versões apontam para cá
window.DUETO_VERSOES = [
  { arq: "exp-concerto.html", nome: "1 · Concerto" },
  { arq: "exp-toque.html", nome: "2 · Toque" },
  { arq: "exp-partitura.html", nome: "3 · Partitura" },
  { arq: "versao-a.html", nome: "Layout A" },
  { arq: "versao-b.html", nome: "Layout B" },
  { arq: "versao-c.html", nome: "Layout C" },
  { arq: "admin.html", nome: "Painel admin" }
];

window.duetoBarra = function (atual) {
  const b = document.createElement("nav");
  b.className = "proto-bar";
  b.innerHTML = `<a href="index.html">Protótipo Dueto</a>` + DUETO_VERSOES.map(v => `<a href="${v.arq}"${v.arq === atual ? ' aria-current="page"' : ""}>${v.nome}</a>`).join("");
  document.body.prepend(b);
  const st = document.createElement("style");
  st.textContent = `.proto-bar{position:sticky;top:0;z-index:99;display:flex;gap:4px;overflow-x:auto;padding:6px 10px;background:#111;font:13px/1.2 system-ui,sans-serif}.proto-bar a{flex:none;color:#ddd;text-decoration:none;padding:6px 10px;border-radius:6px}.proto-bar a:first-child{color:#fff;font-weight:600}.proto-bar a[aria-current]{background:#fff;color:#111}.proto-bar a:focus-visible{outline:2px solid #fff}`;
  document.head.append(st);
};
