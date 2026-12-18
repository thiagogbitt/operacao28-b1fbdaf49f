// Operação 28 · sem servidor: tudo fica no aparelho de quem usa.
const CHAVE = "operacao28";
const $ = s => document.querySelector(s), app = $("#app"), nav = $("#nav");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const p2 = x => String(x).padStart(2, "0");
const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`; };
const VAZIO = () => ({pronto:false, nome:"", nivel:0, hora:"06:30", saude:"", dias:{}, testes:{}, min:0, som:true});

// Aceita só o formato esperado (vale para o que está salvo e para a cópia importada)
function limpar(x) {
  const e = VAZIO();
  if (!x || typeof x !== "object") return e;
  const num = v => Math.min(99999, Math.max(0, Math.round(+v) || 0));
  e.pronto = !!x.pronto; e.nome = String(x.nome || "").slice(0, 40);
  e.nivel = [0,1,2].includes(x.nivel) ? x.nivel : 0;
  e.hora = /^\d\d:\d\d$/.test(x.hora) ? x.hora : "06:30";
  e.saude = x.saude === "ok" ? "ok" : "restrito";
  e.min = num(x.min); e.som = x.som !== false;
  for (let n = 1; n <= 28; n++) {
    const d = x.dias?.[n], t = x.testes?.[n];
    if (d && typeof d === "object") e.dias[n] = {treino:!!d.treino, missao:!!d.missao, ordem:!!d.ordem, txt:String(d.txt || "").slice(0, 5000), fim:/^\d{4}-\d\d-\d\d$/.test(d.fim) ? d.fim : ""};
    if (t && typeof t === "object") e.testes[n] = {f:num(t.f), a:num(t.a), p:num(t.p)};
  }
  return e;
}
let S; try { S = limpar(JSON.parse(localStorage.getItem(CHAVE))); } catch { S = VAZIO(); }
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(S)); return true; }
  catch { avisar("Seu navegador não deixou salvar. Saia do modo anônimo."); return false; }
}
let tAviso;
function avisar(t) { const a = $("#aviso"); a.textContent = t; a.classList.add("on"); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove("on"), 3200); }

const D = n => S.dias[n] || (S.dias[n] = {treino:false, missao:false, ordem:false, txt:"", fim:""});
const feito = n => !!S.dias[n]?.fim;
const atual = () => { for (let n = 1; n <= 28; n++) if (!feito(n)) return n; return 29; };
const aberto = n => n === 1 || feito(n) || (n === atual() && S.dias[n-1].fim < hoje());
const ehTeste = n => [1,14,28].includes(n);
const total = () => Object.keys(S.dias).filter(feito).length;
function fechar(n) { const d = D(n), c = !d.fim && d.treino && d.missao && d.ordem; if (c) d.fim = hoje(); salvar(); return c; }

// ---------- treino ----------
function plano(n) {
  const dia = DIAS[(n-1) % 7], l = [];
  if (dia.rec) RECUPERA.forEach(x => l.push({ex:x, t:45, r:15}));
  else {
    const [t, r] = TEMPOS[S.nivel][Math.floor((n-1) / 7)];
    AQUECE.forEach(x => l.push({ex:x, t:30, r:10, aq:1}));
    for (let v = 1; v <= VOLTAS[S.nivel]; v++)
      dia.l.forEach((m, i) => l.push({ex:MOV[m][S.nivel], t, r:i === dia.l.length-1 ? 45 : r, v}));
  }
  l[l.length-1].r = 0;
  return l;
}
const minutos = n => Math.round(plano(n).reduce((a, p) => a + p.t + p.r, 10) / 60);

const MESA = '<path class="ap" d="M168 80h5v48h-5z"/>', CADEIRA = '<path class="ap" d="M60 104h4v24h-4zM88 104h4v24h-4zM56 66h4v62h-4z"/>';
function boneco(id) {
  const x = EX[id], q = x.q, anim = !matchMedia("(prefers-reduced-motion:reduce)").matches;
  const ciclo = [...q, ...q.slice(1, -1).reverse(), q[0]], v = x.v || 2.6;
  const tempo = `dur="${v}s" repeatCount="indefinite" calcMode="spline" keySplines="${ciclo.slice(1).map(() => ".4 0 .6 1").join(";")}"`;
  const an = (a, f) => anim ? `<animate attributeName="${a}" values="${ciclo.map(f).join(";")}" ${tempo}/>` : "";
  const linha = (ks, c = "") => {
    if (!ks.every(k => q[0][k])) return "";
    const f = p => ks.map(k => p[k].join(",")).join(" ");
    return `<polyline class="${c}" points="${f(q[0])}">${an("points", f)}</polyline>`;
  };
  const tronco = p => { const m = p.m || [(p.s[0]+p.p[0])/2, (p.s[1]+p.p[1])/2]; return `M${p.s} Q${m} ${p.p}`; };
  const c = x.cx;
  return `<svg class="fig" viewBox="20 10 160 124" role="img" aria-label="${esc(x.n)}"><path class="chao" d="M24 129H176"/>${c ? `<rect class="ap" x="${c[0]}" y="${c[1]}" width="${c[2]}" height="${c[3]}"/>` : ""}${id === "sentar" ? CADEIRA : id === "inclinada" ? MESA : ""}${linha(["p","k2","f2"],"tras")}${linha(["s","e2","w2"],"tras")}${linha(["p","k","f"])}<path d="${tronco(q[0])}">${an("d", tronco)}</path>${linha(["s","e","w"])}<circle class="cab" r="9" cx="${q[0].h[0]}" cy="${q[0].h[1]}">${an("cx", p => p.h[0])}${an("cy", p => p.h[1])}</circle></svg>`;
}

let T = null, som = null, trava = null;
function bip(f = 660, d = .12) {
  if (!S.som) return;
  try {
    som = som || new (window.AudioContext || window.webkitAudioContext)(); som.resume();
    const o = som.createOscillator(), g = som.createGain(), t = som.currentTime;
    o.frequency.value = f; g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g).connect(som.destination); o.start(); o.stop(t + d);
  } catch {}
}
async function acordado() { try { trava = await navigator.wakeLock?.request("screen"); } catch {} }

function treinar(n) {
  T = {n, l:plano(n), i:0, desc:true, pausa:false}; marcar(10);
  bip(440, .05); acordado(); nav.hidden = true; telaTreino(); T.id = setInterval(passo, 200);
}
function telaTreino() {
  const p = T.l[T.i], x = EX[p.ex];
  app.innerHTML = `<div class="palco ${T.desc ? "desc" : ""}"><div class="barra"><i style="width:${T.i/T.l.length*100}%"></i></div>
  <p class="mudo" style="margin-top:12px">${p.aq ? "Aquecimento" : p.v ? `Volta ${p.v} de ${VOLTAS[S.nivel]}` : "Recuperação"} · ${T.i+1} de ${T.l.length}</p>
  ${boneco(p.ex)}
  <div><p class="mudo">${T.desc ? (T.i ? "Descanse. Próximo:" : "Prepare-se. Primeiro:") : "Valendo"}</p><h2 tabindex="-1" id="foco">${x.n}</h2><p class="dica">${x.d}</p></div>
  <div class="num tit" id="num">${T.resta}</div>
  <div class="ctl"><button class="bt sec" data-a="voltarEx">Voltar</button><button class="bt" data-a="pausar">${T.pausa ? "Continuar" : "Pausar"}</button><button class="bt sec" data-a="pularEx">Avançar</button></div>
  <div class="pe"><button class="lk" data-a="sairTreino">Sair do treino</button><button class="lk" data-a="som">${S.som ? "Som ligado" : "Som desligado"}</button></div></div>`;
  $("#foco").focus({preventScroll:true});
}
function marcar(s) { T.resta = s; T.fim = Date.now() + s * 1000; }
function passo() {
  if (!T || T.pausa) return;
  const r = Math.max(0, Math.ceil((T.fim - Date.now()) / 1000));
  if (r !== T.resta) { T.resta = r; if (r > 0 && r <= 3) bip(); $("#num").textContent = r; }
  if (r === 0) proximo();
}
function proximo() {
  if (T.desc) { T.desc = false; marcar(T.l[T.i].t); bip(990, .35); }
  else {
    if (T.i === T.l.length - 1) return fimTreino();
    const r = T.l[T.i].r; T.i++; T.desc = true; marcar(r); bip(440, .3);
  }
  telaTreino();
}
function parar() { if (T) clearInterval(T.id); T = null; trava?.release?.().catch(() => {}); trava = null; }
function fimTreino() {
  const n = T.n, d = D(n); parar();
  if (!d.treino) { d.treino = true; S.min += minutos(n); }
  bip(880, .5);
  if (fechar(n)) cumprida(n); else { ir("hoje", n); avisar("Treino cumprido."); }
}

// ---------- telas ----------
let tela = "hoje", verDia = null, passoE = 0;
function ir(t, n) {
  tela = t; verDia = n || null; desenhar(); scrollTo(0, 0);
  const h = app.querySelector("h1,h2"); if (h) { h.tabIndex = -1; h.focus({preventScroll:true}); }
}
const faixa = () => CONFIG.responsavelTreino ? "" : `<p class="teste">Versão de teste. Os treinos ainda não foram revisados por um profissional de Educação Física.</p>`;
function desenhar() {
  nav.hidden = !S.pronto;
  if (!S.pronto) { app.innerHTML = entrada(); return; }
  nav.innerHTML = [["hoje","Hoje"],["mapa","Missões"],["diario","Diário"],["eu","Progresso"]].map(([k, t]) => `<button data-a="ir" data-t="${k}" ${tela === k ? 'aria-current="page"' : ""}>${t}</button>`).join("");
  app.innerHTML = ({mapa:tMapa, diario:tDiario, eu:tEu, missao:tMissao, teste:tTeste, ajuda:tAjuda}[tela] || tHoje)();
}

const SAUDE = ["Um médico já me disse que tenho problema no coração ou pressão alta.","Sinto dor no peito, parado ou fazendo esforço.","Já perdi o equilíbrio por tontura ou desmaiei no último ano.","Tenho lesão ou dor em osso, músculo ou articulação que piora com exercício.","Estou grávida, tive bebê há pouco tempo ou passei por cirurgia recente.","Tomo remédio de uso contínuo para uma doença crônica."];
function entrada() {
  if (passoE === 0) return `<section class="capa">${faixa()}<img src="assets/autor.webp" alt="Sargento Bittencourt"><h1>Operação 28</h1><p style="font-size:19px;margin:14px 0 22px">Um treino curto em casa, uma missão de mente e uma ordem do dia. Por 28 dias, com um veterano das Forças Especiais.</p><button class="bt" data-a="passoE" data-n="1">Começar</button><button class="lk" data-a="importar">Já comecei em outro aparelho</button></section>`;
  if (passoE === 1) return `<section class="pilha"><h2>Primeiro, a sua saúde</h2><p>Marque o que for verdade para você. Suas respostas ficam só neste aparelho.</p><div>${SAUDE.map(t => `<label class="chk"><input type="checkbox" name="s"><span>${t}</span></label>`).join("")}</div><p class="mudo">Nada se aplica? Deixe tudo em branco e siga.</p><button class="bt" data-a="saude">Continuar</button></section>`;
  if (passoE === 2) return `<section class="pilha"><h2>Converse com um médico antes de treinar</h2><p>Pelo que você marcou, o treino fica guardado até você ter liberação. As missões de mente e as ordens do dia você já pode fazer.</p><button class="bt" data-a="passoE" data-n="3">Começar sem o treino</button><button class="bt sec" data-a="liberado">Já tenho liberação médica</button></section>`;
  return `<section class="pilha"><h2>De onde você parte</h2><div><label class="c" for="nome">Como quer ser chamado?</label><input type="text" id="nome" maxlength="40" autocomplete="given-name" value="${esc(S.nome)}"></div>${niveis()}<div><label class="c" for="hora">A que horas você vai cumprir a missão?</label><input type="time" id="hora" value="${S.hora}"></div><button class="bt" data-a="pronto">Abrir a missão 1</button></section>`;
}
const niveis = () => `<div role="group" aria-labelledby="niv"><h3 id="niv" style="margin-bottom:8px">Nível do treino</h3>${[["Recruta","Estou parado ou voltando agora."],["Combatente","Faço 10 flexões com os joelhos no chão."],["Comandos","Faço 15 flexões completas sem parar."]].map(([a, b], i) => `<button class="op" data-a="nivel" data-n="${i}" aria-pressed="${S.nivel === i}"><b>${a}</b><span>${b}</span></button>`).join("")}</div>`;

const tarefa = (a, ok, t, p, n) => `<button class="tarefa ${ok ? "ok" : ""}" data-a="${a}" data-n="${n}"><span class="q" aria-hidden="true">✓</span><span><b>${t}${ok ? " · feito" : ""}</b><span class="d">${p}</span></span></button>`;
const livro = () => CONFIG.linkLivro ? `<p class="mudo esp">As histórias daqui vêm do livro Até o Fim. <a href="${CONFIG.linkLivro}" target="_blank" rel="noopener" style="color:var(--creme)">Ver o livro</a></p>` : "";

function tHoje() {
  const n = verDia || atual();
  if (n === 29) return `<section class="pilha">${faixa()}<h1>Operação cumprida</h1><p style="font-size:19px">28 missões, ${S.min} minutos de treino. ${S.nome ? esc(S.nome) + ", você" : "Você"} foi até o fim.</p><button class="bt" data-a="cartao" data-n="28">Salvar meu cartão</button><button class="bt sec" data-a="subir">${S.nivel < 2 ? "Recomeçar no nível " + NIVEIS[S.nivel+1] : "Recomeçar a operação"}</button>${livro()}</section>`;
  const m = MISSOES[n-1], d = S.dias[n] || {}, s = Math.floor((n-1) / 7);
  const trilho = Array.from({length:28}, (_, i) => `<i class="${feito(i+1) ? "ok" : i+1 === n ? "hj" : ""}"></i>`).join("");
  const cab = `${faixa()}<div class="topo"><h1 class="dia" aria-label="Dia ${n}">${p2(n)}</h1><p><span class="tit">${SEMANAS[s].nome}</span><br><span class="mudo">${NIVEIS[S.nivel]}</span></p></div><div class="trilho" role="img" aria-label="${total()} de 28 missões cumpridas">${trilho}</div>`;
  if (!aberto(n)) return `<section>${cab}<h2>Missão de hoje cumprida</h2><p style="margin:14px 0 24px">A missão ${n} abre amanhã. Descansar também faz parte da ordem.</p><button class="bt" data-a="cartao" data-n="${n-1}">Compartilhar o dia ${n-1}</button><button class="lk" data-a="rever" data-n="${n-1}">Rever a missão de hoje</button></section>`;
  const restr = S.saude === "restrito";
  return `<section>${cab}
  ${restr ? tarefa("semTreino", d.treino, "Treino guardado", "Espera a sua liberação médica. Toque para seguir sem ele.", n) : tarefa("treino", d.treino, "Treino: " + DIAS[(n-1) % 7].n.toLowerCase(), `${minutos(n)} minutos, sem equipamento`, n)}
  ${tarefa("missao", d.missao, "Missão: " + m.t, d.missao ? "Toque para reler ou completar." : "Uma história curta e uma ação", n)}
  ${tarefa("ordem", d.ordem, "Ordem do dia", m.o, n)}
  ${ehTeste(n) && !restr ? tarefa("teste", !!S.testes[n], "Teste de força", n === 1 ? "Opcional. Seu ponto de partida para comparar nos dias 14 e 28." : "Opcional. Compare com o dia 1.", n) : ""}
  <p class="mudo esp">${SEMANAS[s].frase}</p></section>`;
}
function tMissao() {
  const n = verDia, m = MISSOES[n-1], d = D(n);
  return `<section class="pilha"><button class="lk" data-a="ir" data-t="hoje" data-n="${n}">Voltar ao dia ${n}</button><h1 style="font-size:clamp(34px,11vw,50px)">${m.t}</h1><p class="hist">${m.h}</p><h2 class="esp" style="font-size:24px">Sua missão</h2><p>${m.m}</p><div><label class="c" for="txt">${m.p}</label><textarea id="txt" maxlength="5000">${esc(d.txt)}</textarea><p class="mudo" style="margin-top:6px">Fica salvo só neste aparelho.</p></div><button class="bt" data-a="missaoOk" data-n="${n}">${d.missao ? "Salvar" : "Missão cumprida"}</button><p class="mudo">Se você pensa em se machucar, pare aqui e ligue 188. É o CVV, de graça, 24 horas.</p></section>`;
}
function tTeste() {
  const n = verDia, t = S.testes[n] || {}, a = S.testes[1];
  const c = (k, l, s) => `<div><label class="c" for="t${k}">${l}</label><p class="mudo" style="margin-bottom:8px">${s}${n > 1 && a ? ` No dia 1: ${a[k]}.` : ""}</p><input type="number" inputmode="numeric" min="0" max="999" id="t${k}" value="${t[k] ?? ""}"></div>`;
  return `<section class="pilha"><button class="lk" data-a="ir" data-t="hoje" data-n="${n}">Voltar ao dia ${n}</button><h2>Teste de força</h2><p>Aqueça antes. Descanse dois minutos entre um e outro e pare antes de perder a postura.</p>${c("f","Flexões","Quantas seguidas, no seu nível.")}${c("a","Agachamentos em 1 minuto","Conte só os completos.")}${c("p","Prancha, em segundos","Até o quadril começar a cair.")}<button class="bt" data-a="testeOk" data-n="${n}">Guardar resultado</button></section>`;
}
function tMapa() {
  return `<section><h2 style="margin-bottom:26px">28 missões</h2>${SEMANAS.map((s, i) => `<h3>Semana ${i+1}: ${s.nome}</h3><p class="mudo">${s.frase}</p><div class="grade">${Array.from({length:7}, (_, j) => { const n = i*7+j+1, ok = feito(n), ab = aberto(n); return `<button class="${ok ? "ok" : n === atual() ? "hj" : ""}" ${ab ? "" : "disabled"} data-a="rever" data-n="${n}" aria-label="Dia ${n}${ok ? ", cumprido" : ab ? "" : ", fechado"}">${n}</button>`; }).join("")}</div>`).join("")}</section>`;
}
function tDiario() {
  const l = Object.keys(S.dias).map(Number).filter(n => S.dias[n].txt).sort((a, b) => b - a);
  return `<section><h2 style="margin-bottom:20px">Seu diário</h2>${l.length ? l.map(n => `<article class="reg"><h3>Dia ${n}: ${MISSOES[n-1].t}</h3><p class="mudo">${MISSOES[n-1].p}</p><p>${esc(S.dias[n].txt)}</p><button class="lk" data-a="missao" data-n="${n}">Editar</button></article>`).join("") : "<p>O que você escrever nas missões aparece aqui. Comece pela missão de hoje.</p>"}</section>`;
}
function tEu() {
  const ts = [1,14,28];
  return `<section class="pilha"><h2>Progresso</h2><div class="tres"><p><b class="tit">${total()}</b>missões</p><p><b class="tit">${S.min}</b>min de treino</p><p><b class="tit">${28-total()}</b>para o fim</p></div>
  <table class="esp"><caption class="mudo">Teste de força</caption><thead><tr><th scope="col">Exercício</th>${ts.map(n => `<th scope="col">Dia ${n}</th>`).join("")}</tr></thead><tbody>${[["f","Flexões"],["a","Agachamentos"],["p","Prancha (s)"]].map(([k, t]) => `<tr><td>${t}</td>${ts.map(n => `<td>${S.testes[n] ? S.testes[n][k] : "·"}</td>`).join("")}</tr>`).join("")}</tbody></table>
  <div class="esp">${niveis()}</div>
  ${S.saude === "restrito" ? '<button class="bt sec" data-a="liberado">Já tenho liberação médica para treinar</button>' : ""}
  <h3 class="esp">Lembrete diário</h3><div><label class="c" for="hora">Hora da missão</label><input type="time" id="hora" value="${S.hora}"></div><button class="bt sec" data-a="agenda">Pôr na agenda do celular</button>
  <h3 class="esp">Cópia de segurança</h3><p>Seu progresso mora neste aparelho. Guarde uma cópia antes de trocar de celular ou limpar o navegador.</p><button class="bt sec" data-a="exportar">Salvar cópia</button><button class="bt sec" data-a="importar">Abrir uma cópia</button>
  <button class="lk" data-a="ir" data-t="ajuda">Saúde e ajuda</button>${livro()}</section>`;
}
function tAjuda() {
  return `<section class="pilha"><button class="lk" data-a="ir" data-t="eu">Voltar</button><h2>Saúde e ajuda</h2><h3>Pare o treino se sentir</h3><p>Dor no peito, falta de ar fora do normal, tontura, enjoo ou dor forte em articulação. Procure atendimento. Em emergência, ligue 192 (SAMU).</p><h3>O treino ficou pesado</h3><p>Pause quando quiser, avance o exercício ou troque o nível em Progresso. Vale mais baixar o nível e terminar do que parar.</p><h3>Perdi um dia</h3><p>A missão espera por você. Continue de onde parou.</p><h3>Se a dor for maior que o treino</h3><p>Este aplicativo não substitui médico nem psicólogo. Se você está em sofrimento ou pensando em se machucar, ligue 188 (CVV). É de graça e atende 24 horas.</p><h3>Quem responde pelos treinos</h3><p>${CONFIG.responsavelTreino ? esc(CONFIG.responsavelTreino) : "Versão de teste, ainda sem revisão de profissional de Educação Física."}</p></section>`;
}
function cumprida(n) {
  nav.hidden = true;
  app.innerHTML = `<section class="capa"><h1 tabindex="-1" id="foco">Dia ${n} cumprido</h1><p style="font-size:19px;margin:16px 0 26px">${n === 28 ? "Vinte e oito. Você foi até o fim." : `Faltam ${28-n}. Próxima missão: ${MISSOES[n].t}.`}</p><button class="bt" data-a="cartao" data-n="${n}">Compartilhar</button><button class="bt sec" style="margin-top:10px" data-a="ir" data-t="hoje">Fechar</button></section>`;
  scrollTo(0, 0); $("#foco").focus();
}

// ---------- arquivos ----------
function baixar(b, nome) { const u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }
async function cartao(n) {
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
  const g = c.getContext("2d");
  try { await document.fonts.load("850 100px Archivo"); } catch {}
  g.fillStyle = "#090A06"; g.fillRect(0, 0, 1080, 1920);
  if ("fontStretch" in g) g.fontStretch = "extra-condensed";
  const t = (s, y, k, cor, p = 850) => { g.fillStyle = cor; do { g.font = `${p} ${k}px Archivo, sans-serif`; k -= 4; } while (g.measureText(s).width > 900 && k > 20); g.fillText(s, 90, y); };
  t("OPERAÇÃO 28", 250, 90, "#E5D4A5");
  t(n === 28 ? "ATÉ O FIM" : "DIA", 720, n === 28 ? 260 : 150, "#f1e6c6");
  t(String(n), 1230, 600, "#C98627");
  for (let i = 0; i < 28; i++) { g.fillStyle = i < n ? "#C98627" : "#2a2b20"; g.fillRect(90 + (i%14)*65, 1360 + Math.floor(i/14)*65, 52, 52); }
  t(n === 28 ? "28 missões cumpridas" : `Faltam ${28-n}`, 1620, 72, "#E5D4A5", 650);
  const b = await new Promise(r => c.toBlob(r, "image/png")), f = new File([b], `operacao-28-dia-${n}.png`, {type:"image/png"});
  if (navigator.canShare?.({files:[f]})) { try { await navigator.share({files:[f]}); return; } catch (e) { if (e.name === "AbortError") return; } }
  baixar(b, f.name); avisar("Cartão salvo no aparelho.");
}
function agenda() {
  const d = new Date(); d.setDate(d.getDate() + 1);
  const ini = `${d.getFullYear()}${p2(d.getMonth()+1)}${p2(d.getDate())}T${S.hora.replace(":", "")}00`;
  baixar(new Blob([["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Operacao 28//PT","BEGIN:VEVENT",`UID:operacao28-${Date.now()}`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`,`DTSTART:${ini}`,"DURATION:PT20M",`RRULE:FREQ=DAILY;COUNT=${Math.max(1, 28-total())}`,"SUMMARY:Operação 28: missão do dia","BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:Missão do dia","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR",""].join("\r\n")], {type:"text/calendar"}), "operacao-28.ics");
  avisar("Abra o arquivo para pôr na agenda.");
}
function importar() {
  const i = document.createElement("input"); i.type = "file"; i.accept = ".json,application/json";
  i.onchange = async () => {
    try {
      const x = JSON.parse(await i.files[0].text()); if (x.app !== CHAVE) throw 0;
      if (S.pronto && !confirm("A cópia vai entrar no lugar do progresso deste aparelho. Continuar?")) return;
      S = limpar(x.dados); salvar(); ir("hoje"); avisar("Progresso recuperado.");
    } catch { avisar("Este arquivo não é uma cópia da Operação 28."); }
  };
  i.click();
}

