console.log(" JavaScript carregado com sucesso!");
console.log(" Arquivo: main.js");
console.log(" Desenvolvedor: Victor Alexim");
console.log("=".repeat(50));

const heroi = {
  nome: "Victor Alexim",
  classe: "Aspirante a Dev",
  nivel: 1,
  vida: 100,
  mana: 50,
  ouro: 25,
  xp: 0
};

const projetos = [
  {
    titulo: "Meu Primeiro Site",
    descricao: "Página criada no treinamento de HTML",
    link: "index.html",
    tecnologias: ["HTML", "CSS"]
  },
  {
    titulo: "Portfólio Responsivo",
    descricao: "Site portfólio com design responsivo e moderno",
    link: "portfolio.html",
    tecnologias: ["HTML", "CSS", "Flexbox"]
  },
  {
    titulo: "Sistema de RPG",
    descricao: "Aplicação interativa com sistema de XP e níveis",
    link: "#painel-heroi",
    tecnologias: ["HTML", "CSS", "JavaScript"]
  }
];

const mensagensOraculo = [
  {
    texto: "O código limpo não é escrito seguindo regras. Você sabe que escreveu código limpo quando cada função faz exatamente o que você esperava.",
    autor: "Robert C. Martin"
  },
  {
    texto: "Primeiro, resolva o problema. Depois, escreva o código.",
    autor: "John Johnson"
  },
  {
    texto: "A experiência é o nome que damos aos nossos erros.",
    autor: "Oscar Wilde"
  },
  {
    texto: "O aprendizado nunca esgota a mente.",
    autor: "Leonardo da Vinci"
  },
  {
    texto: "A única maneira de fazer um ótimo trabalho é amar o que você faz.",
    autor: "Steve Jobs"
  },
  {
    texto: "Qualquer tolo pode escrever código que um computador entenda. Bons programadores escrevem código que humanos entendem.",
    autor: "Martin Fowler"
  },
  {
    texto: "Programar é a arte de dizer a outro humano o que se quer que o computador faça.",
    autor: "Donald Knuth"
  },
  {
    texto: "A simplicidade é o máximo de sofisticação.",
    autor: "Leonardo da Vinci"
  },
  {
    texto: "O sucesso é a soma de pequenos esforços repetidos dia após dia.",
    autor: "Robert Collier"
  },
  {
    texto: "Não conte os dias, faça os dias contarem.",
    autor: "Muhammad Ali"
  },
  {
    texto: "A persistência é o caminho do êxito.",
    autor: "Charles Chaplin"
  },
  {
    texto: "O fracasso é apenas a oportunidade de começar de novo de forma mais inteligente.",
    autor: "Henry Ford"
  },
  {
    texto: "Acredite em si próprio e chegará um dia em que os outros não terão outra escolha senão acreditar com você.",
    autor: "Cynthia Kersey"
  },
  {
    texto: "Bugs são oportunidades de aprender algo novo.",
    autor: "Provérbio Dev"
  },
  {
    texto: "Não há atalhos para lugares que valem a pena ir.",
    autor: "Beverly Sills"
  }
];

let elementos = {};

function buscarElementosDOM() {
  console.log("\n🔍 Buscando elementos do DOM...");
  
  elementos = {
    heroNome: document.querySelector("#hero-nome"),
    heroClasse: document.querySelector("#hero-classe"),
    heroNivel: document.querySelector("#hero-nivel"),
    heroXp: document.querySelector("#hero-xp"),
    botaoXp: document.querySelector("#botao-xp"),
    xpBar: document.querySelector("#xp-bar"),
    currentXp: document.querySelector("#current-xp"),
    maxXp: document.querySelector("#max-xp"),
    botaoOracle: document.querySelector("#botao-oracle"),
    oracleResult: document.querySelector("#oracle-result"),
    contatoForm: document.querySelector("#contato-form"),
    formMessage: document.querySelector("#form-message"),
    inputNome: document.querySelector("#nome"),
    inputEmail: document.querySelector("#email"),
    inputMensagem: document.querySelector("#mensagem")
  };
  
  console.log("Elementos encontrados:", elementos);
  
  return elementos;
}

function subirNivel(xpAtual) {
  if (xpAtual >= 300) {
    return 5;
  } else if (xpAtual >= 200) {
    return 4;
  } else if (xpAtual >= 120) {
    return 3;
  } else if (xpAtual >= 50) {
    return 2;
  } else {
    return 1;
  }
}

function calcularXPParaProximoNivel(nivelAtual) {
  if (nivelAtual === 1) {
    return 50;
  } else if (nivelAtual === 2) {
    return 120;
  } else if (nivelAtual === 3) {
    return 200;
  } else if (nivelAtual === 4) {
    return 300;
  } else {
    return 500;
  }
}

function atualizarBarraXP() {
  const xpParaProximoNivel = calcularXPParaProximoNivel(heroi.nivel);
  let xpMinimo = 0;
  
  if (heroi.nivel === 2) {
    xpMinimo = 50;
  } else if (heroi.nivel === 3) {
    xpMinimo = 120;
  } else if (heroi.nivel === 4) {
    xpMinimo = 200;
  } else if (heroi.nivel === 5) {
    xpMinimo = 300;
  }
  
  const xpNoNivel = heroi.xp - xpMinimo;
  const xpNecessario = xpParaProximoNivel - xpMinimo;
  const porcentagem = Math.min((xpNoNivel / xpNecessario) * 100, 100);
  
  elementos.xpBar.style.width = `${porcentagem}%`;
  elementos.currentXp.textContent = heroi.xp;
  elementos.maxXp.textContent = xpParaProximoNivel;
  
  console.log(`Barra XP atualizada: ${porcentagem.toFixed(1)}%`);
}

