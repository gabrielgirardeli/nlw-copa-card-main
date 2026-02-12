// 1. Lista de jogadores (Exemplo com 1 de cada país)
const jogadores = [
  { nome: "Yuri Alberto", selecao: "brasil", foto: "yuri.jpg" },
  { nome: "Cassio", selecao: "brasil", foto: "cassio.jpg" },
  { nome: "Memphis Depay", selecao: "brasil", foto: "patrao.jpg" },
  { nome: "Fagner ", selecao: "brasil", foto: "fagner.jpg" },
 { nome: "Raniele ", selecao: "brasil", foto: "raniele.jpg" },
  { nome: "Edilson Capetinha ", selecao: "brasil", foto: "capetinha.jpg" },
  { nome: "Vampeta ", selecao: "brasil", foto: "vamp.jpg" },
  { nome: "Ronaldo ", selecao: "brasil", foto: "ronaldo.jpg" },
   { nome: "Romario ", selecao: "brasil", foto: "romario.jpg" },
   { nome: "Renato Augusto ", selecao: "brasil", foto: "renato.jpg" },
  // Basta continuar adicionando aqui até ter os 40!

  // 🇦🇷 ARGENTINA
  { nome: "mascherano", selecao: "argentina", foto: "masquerano.jpg" },
  { nome: "Carlos tevez", selecao: "argentina", foto: "carlos.jpg" },
  { nome: "Rodrigo", selecao: "argentina", foto: "rodrigo.jpg" },
  { nome: "Diego Maradona", selecao: "argentina", foto: "diego.jpg" },
  { nome: "Fausto Vera", selecao: "argentina", foto: "vera.jpg" },
  { nome: "Di Maria", selecao: "argentina", foto: "di.jpg" },
  { nome: "dybala", selecao: "argentina", foto: "dibala.jpg" },
  { nome: "Lo celso ", selecao: "argentina", foto: "celso.jpg" },
  { nome: "Messi", selecao: "argentina", foto: "messi.jpg" },
  { nome: "Fabrizio Germán Angileri", selecao: "argentina", foto: "an.jpg" },

  // 🇫🇷 FRANÇA
  { nome: "Kylian Mbappé", selecao: "franca", foto: "am.jpg" },
  { nome: "Antoine Griezmann", selecao: "franca", foto: "gri.jpg" },
  { nome: "Olivier Giroud", selecao: "franca", foto: "gir.jpg" },
  { nome: "Ousmane Dembélé", selecao: "franca", foto: "demb.jpg" },
  { nome: "N'Golo Kanté", selecao: "franca", foto: "kan.jpg" },
  { nome: "Aurélien Tchouaméni", selecao: "franca", foto: "tch.jpg" },
  { nome: "Eduardo Camavinga", selecao: "franca", foto: "cama.jpg" },
  { nome: "Theo Hernández", selecao: "franca", foto: "teo.jpg" },
  { nome: "Dayot Upamecano", selecao: "franca", foto: "upa.jpg" },
  { nome: "Mike Maignan", selecao: "franca", foto: "manha.jpg" },

  // ALEMANHA
  { nome: "Thomas Müller", selecao: "alemanha", foto: "thomas.jpg" },
  { nome: "Manuel Neuer", selecao: "alemanha", foto: "neu.jpg" },
  { nome: "Joshua Kimmich", selecao: "alemanha", foto: "kim.jpg" },
  { nome: "Ilkay Gündogan", selecao: "alemanha", foto: "gun.jpg" },
  { nome: "Jamal Musiala", selecao: "alemanha", foto: "musi.jpg" },
  { nome: "Leroy Sané", selecao: "alemanha", foto: "sen.jpg" },
  { nome: "Kai Havertz", selecao: "alemanha", foto: "kai.jpg" },
  { nome: "Antonio Rüdiger", selecao: "alemanha", foto: "rudi.jpg" },
  { nome: "Florian Wirtz", selecao: "alemanha", foto: "flo.jpg" },
  { nome: "Niclas Füllkrug", selecao: "alemanha", foto: "fuu.jpg" }

  
];







// 2. Selecionar o container no HTML
const container = document.querySelector("#cards-container");

// 3. Função para desenhar os cards na tela
function carregarCards() {
  container.innerHTML = jogadores.map(jogador => `
    <div class="card ${jogador.selecao}" onclick="changeCard(event)">
      <img src="./assets/${jogador.foto}" alt="Foto de ${jogador.nome}" />
      <div class="info">
        <h1>${jogador.nome}</h1>
        <p>Jogador de Futebol</p>
      </div>
    </div>
  `).join("");
}

// 4. Sua função de trocar o fundo (que você já tinha)
let isIgnite = false;
function changeCard(event) {
  const card = event.currentTarget;
  const bg = isIgnite ? "explorer" : "ignite";
  isIgnite = !isIgnite;
  card.style.backgroundImage = `url(./assets/bg-${bg}.svg)`;
}

// Executar a função para os cards aparecerem assim que o site abrir
carregarCards();
