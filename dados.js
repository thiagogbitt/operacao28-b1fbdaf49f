// Operação 28 · conteúdo do aplicativo (missões, ordens e exercícios)
// Histórias tiradas do livro "Até o Fim" e conferidas com ele em 18/12/2026.
const CONFIG = {
  // Preencher com nome e CREF de quem revisou os treinos. Vazio = aviso de versão de teste na tela.
  responsavelTreino: "",
  linkLivro: "https://thiagogbitt.github.io/livroateofim/",
  versao: "1.0"
};

const SEMANAS = [
  { nome: "Apresentar-se", frase: "Aparecer todo dia. Esta semana só pede isso." },
  { nome: "Carregar o peso", frase: "O corpo reclama. Você aprende a ouvir sem obedecer." },
  { nome: "No escuro", frase: "Seguir a bússola quando não dá para ver a chegada." },
  { nome: "A travessia", frase: "Terminar o que você começou." }
];

// t: título · h: história · m: missão · p: pergunta do diário · o: ordem do dia
const MISSOES = [
 {t:"O mantra",
  h:"No curso de Comandos, todo dia alguém ia embora. Teve madrugada em que minhas pernas tremiam e a cabeça gritava para parar. O que me segurou foi uma frase curta, repetida em silêncio: até o fim. A mente precisa de um comando claro quando está perto de ceder.",
  m:"Escolha a sua frase de combate. Até cinco palavras, que você consiga repetir sem fôlego. Use hoje, na última série do treino.",
  p:"Qual é a sua frase?", o:"Arrume a cama antes de olhar o celular."},
 {t:"Escreva como feito",
  h:"Quando saí do Exército, eu pegava uma folha e escrevia o que queria como se já tivesse acontecido: estou empregado em uma ótima empresa, terminei minha pós. Guardava dentro da Bíblia. No fim do ano, quase tudo estava cumprido. O que faltava era justamente onde eu não tinha agido o suficiente.",
  m:"Escreva uma conquista dos próximos 28 dias como se já fosse passado. Comece com \"Eu terminei\" ou \"Eu consegui\". Depois leia em voz alta.",
  p:"Eu consegui...", o:"Separe hoje a roupa do treino de amanhã."},
 {t:"A próxima refeição",
  h:"Durante o curso eu nunca pensava na formatura. Pensava em chegar ao próximo minuto, ao próximo exercício, à próxima refeição. Isso me protegia de pensar no quanto ainda faltava.",
  m:"Pegue algo grande que está parado. Ache o pedaço que cabe em dez minutos e faça hoje.",
  p:"O que estava parado e qual foi o pedaço de dez minutos?", o:"Beba um copo de água assim que levantar."},
 {t:"A travessia que não existia",
  h:"Perto da meia-noite, antes de uma orientação no escuro, um aluno repetia que depois nos mandariam atravessar o mar. Falou tanto que dois pediram para sair ali mesmo. Terminamos perto das duas da manhã e fomos liberados para o alojamento. A travessia só existia na boca dele.",
  m:"Ache uma previsão ruim que você anda repetindo. Escreva ao lado a prova real que você tem dela. Só fato.",
  p:"Que previsão você repete? Qual é a prova?", o:"Passe o dia sem reclamar em voz alta. Escapou, recomece."},
 {t:"A primeira voz do dia",
  h:"Um amigo, o Juliano Ninja, me ensinou a começar o dia de joelho no chão, agradecer e depois falar firme diante do espelho. Eu já acreditava nisso: a primeira voz que a sua mente ouve de manhã precisa ser a sua.",
  m:"Amanhã, antes de tocar no celular, fique um minuto em silêncio ou em oração. Depois diga a sua frase de combate olhando no espelho.",
  p:"O que você costuma ouvir ou ler nos primeiros dez minutos do dia?", o:"Deixe o celular carregando longe da cama esta noite."},
 {t:"Um quilômetro a mais",
  h:"Ninguém vence olhando só para o objetivo final. O que mantém alguém de pé é celebrar cada avanço: um quilômetro a mais na marcha, uma instrução vencida, uma noite acordado sem desistir.",
  m:"Anote três vitórias desta semana. Pequenas servem. Um documento resolvido conta.",
  p:"Quais foram as três?", o:"Resolva uma pendência de cinco minutos que você vem empurrando."},
 {t:"Acerto da semana 1",
  h:"Sete dias. Hoje o corpo recupera e você confere o equipamento. Antes de cada missão era assim: um especialista conferia a munição, outro os coletes, outro os rádios, outro os torniquetes.",
  m:"Olhe para a semana e responda com honestidade: em que hora do dia foi mais fácil cumprir a missão? Fixe essa hora para a próxima semana.",
  p:"O que funcionou e o que quase te derrubou?", o:"Durma 30 minutos mais cedo."},

 {t:"Oito pontos",
  h:"Numa das fases mais duras do curso, desmaiei numa descida e caí de cara no chão. Acordei com o médico costurando meu supercílio. Oito pontos. Colocaram a mochila de volta em mim e fui para a instrução fazer cálculo. Ali entendi que a dor testa o que a gente diz que quer.",
  m:"Dê nome à dor que você carrega hoje. Dinheiro, perda, conversa adiada. Escreva em uma linha. No treino a regra é outra: tontura ou dor forte, pare.",
  p:"Que nome tem a sua?", o:"Faça primeiro a tarefa mais chata do dia."},
 {t:"A pergunta trocada",
  h:"Eu perguntava \"por que comigo?\". Quando troquei por \"o que isso está me ensinando agora?\", deixei de ser vítima e virei aprendiz.",
  m:"Pegue o que você escreveu ontem e faça a segunda pergunta. Escreva a primeira resposta que vier. Se essa dor é recente ou pesada demais, escolha uma mais leve e procure alguém de confiança ou um profissional.",
  p:"O que isso está te ensinando agora?", o:"Ande dez minutos sem fone e sem celular na mão."},
 {t:"O peso dos outros",
  h:"Quando você paga a dívida de alguém, a pessoa respira, mas continua sem saber cuidar do dinheiro. Quem carrega a mochila do outro o tempo todo cansa os dois.",
  m:"Escolha um peso que você carrega e que pertence a outra pessoa. Decida como devolver com respeito: uma conversa, um prazo, um não.",
  p:"Qual peso você vai devolver, e como?", o:"Diga um \"não\" educado para algo que você aceitaria por hábito."},
 {t:"A política na mesa",
  h:"Eu e meu pai gostávamos de discutir política. Com o tempo, o churrasco foi ficando pesado e a pescaria também. Um dia vi o cansaço no rosto dele e combinamos: energia só no que a gente controla. A casa voltou a ter riso.",
  m:"Pense no seu maior problema de hoje. Escreva só a parte que depende de você e escolha uma ação para fazer ainda hoje.",
  p:"O que depende de você? Qual é a ação?", o:"Fique o dia sem notícia e sem discussão em grupo."},
 {t:"O sentinela",
  h:"No quartel, o sentinela vigia o perímetro e barra a ameaça antes que ela entre. Quando um colega dizia \"acho que não vou aguentar\", eu filtrava na hora. Se entrasse, virava meu.",
  m:"Limpe o perímetro: silencie três grupos, perfis ou conversas que te deixam pior do que estava.",
  p:"O que você barrou hoje?", o:"Coma uma refeição inteira sem tela."},
 {t:"O leão filhote",
  h:"Pensamento ruim é como filhote de leão. Pequeno, parece inofensivo. Quem dá comida todo dia acorda com um bicho que não cabe mais em casa.",
  m:"Qual pensamento você anda alimentando? Escreva. Embaixo, escreva a resposta que você daria a um amigo que dissesse isso.",
  p:"O pensamento e a resposta:", o:"Elogie alguém com um detalhe concreto do que a pessoa fez."},
 {t:"Acerto da semana 2",
  h:"Metade do caminho. Depois daquela fase em que desmaiei no curso, entendi que nenhuma dor é eterna, mas o que ela deixa em você fica. Saí dali mais leve, mais forte e mais preparado.",
  m:"Se você fez o teste de força no dia 1, repita hoje e compare. Depois leia o que você escreveu na primeira missão.",
  p:"O que mudou em você em 14 dias?", o:"Conte a uma pessoa de confiança que você chegou até aqui."},

 {t:"Mergulho noturno",
  h:"No mergulho de combate à noite, o mundo some. Ficam a respiração e a luz verde da bússola. A cada dois minutos batendo perna, eu contava cem metros e precisava confiar na conta. A vontade de subir para conferir é enorme. Não pode subir.",
  m:"Escreva a sua direção para os próximos 90 dias em uma frase. Essa é a bússola. Quando vier a dúvida, leia a frase e continue batendo perna.",
  p:"Para onde você está indo nos próximos 90 dias?", o:"Faça hoje uma coisa que leve 20 minutos nessa direção."},
 {t:"O medo no papel",
  h:"Quando decidi sair do Exército, o medo me fez pensar, planejar e me preparar. O medo cresce onde falta clareza. No papel, ele começa a perder força.",
  m:"Escolha uma decisão que te trava. Liste três coisas que podem dar errado e, ao lado de cada uma, o que você faria.",
  p:"Três riscos e três respostas:", o:"Arrume um canto da casa que te incomoda."},
 {t:"A conversa na sala",
  h:"Quando decidi sair do Exército, sentei com minha esposa e meus pais e falei dos meus medos. Meu pai ouviu em silêncio e disse: filho, você vai ter sucesso onde você for. Chorei ali mesmo. Aquele choro lavou o medo, a incerteza e a culpa.",
  m:"Conte o plano ou o medo de ontem a alguém que quer o seu bem. Escute sem se defender.",
  p:"Com quem você falou? O que a pessoa viu que você não tinha visto?", o:"Guarde o celular durante essa conversa."},
 {t:"Dois dias",
  h:"Oportunidade boa também derruba, quando a gente decide no calor. Meu conselho: receba a notícia, deixe o primeiro dia passar e só responda no dia seguinte, se a paz continuar.",
  m:"Crie a sua regra de espera: que tipo de decisão você só toma depois de dormir? Compra, resposta atravessada, mudança de rumo.",
  p:"A partir de hoje, eu só decido depois de dormir quando...", o:"Responda com calma a mensagem que você queria responder com raiva."},
 {t:"A retaguarda",
  h:"Vi tropa recuar debaixo de fogo pesado. A gente avançava porque sabia quem estava atrás e quem cobria a frente. Comandos é palavra no plural.",
  m:"Escreva nomes em três colunas: quem te fortalece, quem é neutro, quem te drena. Decida uma mudança com base nisso.",
  p:"Quem é a sua retaguarda?", o:"Mande uma mensagem de agradecimento a alguém da primeira coluna."},
 {t:"O canga",
  h:"Canga é o companheiro preso a você pela linha de vida. No mar, se um para, o outro sente. Rede de apoio funciona nos dois sentidos: quem quer lealdade oferece primeiro.",
  m:"Escolha alguém que está num momento difícil. Ligue hoje e pergunte como a pessoa está. Escute mais do que fala.",
  p:"Para quem você foi canga hoje?", o:"Faça algo útil por alguém sem contar para ninguém."},
 {t:"Acerto da semana 3",
  h:"Três semanas. A novidade acabou e sobrou o compromisso. A dor separa quem está só interessado de quem está comprometido.",
  m:"Releia a sua direção de 90 dias. Ainda é essa? Ajuste a frase se precisar e marque na agenda o primeiro passo da próxima semana.",
  p:"O que você manteve mesmo sem vontade?", o:"Prepare hoje tudo o que você vai precisar amanhã de manhã."},

 {t:"Uma hora e meia no mesmo lugar",
  h:"No meio de uma travessia de oito horas no mar, eu e meu canga ficamos quase uma hora e meia batendo perna sem sair do ponto. A correnteza puxava para as pedras. Respirei fundo e falei baixo: nós vamos atravessar. A perna era a mesma. A ordem mudou.",
  m:"Onde você bate perna e não sai do lugar? Defina por quanto tempo mais você vai insistir com força total antes de avaliar.",
  p:"Qual é a sua correnteza? Até que dia você insiste?", o:"Faça uma repetição a mais do que pediram no treino, se o corpo permitir."},
 {t:"Firme por fora",
  h:"Numa marcha, um aluno só ajeitou a mochila com cara de dor. Os instrutores dobraram a carga dele. Todo mundo sente. A diferença está em onde você descarrega: com Deus, com um amigo, com um profissional.",
  m:"Antes do próximo momento tenso do dia, ajuste a postura e fale devagar. Depois, descarregue no lugar certo.",
  p:"Onde é o seu lugar seguro para descarregar?", o:"Passe o dia de coluna reta e fale mais devagar que o normal."},
 {t:"O jogador",
  h:"No meu livro eu ensino a olhar a fraqueza de fora, como quem vê um personagem na tela. O personagem quer adiar, quer responder torto. Quem está com o controle na mão é você.",
  m:"Quando a sua fraqueza aparecer hoje, pare e pergunte: o que o meu personagem vai fazer agora? Escolha a jogada por ele.",
  p:"Em que momento você pegou o controle?", o:"Comece uma tarefa adiada contando de cinco até zero."},
 {t:"O motor na lagoa",
  h:"Eu e meu pai pescávamos na Garopaba do Sul quando o tempo fechou. O motor morreu no canal. Trocamos a vela, nada. Oramos juntos, puxei a corda uma vez, e ele pegou. Fizemos tudo o que sabíamos e pedimos ajuda no resto.",
  m:"Agradeça por três coisas que você tem hoje e já quis muito um dia. Se você tem fé, faça isso em oração.",
  p:"Três coisas:", o:"Agradeça em voz alta a quem mora ou trabalha com você."},
 {t:"O barco pela metade",
  h:"Curso parado, livro na página quarenta, conversa que ficou no ar. Cada coisa largada no meio ocupa espaço na cabeça. A vida recompensa quem termina.",
  m:"Escolha um barco que você deixou no meio e defina o próximo passo, com dia e hora. Se não vale mais a pena, encerre de propósito.",
  p:"Qual barco, e quando é o próximo passo?", o:"Termine hoje uma coisa pequena que ficou aberta."},
 {t:"A versão antiga",
  h:"No fim do meu livro eu peço uma coisa simples: escrever num papel tudo o que você quer deixar para trás, ler em voz alta e destruir a folha.",
  m:"Faça isso hoje, com papel de verdade. Hábitos, desculpas, medos. Leia, rasgue e jogue fora.",
  p:"Aqui, escreva só o que fica no lugar:", o:"Separe algo que você não usa mais e doe."},
 {t:"Até o fim",
  h:"Depois das oito horas de mar, ainda faltava um quilômetro por baixo d'água. Fomos. Você também chegou: vinte e oito missões. Agora você sabe que consegue, porque já fez.",
  m:"Escreva uma carta para você daqui a um ano. Conte quem você está se tornando e prometa uma coisa só. Depois faça o último teste.",
  p:"Para mim, daqui a um ano:", o:"Escolha o que continua amanhã. O dia 29 é seu."}
];

