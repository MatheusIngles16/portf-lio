const DADOS = {

    nome: "Matheus",
    papel: ["desenvolvedor de sistemas","estudante & builder", "curioso por tecnologia"],
    status: "disponível para projeto",

    bio: "Eu sou Matheus, estudo e curso o ensino médio com curso técnico de Desenvolvimento de Sistemas, e pretendo prosseguir e evoluir profissionalmente neste ramo",

    sobre: {
        paragrafo1:" A curiosidade pelo mundo digital sempre esteve presente na minha vida. Quando surgiu a oportunidade de ingressar no ensino técnico, decidi dar o primeiro passo por iniciativa própria. Hoje, vejo o quanto evoluí e me sinto muito satisfeito com essa escolha. Durante as aulas, descobri uma grande paixão pelo desenvolvimento Front-end, onde adoro o desafio de transformar linhas de código em interfaces visuais que facilitam a experiência do usuário.",
        paragrafo2: "No momento, busco oportunidades de estágio ou projetos como freelancer para aplicar na prática o conhecimento que venho construindo ao longo do curso. Meu foco principal não é apenas a programação pura, mas sim a compreensão e gestão de sistemas gerais dentro de empresas. Após me formar, pretendo continuar me aprofundando na área de tecnologia através de uma faculdade ou cursos de especialização.",
        timeline: [
            { data: "2025", texto: "Início do curso de <strong>Desenvolvimento de Sistemas</strong>."},
            { data: "2026", texto: "Primeiro projeto em equipe: <strong> HidroAlerta </strong>"},
            { data: "2026", texto: "Projeto sozinho: <strong> Alura+ </strong>"},
            { data: "2026", texto: "Projeto: <strong> tabela interativa </strong>"},
            { data: "2026", texto: "Aprofundamento em <strong>Back-end</strong>e<strong>Front-end</strong>"},

        ]
    },

    curriculoUrl: "Currículo.Matheus.pdf",

    email: "mathingles12@gmail.com",

    redes: [
        { nome: "GitHub", url:"https://github.com/MatheusIngles16"},
        { nome: "Linkedin", url:"https://www.linkedin.com/in/matheus-gustavo-28100b449/"},
        { nome: "Instagram", url:"https://instagram.com"},
    ],

    projetos: [
        {
            versao: "v1.0",
            titulo: "Nome do projeto 1",
            data: "Mar 2026",
            descricao: "Uma landing page promocional para o serviço de assinatura Combo+ (junção do Alura+ e Alura Língua), destacando planos, preços, compatibilidade com vários dispositivos (TV, computador, celular) e opção de download para assistir offline.",
            tags: ["HTML", "CSS"],
            imagem: "screenshot.png",
            linkDemo: "https://alura-plus-iota-plum.vercel.app/",
            linkRepo: "https://github.com/MatheusIngles16/Alura_Plus",
        },

        {
            versao: "v1.1",
            titulo: "Nome do projeto 2",
            data: "Mai 2026",
            descricao: "Uma página web de controle de inventário de livros que exibe código, título, autor, categoria, preço, quantidade e status de disponibilidade em estoque (disponível, poucos exemplares ou indisponível).",
            tags: ["HTML", "CSS"],
            imagem: "screenshot.png.png",
            linkDemo: "https://tablefixed.vercel.app/",
            linkRepo: "https://github.com/MatheusIngles16/Tabela-Fixa",
        },
        {
            versao: "v1.2",
            titulo: "HidroAlerta",
            data: "Out 2026",
            descricao: "Um site de avisos de chuvas, tempestades, situações climáticas e falta de água da cidade e região de Itaperuçu",
            tags: ["HTML", "CSS"],
            imagem: "hidroalerta.png",
            linkDemo: "https://hidroalerta.my.canva.site/",
            linkRepo: "https://github.com/MatheusIngles16/HidroAlerta.git",
        },


    ],
    skills:[
        {categoria: "Front-End", itens: ["HTML", "CSS", "JavaScript"] },
        {categoria: "Back-End", itens: ["JAVA", "Python", "C++"] },
        {categoria: "Dados", itens: ["MySQL", "SQL Server"] },
        {categoria: "Ferramentas", itens: ["Git", "GitHub", "VS Code", "Vercel", "Canva"] },

    ],
};

document.addEventListener("DOMContentLoaded", () => {
    renderConteudo();
    iniciarTema();
    iniciarMenuMobile();
    iniciarTypingEfeito();
    iniciarFiltrosDeProjetos();
    iniciarCopiarEmail();
    iniciarBotaoTopo();
    iniciarLogAnimado();
});

