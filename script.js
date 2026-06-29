const animes = [
  {
    titulo: "Attack on Titan",
    imagen: "<https://placehold.co/280x400/e94560/ffffff?text=Attack+on+Titan>",
    genero: "Acción",
    rating: 9.0,
    sinopsis: "La humanidad sobrevive dentro de enormes murallas que los protegen de los Titanes."
  },
];

function crearCard(anime) {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${anime.imagen}" alt="${anime.titulo}">
    <div class="card-info">
      <span class="genero">${anime.genero}</span>
      <h2>${anime.titulo}</h2>
      <p>${anime.sinopsis}</p>
      <span class="rating">★ ${anime.rating}</span>
    </div>
  `;

  return card;
}

function renderGrilla(lista) {
  const grilla = document.querySelector("#grilla");
  const contador = document.querySelector("#contador");

  grilla.innerHTML = "";

  lista.forEach(function (anime) {
    const card = crearCard(anime);
    grilla.appendChild(card);
  });

  contador.textContent = lista.length + " animes encontrados";
}

function buscar(lista, termino) {
  return lista.filter(function(anime) {
    return anime.titulo.toLowerCase().includes(termino.toLowerCase());
  });
}

function filtrarPorGenero(lista, genero) {
  if (genero === "") return lista;

  return lista.filter(function(anime) {
    return anime.genero === genero;
  });
}

function buscarYFiltrar() {
  const termino = document.querySelector("#busqueda").value;
  const genero = document.querySelector("#genero").value;

  let resultado = buscar(animes, termino);
  resultado = filtrarPorGenero(resultado, genero);

  renderGrilla(resultado);
}

document.querySelector("#busqueda").addEventListener("input", buscarYFiltrar);
document.querySelector("#genero").addEventListener("change", buscarYFiltrar);

renderGrilla(animes);