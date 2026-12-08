// Variáveis da Bolinha
let xBolinha = 300;
let yBolinha = 200;
let diametro = 19;
let raio = diametro / 2;

// Variáveis para a Velocidade da Bolinha
let velocidadeXBolinha = 6;
let velocidadeYBolinha = 6;

// Variáveis para a Raquete
let xRaquete = 5;
let yRaquete = 150;
let raqueteComprimento = 10;
let raqueteAltura = 50;

let colidiu = false;

// Variáveis para a Raquete do Oponente
let xRaqueteOponente = 585;
let yRaqueteOponente = 150;
let velocidadeYOponente;

// Placar do jogo
let meusPontos = 0;
let pontosDoOponente = 0;

// Funções

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(0);
  mostrarBolinha();
  movimentarBolinha();
  verificacaoBorda();
  mostrarRaquete();
  movimentaMinhaRaquete();
  //verificacaoRaquete();
  colisaoMinhaRaqueteBiblioteca();
  mostrarRaqueteOponente();
  movimentaRaqueteOponente();
  colisaoRaqueteOponenteBiblioteca();
  incluiPlacar();
  marcaPonto();
  bolinhaNaoFicaPresa();
}

function mostrarBolinha(){
  circle(xBolinha, yBolinha, diametro);
}

function movimentarBolinha(){
  xBolinha += velocidadeXBolinha;
  yBolinha += velocidadeYBolinha;
}

function verificacaoBorda(){
  if (xBolinha + raio > width || xBolinha - raio < 0){
    velocidadeXBolinha *= -1
  }
  if (yBolinha + raio > height || yBolinha - raio < 0){
    velocidadeYBolinha *= -1
  }
}

function mostrarRaquete(){
  rect(xRaquete, yRaquete, raqueteComprimento, raqueteAltura);
}

function mostrarRaqueteOponente(){
  rect(xRaqueteOponente, yRaqueteOponente, raqueteComprimento, raqueteAltura);
}

function movimentaMinhaRaquete(){
  if (keyIsDown(UP_ARROW)){
    yRaquete -= 10;
  }
  if (keyIsDown(DOWN_ARROW)){
    yRaquete += 10;
  }
  // Limitar as bordas superior e inferior para que a raquete nao desapareça
  yRaquete = constrain(yRaquete, 5, 310);
  
}

function verificacaoRaquete(){
  if (xBolinha - raio < xRaquete + raqueteComprimento && yBolinha - raio < yRaquete + raqueteAltura && yBolinha + raio > yRaquete){
    velocidadeXBolinha *= -1;
 }
}

function colisaoMinhaRaqueteBiblioteca(){
  colidiu = collideRectCircle(xRaquete, yRaquete, raqueteComprimento, raqueteAltura, xBolinha, yBolinha, raio);
  if (colidiu){
    velocidadeXBolinha *= -1;
  } 
}

function colisaoRaqueteOponenteBiblioteca(){
  colidiu = collideRectCircle(xRaqueteOponente, yRaqueteOponente, raqueteComprimento, raqueteAltura, xBolinha, yBolinha, raio);
  if (colidiu){
    velocidadeXBolinha *= -1;
  } 
}

function movimentaRaqueteOponente(){
  if (keyIsDown("w")){
    yRaqueteOponente -= 10;
  }
  if (keyIsDown("s")){
    yRaqueteOponente += 10;
  }
  yRaqueteOponente = constrain(yRaqueteOponente, 5, 310);
}

function incluiPlacar(){
  stroke(255);
  textAlign(CENTER);
  textSize(16);
  fill(color(255, 140, 0));
  rect(150, 10, 40, 30, 10);
  fill(255);
  text(meusPontos, 170, 30);
  fill(color(255, 140, 0));
  rect(450, 10, 40, 30, 10);
  fill(255);
  text(pontosDoOponente, 470, 30);
}

function marcaPonto(){
  if (xBolinha > 590){
    meusPontos += 1;
  }
  if (xBolinha < 10){
    pontosDoOponente += 1;
  }
}

function bolinhaNaoFicaPresa(){
  if (xBolinha - raio < 0){
    xBolinha = 23;
  }
  if (xBolinha + raio > 595){
    xBolinha = 590;
  }
}