function renderConteudo(){
    setText("nav-nome", DADOS.nome);
    setText("destaque-nome", DADOS.nome);
    setText("texto-status", DADOS.status);
    setText("destaque-bio", DADOS.bio);
    setText("rodape-nome", DADOS.nome);
    setText("rodape-ano", new Date().getFullYear());
    document.title = `${DADOS.nome} - Portfólio`;

    setText("sobre-paragrafo-1", DADOS.sobre.paragrafo1);
    setText("sobre-paragrafo-2", DADOS.sobre.paragrafo2);

    const cv = document.getElementById("contato-curriculo");
    if (cv) cv.href = DADOS.curriculoUrl;

    const tl = document.getElementById("sobre-linha-tempo");
    tl.innerHTML = DADOS.sobre.timeline.map(item => `
        <li>
            <span class="linha-data"> ${item.data}</span>
            <span class="linha-texto">${item.texto}</span>
        </li>
     `).join("");

     const socialsHtml = DADOS.redes.map( r => `<li> <a href="${r.url}" target="_blank" rel="noopener"> ${r.nome} </a> </li>`).join("");
     document.getElementById("destaque-redes").innerHTML = socialsHtml;
     document.getElementById("contato-redes").innerHTML = socialsHtml;

     const timeline = document.getElementById("projetos-linha-tempo");
     timeline.innerHTML = DADOS.projetos.map((p, i) => `
        <article class="projeto" data-tags="${p.tags.join(",").toLowerCase()}">
            <div class="projeto__versao">${p.versao}</div>
            <div class="projeto__info">
                <h3 class="projeto__titulo">${p.titulo}</h3>
                <p class="projeto__meta">${p.data}</p>
                <p class="projeto__descricao">${p.descricao}</p>
                <div class="projeto__tags">
                    ${p.tags.map(t => `<span class="etiqueta">${t}</span>`).join("")}
                </div>
                <div class="projeto__links">
                    ${p.linkDemo ? `<a href="${p.linkDemo}" target="_blank" rel="noopener"> Ver demo -> </a>` : ""}
                    ${p.linkRepo ? `<a href="${p.linkRepo}" target="_blank" rel="noopener"> Código -> </a>` : ""}
                </div>
            </div>
            <div class="projeto__miniatura">
                ${p.imagem ? `<img src="${p.imagem}" alt="Captura de tela de ${p.titulo}">` : `<span> screenshot do projeto</span>`}
            </div>
        </article>
    `).join("");

     const tags = new Set();
     DADOS.projetos.forEach(p => p.tags.forEach(t => tags.add(t)));
     const filters = document.getElementById("projetos-filtros");
     filters.innerHTML = `<button class="filtro-botao esta-ativo" data-filter="todos">todos</button>`+
        [...tags].map(t => `<button class="filtro-botao" data-filter="${t.toLowerCase()}">${t}</button>`).join("");

    const skillsWrap = document.getElementById("habilidades-grupos");
    skillsWrap.innerHTML = DADOS.skills.map(g => `
        <div class="habilidade-grupo">
            <h3>${g.categoria}</h3>
            <div class="habilidade-grupo__tags">
               ${g.itens.map(i => `<span class="habilidade-etiqueta">${i}</span>`).join("")}
            </div>
        </div>
    `).join("");
}

function setText(id, value){
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

function iniciarTema(){
    const btn = document.getElementById("alternar-tema");
    const salvo = localStorage.getItem("portfolio-theme");
    if (salvo) document.documentElement.setAttribute("data-theme", salvo);

    btn.addEventListener("click", () => {
        const atual = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
        const novo = atual === "light" ? "dark" : "light";
        if (novo === "dark"){
            document.documentElement.removeAttribute("data-theme");
        }else {
            document.documentElement.setAttribute("data-theme", "light");
        }
        localStorage.setItem("portfolio-theme", novo);
    });
}
function iniciarMenuMobile(){
    const burger = document.getElementById("menu-hamburguer");
    const links = document.getElementById("menu-links");

    burger.addEventListener("click", () => {
        const aberto = burger.getAttribute("aria-expanded") === "true";
        burger.setAttribute("aria-expanded", String(!aberto));
        links.classList.toggle("esta-aberto");
    });

    links.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => {
            burger.setAttribute("aria-expanded", "false");
            links.classList.remove("esta-aberto");
        });
    });
} 
function iniciarTypingEfeito(){
    const el = document.getElementById("texto-cargo");
    const frases = DADOS.papel;
    let fraseIdx = 0, charIdx = 0, apagando = false;

    function tick(){
        const frase = frases[fraseIdx];

        if (!apagando){
            el.textContent = frase.slice(0, charIdx + 1);
            charIdx++;
            if (charIdx === frase.length){
                apagando = true;
                setTimeout(tick, 1500);
                return;
            }
        }else {
            el.textContent = frase.slice(0, charIdx -1);
            charIdx--;
            if (charIdx === 0){
                apagando = false;
                fraseIdx = (fraseIdx + 1) % frases.length;
            }
        }
        setTimeout(tick, apagando ? 35 : 65);
    }
    tick();
}
function iniciarFiltrosDeProjetos(){
    const chips = document.querySelectorAll(".filtro-botao");
    const projetos = document.querySelectorAll(".projeto");

    chips.forEach(chip => {
        chip.addEventListener("click", () => {
            chips.forEach(c => c.classList.remove("esta-ativo"));
            chip.classList.add("esta-ativo");
            const filtro = chip.dataset.filter;

            projetos.forEach(p => {
                const tags = p.dataset.tags.split(",");
                const mostra = filtro === "todos" || tags.includes(filtro);
                p.classList.toggle("esta-oculto", !mostra);
            });
        });
    });
}
function iniciarCopiarEmail(){
    const btn = document.getElementById("copiar-email");
    const label = document.getElementById("copiar-email-texto");

    btn.addEventListener("click", async () => {
        try{
            await navigator.clipboard.writeText(DADOS.email);
            label.textContent = " E-mail copiado!";
        }catch(e){
            label.textContent = DADOS.email;
        }
        setTimeout(() => label.textContent = "Copiar e-mail", 2200);
     });
}
    function iniciarBotaoTopo(){
        const btn = document.getElementById("voltar-topo");
        btn.addEventListener("click", () => {
            window.scrollTo({top:0, behavior: "smooth"});
    });
} 
    function iniciarLogAnimado(){
        const linhas = DADOS.projetos.slice(-3).map(p => `deploy ${p.titulo.toLowerCase().replace(/\s+/g,"-")} ${p.versao} ok`);
        const ids = ["linha-log-1", "linha-log-2", "linha-log-3"];

        ids.forEach((id, i) => {
            const el = document.getElementById(id);
            if (!el || !linhas[i]) return;
            setTimeout(() => {el.textContent = linhas[i]; }, 900 + i * 450);
    });
}