// Juntas: h cabeça · s ombro · p quadril · e/w braço · k/f perna · e2,w2,k2,f2 outro lado · m meio da coluna
const DE_PE={h:[100,28],s:[100,48],p:[100,82],e:[104,65],w:[108,80],k:[101,104],f:[100,124]};
const PRANCHA={h:[144,80],s:[126,88],p:[92,101],e:[126,106],w:[126,123],k:[65,112],f:[40,122]};
const EX = {
 sentar:{n:"Sentar e levantar",d:"Use uma cadeira firme. Encoste de leve e suba. Peso no calcanhar.",cx:[58,100,36,5],q:[DE_PE,{h:[112,50],s:[104,68],p:[80,97],e:[118,74],w:[133,74],k:[104,102],f:[100,124]}]},
 agachamento:{n:"Agachamento",d:"Quadril para trás, peito aberto. Desça até onde o joelho não dói.",q:[DE_PE,{h:[112,52],s:[102,70],p:[80,98],e:[117,75],w:[133,74],k:[105,102],f:[100,124]}]},
 agachaPausa:{n:"Agachamento com pausa",d:"Segure dois segundos embaixo. Suba firme.",v:3.4,q:[DE_PE,{h:[112,54],s:[102,72],p:[79,101],e:[117,77],w:[133,76],k:[105,103],f:[100,124]}]},
 inclinada:{n:"Flexão inclinada",d:"Mãos numa mesa firme ou na parede. Corpo reto como tábua.",cx:[136,76,46,5],q:[{h:[114,36],s:[106,54],p:[88,84],e:[125,62],w:[142,74],k:[74,105],f:[60,124]},{h:[136,50],s:[124,64],p:[98,90],e:[118,82],w:[142,74],k:[78,108],f:[60,124]}]},
 joelho:{n:"Flexão com joelhos",d:"Joelhos no chão, quadril alinhado. Desça com controle.",q:[{h:[138,78],s:[122,88],p:[90,107],e:[123,106],w:[124,123],k:[62,121],f:[46,108]},{h:[143,106],s:[127,110],p:[92,114],e:[108,106],w:[124,123],k:[62,121],f:[46,108]}]},
 flexao:{n:"Flexão",d:"Corpo reto, cotovelo a 45 graus. Cansou? Apoie os joelhos e continue.",q:[PRANCHA,{h:[146,106],s:[128,110],p:[94,114],e:[109,105],w:[126,123],k:[66,118],f:[40,122]}]},
 afundoApoio:{n:"Afundo com apoio",d:"Segure numa parede. Desça pouco, alternando as pernas.",cx:[128,20,4,104],q:[{...DE_PE,e:[112,58],w:[126,56],k2:[99,104],f2:[98,124]},{h:[100,38],s:[100,58],p:[99,90],e:[112,64],w:[126,60],k:[116,104],f:[114,124],k2:[86,110],f2:[68,122]}]},
 afundo:{n:"Afundo para trás",d:"Um passo atrás, joelho quase no chão. Alterne as pernas.",q:[{...DE_PE,k2:[99,104],f2:[98,124]},{h:[100,48],s:[100,68],p:[98,100],e:[106,84],w:[112,97],k:[120,103],f:[118,124],k2:[80,118],f2:[58,121]}]},
 ponte:{n:"Ponte de glúteo",d:"Deitado, pés no chão. Suba o quadril e aperte em cima.",q:[{h:[36,116],s:[53,118],p:[88,119],e:[67,121],w:[83,122],k:[108,99],f:[116,123]},{h:[36,116],s:[53,117],p:[86,101],e:[67,121],w:[83,122],k:[110,97],f:[116,123]}]},
 pranchaJoelho:{n:"Prancha com joelhos",d:"Antebraços e joelhos no chão. Barriga firme, sem prender o ar.",v:4,q:[{h:[142,90],s:[124,97],p:[92,109],e:[124,122],w:[141,122],k:[62,121],f:[46,108]},{h:[142,89],s:[124,96],p:[92,107],e:[124,122],w:[141,122],k:[62,121],f:[46,108]}]},
 prancha:{n:"Prancha",d:"Antebraços no chão, corpo reto. Quadril não cai.",v:4,q:[{h:[144,90],s:[126,96],p:[94,106],e:[126,122],w:[143,122],k:[66,114],f:[40,122]},{h:[144,88],s:[126,94],p:[94,103],e:[126,122],w:[143,122],k:[66,112],f:[40,122]}]},
 marcha:{n:"Marcha no lugar",d:"Joelho na altura do quadril, braço acompanha.",v:1.1,q:[{h:[100,27],s:[100,47],p:[100,81],e:[90,61],w:[101,72],k:[120,86],f:[115,107],e2:[110,61],w2:[121,52],k2:[100,103],f2:[98,124]},{h:[100,27],s:[100,47],p:[100,81],e:[110,61],w:[121,52],k:[100,103],f:[98,124],e2:[90,61],w2:[101,72],k2:[120,86],f2:[115,107]}]},
 polichinelo:{n:"Polichinelo",d:"Ritmo constante. Sem impacto: abra uma perna de cada vez.",v:1,q:[{h:[100,30],s:[100,50],p:[100,83],e:[91,66],w:[87,81],k:[97,104],f:[96,124],e2:[109,66],w2:[113,81],k2:[103,104],f2:[104,124]},{h:[100,24],s:[100,44],p:[100,78],e:[84,38],w:[81,20],k:[88,100],f:[78,121],e2:[116,38],w2:[119,20],k2:[112,100],f2:[122,121]}]},
 escalador:{n:"Escalador",d:"Mãos firmes, quadril baixo. Traga um joelho por vez.",v:1,q:[{h:[144,80],s:[126,88],p:[92,98],e:[126,106],w:[126,123],k:[112,107],f:[92,117],k2:[65,111],f2:[40,122]},{h:[144,80],s:[126,88],p:[92,98],e:[126,106],w:[126,123],k:[65,111],f:[40,122],k2:[112,107],f2:[92,117]}]},
 besouro:{n:"Besouro morto",d:"Costas coladas no chão. Estenda braço e perna opostos, devagar.",v:3,q:[{h:[40,115],s:[57,118],p:[92,118],e:[58,102],w:[59,86],k:[94,96],f:[114,95],e2:[60,102],w2:[62,86],k2:[95,97],f2:[115,96]},{h:[40,115],s:[57,118],p:[92,118],e:[58,102],w:[59,86],k:[94,96],f:[114,95],e2:[43,107],w2:[27,111],k2:[114,112],f2:[136,116]}]},
 superman:{n:"Super-homem",d:"De barriga para baixo, suba peito e pernas um pouco. Olhe para o chão.",v:2.6,q:[{h:[142,115],s:[124,117],p:[90,118],e:[150,121],w:[168,122],k:[66,120],f:[42,122]},{h:[139,104],s:[122,110],p:[90,118],e:[148,104],w:[167,99],k:[66,114],f:[42,106]}]},
 joelhoAlto:{n:"Joelho alto",d:"Marcha forte e rápida. Se preferir, sem salto.",v:.75,q:null},
 burpeeSS:{n:"Burpee sem salto",d:"Mãos no chão, um pé atrás de cada vez, volte e fique de pé.",v:5,q:[DE_PE,{h:[128,84],s:[116,92],p:[88,92],e:[121,108],w:[126,123],k:[108,104],f:[94,124]},PRANCHA]},
 burpee:{n:"Burpee",d:"Desça, prancha, volte e suba com força. Mantenha o ritmo.",v:3.2,q:null},
 gato:{n:"Gato e camelo",d:"De quatro apoios. Arredonde e solte a coluna com a respiração.",v:5,q:[{h:[138,110],s:[120,97],p:[72,99],m:[96,82],e:[121,110],w:[121,123],k:[70,122],f:[44,122]},{h:[139,86],s:[120,99],p:[72,97],m:[96,112],e:[121,111],w:[121,123],k:[70,122],f:[44,122]}]},
 crianca:{n:"Posição da criança",d:"Sente nos calcanhares, braços à frente, testa perto do chão. Solte o peso.",v:6,q:[{h:[122,112],s:[108,108],p:[68,104],m:[90,97],e:[130,117],w:[148,122],k:[92,120],f:[58,122]},{h:[122,114],s:[108,110],p:[67,106],m:[90,98],e:[131,118],w:[149,122],k:[92,120],f:[58,122]}]},
 quadril:{n:"Alongar o quadril",d:"Joelho de trás no chão, quadril para a frente. Troque de lado na metade.",v:5,q:[{h:[97,46],s:[96,65],p:[94,98],e:[106,80],w:[116,92],k:[118,98],f:[118,124],k2:[78,120],f2:[54,122]},{h:[103,48],s:[102,67],p:[101,100],e:[112,82],w:[121,94],k:[123,100],f:[118,124],k2:[78,120],f2:[54,122]}]},
 posterior:{n:"Alongar as costas das pernas",d:"Dobre um pouco os joelhos e deixe o tronco descer. Sem balançar.",v:6,q:[{h:[128,88],s:[118,76],p:[94,66],e:[120,93],w:[122,108],k:[101,95],f:[98,124]},{h:[126,94],s:[118,81],p:[93,66],e:[120,98],w:[122,113],k:[101,95],f:[98,124]}]},
 bracos:{n:"Círculos de braço",d:"Braços soltos, círculos do ombro. Troque o sentido na metade.",v:3,q:[{...DE_PE,e:[116,50],w:[131,48],e2:[84,50],w2:[69,48]},{...DE_PE,e:[110,34],w:[118,20],e2:[90,34],w2:[82,20]}]}
};
EX.joelhoAlto.q = EX.marcha.q; EX.burpee.q = EX.burpeeSS.q;