// ---------- toques ----------
const guardaEntrada = () => { S.nome = $("#nome").value.trim(); S.hora = $("#hora").value || S.hora; };
const A = {
  passoE(n) { passoE = n; desenhar(); scrollTo(0, 0); },
  saude() { const r = document.querySelector("[name=s]:checked"); S.saude = r ? "restrito" : "ok"; A.passoE(r ? 2 : 3); },
  liberado() { if (!confirm("Confirma que um médico liberou você para fazer exercício?")) return; S.saude = "ok"; if (S.pronto) { salvar(); desenhar(); } else A.passoE(3); },
  nivel(n) {
    if (S.pronto) avisar("Nível: " + NIVEIS[n]); else guardaEntrada();
    S.nivel = n; if (S.pronto) salvar();
    const y = scrollY; desenhar(); scrollTo(0, y); app.querySelector(`.op[data-n="${n}"]`).focus({preventScroll:true});
  },
  pronto() { guardaEntrada(); S.pronto = true; if (salvar()) navigator.storage?.persist?.(); ir("hoje"); },
  ir(n, b) { ir(b.dataset.t, n); },
  rever(n) { ir("hoje", n); },
  treino: treinar,
  semTreino(n) { if (feito(n)) return; const d = D(n); d.treino = !d.treino; fechar(n) ? cumprida(n) : desenhar(); },
  missao(n) { ir("missao", n); },
  missaoOk(n) { const d = D(n), nova = !d.missao; d.txt = $("#txt").value.trim(); d.missao = true; if (fechar(n)) cumprida(n); else { ir("hoje", n); avisar(nova ? "Missão cumprida." : "Salvo."); } },
  ordem(n) { if (feito(n)) return; const d = D(n); d.ordem = !d.ordem; fechar(n) ? cumprida(n) : desenhar(); },
  teste(n) { ir("teste", n); },
  testeOk(n) { const v = k => Math.min(999, Math.max(0, parseInt($("#t" + k).value) || 0)); S.testes[n] = {f:v("f"), a:v("a"), p:v("p")}; salvar(); ir("hoje", n); avisar("Resultado guardado."); },
  pausar() { T.pausa = !T.pausa; if (!T.pausa) marcar(T.resta); telaTreino(); },
  pularEx() { T.pausa = false; proximo(); },
  voltarEx() { if (T.desc && T.i) T.i--; T.desc = false; T.pausa = false; marcar(T.l[T.i].t); telaTreino(); },
  sairTreino() { const r = T.resta, n = T.n; if (confirm("Sair agora? O treino de hoje recomeça do início.")) { parar(); ir("hoje", n); } else marcar(r); },
  som() { S.som = !S.som; salvar(); telaTreino(); },
  cartao,
  agenda() { S.hora = $("#hora").value || S.hora; salvar(); agenda(); },
  exportar() { baixar(new Blob([JSON.stringify({app:CHAVE, dados:S})], {type:"application/json"}), `operacao-28-copia-${hoje()}.json`); avisar("Cópia salva."); },
  importar,
  subir() { if (!confirm("Recomeçar do dia 1? O diário e os testes serão apagados deste aparelho. Salve uma cópia antes se quiser guardar.")) return; S.nivel = Math.min(2, S.nivel + 1); S.dias = {}; S.testes = {}; S.min = 0; salvar(); ir("hoje"); }
};
document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b) A[b.dataset.a](+b.dataset.n || 0, b); });
document.addEventListener("input", e => { if (e.target.id === "txt") { D(verDia).txt = e.target.value; salvar(); } });
let diaAberto = hoje();
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  if (T) acordado();
  else if (S.pronto && tela === "hoje" && hoje() !== diaAberto) { diaAberto = hoje(); ir("hoje"); }
});
desenhar();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