function atualizarHeroiNoDOM() {
  elementos.heroNome.textContent = heroi.nome;
  elementos.heroClasse.textContent = heroi.classe;
  elementos.heroNivel.textContent = heroi.nivel;
  elementos.heroXp.textContent = heroi.xp;
  
  atualizarBarraXP();
  
  console.log("Dados do herói atualizados no DOM");
}

function ganharXP(quantidade) {
  const nivelAnterior = heroi.nivel;
  
  heroi.xp += quantidade;
  console.log(`\nGanhou ${quantidade} XP! XP Total: ${heroi.xp}`);
  
  heroi.nivel = subirNivel(heroi.xp);
  
  if (heroi.nivel > nivelAnterior) {
    mostrarAlertLevelUp(nivelAnterior, heroi.nivel);
  }
  
  atualizarHeroiNoDOM();
}

function mostrarAlertLevelUp(nivelAnterior, nivelNovo) {
  alert(`
PARABÉNS! 

Você subiu de nível!

Nível Anterior: ${nivelAnterior}
Novo Nível: ${nivelNovo}

Continue evoluindo!
  `);
  console.log(`LEVEL UP! Nível ${nivelAnterior} → ${nivelNovo}`);
}

function validarFormulario(nome, email, mensagem) {
  console.log("\n📝 Validando formulário...");
  
  let erros = [];
  
  if (nome.trim().length < 3) {
    erros.push("Nome deve ter pelo menos 3 caracteres");
  }
  
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    erros.push("E-mail inválido");
  }
  
  if (mensagem.trim().length < 10) {
    erros.push("Mensagem deve ter pelo menos 10 caracteres");
  }
  
  if (erros.length > 0) {
    console.log("Erros encontrados:", erros);
    return { valido: false, erros: erros };
  }
  
  console.log("Formulário válido!");
  return { valido: true, erros: [] };
}

function mostrarMensagemFormulario(tipo, mensagem) {
  elementos.formMessage.classList.remove("hidden", "success", "error");
  elementos.formMessage.classList.add(tipo);
  elementos.formMessage.textContent = mensagem;
  
  setTimeout(() => {
    elementos.formMessage.classList.add("hidden");
  }, 5000);
}

function processarEnvioFormulario(evento) {
  evento.preventDefault();
  
  console.log("\nProcessando envio do formulário...");
  
  const nome = elementos.inputNome.value;
  const email = elementos.inputEmail.value;
  const mensagem = elementos.inputMensagem.value;
  
  const validacao = validarFormulario(nome, email, mensagem);
  
  if (!validacao.valido) {
    const mensagemErro = "Erro no formulário:\n• " + validacao.erros.join("\n• ");
    mostrarMensagemFormulario("error", mensagemErro);
    alert(`FORMULÁRIO INVÁLIDO\n\n${mensagemErro}`);
    return;
  }
  
  console.log("Dados do formulário:", { nome, email, mensagem });
  
  mostrarMensagemFormulario("success", "Mensagem enviada com sucesso! Obrigado pelo contato.");
  
  alert(`
MENSAGEM ENVIADA!

Nome: ${nome}
E-mail: ${email}

Sua mensagem foi recebida com sucesso!
Entraremos em contato em breve.
  `);
  
  elementos.contatoForm.reset();
  
  ganharXP(5);
  console.log("Bônus: +5 XP por enviar o formulário!");
}

function gerarMensagemAleatoria() {
  const indiceAleatorio = Math.floor(Math.random() * mensagensOraculo.length);
  return mensagensOraculo[indiceAleatorio];
}

async function consultarOraculo() {
  console.log("\nConsultando oráculo...");
  
  elementos.oracleResult.classList.add("loading");
  elementos.oracleResult.classList.remove("show");
  elementos.oracleResult.textContent = "Consultando o oráculo...";
  elementos.oracleResult.style.display = "block";
  
  return new Promise((resolve) => {
    setTimeout(() => {
      let mensagemLocal = gerarMensagemAleatoria();
      
      console.log("Mensagem gerada:", mensagemLocal);
      
      elementos.oracleResult.classList.remove("loading");
      elementos.oracleResult.classList.add("show");
      elementos.oracleResult.innerHTML = `
        <strong>O Oráculo diz:</strong><br><br>
        "${mensagemLocal.texto}"<br><br>
        <em>— ${mensagemLocal.autor}</em>
      `;
      
      alert(`
MENSAGEM DO ORÁCULO

"${mensagemLocal.texto}"

— ${mensagemLocal.autor}

Continue sua jornada com sabedoria!
      `);
      
      ganharXP(3);
      console.log("Bônus: +3 XP por consultar o oráculo!");
      
      resolve(mensagemLocal);
    }, 1000);
  });
}

function configurarEventListeners() {
  console.log("\nConfigurando event listeners...");
  
  elementos.botaoXp.addEventListener("click", function() {
    ganharXP(10);
  });
  
  elementos.botaoOracle.addEventListener("click", function() {
    consultarOraculo();
  });
  
  elementos.contatoForm.addEventListener("submit", processarEnvioFormulario);
  
  console.log("Event listeners configurados");
}

function inicializar() {
  console.log("\nInicializando aplicação...");
  
  buscarElementosDOM();
  
  console.log("\nDADOS INICIAIS DO HERÓI:");
  console.log(heroi);
  
  console.log("\nLISTA DE PROJETOS:");
  console.log(projetos);
  
  atualizarHeroiNoDOM();
  
  configurarEventListeners();
  
  console.log("\nSistema iniciado com sucesso!");
  console.log("Clique no botão para ganhar XP!");
  console.log("Clique em 'Consultar Oráculo' para receber uma mensagem!");
  console.log("Preencha o formulário para testar a validação!");
  console.log("\n" + "=".repeat(50));
}

inicializar();