// Cada movimento tem uma versão por nível: Recruta, Combatente, Comandos
const MOV = {
 agachar:["sentar","agachamento","agachaPausa"], empurrar:["inclinada","joelho","flexao"],
 afundo:["afundoApoio","afundo","afundo"], gluteo:["ponte","ponte","ponte"],
 core:["pranchaJoelho","prancha","prancha"], cardio:["marcha","polichinelo","escalador"],
 tronco:["besouro","besouro","besouro"], costas:["superman","superman","superman"],
 inteiro:["joelhoAlto","burpeeSS","burpee"]
};
const DIAS = [
 {n:"Corpo inteiro",l:["agachar","empurrar","cardio","core","gluteo"]},
 {n:"Pernas",l:["agachar","afundo","gluteo","cardio","core"]},
 {n:"Centro do corpo",l:["core","tronco","costas","cardio","gluteo"]},
 {n:"Recuperação",rec:true},
 {n:"Corpo inteiro forte",l:["inteiro","agachar","empurrar","costas","core"]},
 {n:"Braços e centro",l:["empurrar","core","costas","cardio","tronco"]},
 {n:"Recuperação",rec:true}
];
const RECUPERA = ["marcha","gato","quadril","posterior","bracos","crianca"];
const AQUECE = ["marcha","bracos","gato","sentar"];
const NIVEIS = ["Recruta","Combatente","Comandos"];
const VOLTAS = [2,3,4];
const TEMPOS = [ [[20,40],[25,35],[30,30],[30,30]], [[30,30],[30,30],[35,25],[40,20]], [[35,25],[40,20],[40,20],[45,15]] ];

if (typeof module!=="undefined") module.exports={MISSOES,SEMANAS,EX,MOV,DIAS,RECUPERA,AQUECE,TEMPOS,VOLTAS};
