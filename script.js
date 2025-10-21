// script.js

const canvas = document.getElementById("jogoCanvas");
const ctx = canvas.getContext("2d");

// Estado inicial
let jogoAtivo = false;
let pontuacao = 0;
let velocidadeObstaculos = 5;
let carro, obstaculos, intervaloObstaculos, teclado;
let pontosParaAumentoVelocidade = 20;
let animationId = null;

// 🎵 Áudios
const somColisao = new Audio("car-crash-sound-effect-376874.mp3");
somColisao.volume = 0.6;

const musicaFundo = new Audio("Evanesense.mp3");
musicaFundo.loop = true;
musicaFundo.volume = 0.2;

canvas.width = 480;
canvas.height = 600;

// Reinicia o jogo
function reiniciarJogo() {
  jogoAtivo = false;
  pontuacao = 0;
  velocidadeObstaculos = 5;
  pontosParaAumentoVelocidade = 20;
  intervaloObstaculos = 0;
  obstaculos = [];
  teclado = {};
  cancelAnimationFrame(animationId);

  musicaFundo.pause();
  musicaFundo.currentTime = 0;

  document.getElementById("menu").style.display = "block";
}

// Inicia o jogo
function iniciarJogo() {
  jogoAtivo = true;
  document.getElementById("menu").style.display = "none";
  carro = {
    x: canvas.width / 2 - 25,
    y: canvas.height - 120,
    largura: 50,
    altura: 90,
    velocidade: 5,
    cor: "#00b4d8"
  };
  obstaculos = [];
  intervaloObstaculos = 0;
  pontuacao = 0;
  velocidadeObstaculos = 5;
  teclado = {};

  musicaFundo.play(); // começa a música de fundo

  atualizarJogo();
}

// Desenha o carro
function desenharCarro() {
  ctx.fillStyle = carro.cor;
  ctx.fillRect(carro.x, carro.y, carro.largura, carro.altura);
}

// Move o carro
function moverCarro() {
  if (teclado["ArrowLeft"] && carro.x > 0) {
    carro.x -= carro.velocidade;
  }
  if (teclado["ArrowRight"] && carro.x < canvas.width - carro.largura) {
    carro.x += carro.velocidade;
  }
}

// Gera obstáculos
function gerarObstaculo() {
  const largura = Math.random() * (canvas.width / 2) + 30;
  const x = Math.random() * (canvas.width - largura);
  obstaculos.push({ x, y: -100, largura, altura: 30 });
}

// Desenha obstáculos
function desenharObstaculos() {
  ctx.fillStyle = "#ef233c";
  obstaculos.forEach(o => {
    ctx.fillRect(o.x, o.y, o.largura, o.altura);
  });
}

// Move obstáculos
function moverObstaculos() {
  obstaculos.forEach((o, i) => {
    o.y += velocidadeObstaculos;
    if (o.y > canvas.height) {
      obstaculos.splice(i, 1);
      pontuacao += 10;
    }
  });
}

// Detecta colisão
function detectarColisao() {
  for (let o of obstaculos) {
    if (
      carro.x < o.x + o.largura &&
      carro.x + carro.largura > o.x &&
      carro.y < o.y + o.altura &&
      carro.y + carro.altura > o.y
    ) {
      somColisao.currentTime = 0;
      somColisao.play();

      musicaFundo.pause(); // pausa a música ao colidir

      setTimeout(() => {
        alert("Você perdeu! Fim de jogo.");
        reiniciarJogo();
      }, 100);

      jogoAtivo = false;
      return;
    }
  }
}

// Atualiza pontuação
function atualizarPontuacao() {
  ctx.fillStyle = "#ffffff";
  ctx.font = "20px Segoe UI";
  ctx.fillText("Pontuação: " + pontuacao, 10, 30);
}

// Atualiza o jogo a cada frame
function atualizarJogo() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  desenharCarro();
  moverCarro();
  desenharObstaculos();
  moverObstaculos();
  detectarColisao();
  atualizarPontuacao();

  if (intervaloObstaculos % 100 === 0) {
    gerarObstaculo();
  }
  intervaloObstaculos++;

  if (pontuacao >= pontosParaAumentoVelocidade) {
    velocidadeObstaculos += 0.5;
    pontosParaAumentoVelocidade += 20;
  }

  if (jogoAtivo) {
    animationId = requestAnimationFrame(atualizarJogo);
  }
}

// Captura as teclas pressionadas
window.addEventListener("keydown", (e) => {
  teclado[e.key] = true;
});

window.addEventListener("keyup", (e) => {
  teclado[e.key] = false;
});

// Mostra o menu ao iniciar
reiniciarJogo();
