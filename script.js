const animes = [
  {
    titulo: "Attack on Titan",
    imagen: "img/Attack-on-Titan.jpg",
    genero: "Acción",
    rating: 9.0,
    sinopsis:
      "La humanidad sobrevive dentro de enormes murallas que los protegen de los Titanes.",
  },
  {
    titulo: "Gachiakuta",
    imagen: "img/Gachiakuta .jpg",
    genero: "Acción",
    rating: 8.14,
    sinopsis:
      "Rudo es arrojado a un inmenso basurero, donde lucha por sobrevivir y descubrir la verdad sobre el mundo que lo condenó.",
  },
  {
    titulo: "Kaijuu 8-gou",
    imagen: "img/Kaiju-no8.jpg",
    genero: "Ciencia ficción",
    rating: 8.2,
    sinopsis:
      "Kafka Hibino obtiene el poder de transformarse en un kaiju, y decide usarlo para defender a la humanidad.",
  },
  {
    titulo: "Bungo Stray Dogs",
    imagen: "img/Bungo-Stray-Dogs.jpg",
    genero: "Acción",
    rating: 7.81,
    sinopsis:
      "Un grupo de detectives con habilidades sobrenaturales se encargan de casos que la policia no puede encargarse, enfrentando peligrosas organizaciones.",
  },
  {
    titulo: "Tongari Boushi no Atelier",
    imagen: "img/Witch-hat-atelier.jpg",
    genero: "Fantasía",
    rating: 8.68,
    sinopsis:
      "Coco, una niña fascinada por la magia, inicia un viaje para convertirse en hechicera tras descubrir un gran secreto.",
  },
  {
    titulo: "Caballeros del Zodiaco",
    imagen: "img/Caballeros-del-Zodiaco.jpg",
    genero: "Acción",
    rating: 7.76,
    sinopsis:
      "Cinco jóvenes guerreros protegen a la diosa Atenea enfrentando enemigos con el poder de las constelaciones.",
  },
  {
    titulo: "Boku no Hero",
    imagen: "img/My-Hero-Academia.jpg",
    genero: "Acción",
    rating: 7.84,
    sinopsis:
      "Izuku Midoriya sueña con ser un  y recibe la oportunidad de lechar por ese objetivo en una prestigiosa academia.",
  },
  {
    titulo: "Kimi ni Todoke",
    imagen: "img/Kimi-ni-Todoke.jpg",
    genero: "Romance",
    rating: 8.43,
    sinopsis:
      "Sawako, una estudiante muy tímida, comienza a hacer amigos y descubre el amor gracias a Kazehaya.",
  },
  {
    titulo: "Digimon",
    imagen: "img/Digimon.jpg",
    genero: "Aventura",
    rating: 7.78,
    sinopsis:
      "Un grupo de niños viaja al Mundo Digital y une fuerzas con los Digimon para salvar ambos mundos.",
  },
  {
    titulo: "Pokemón",
    imagen: "img/Pokemon .jpg",
    genero: "Aventura",
    rating: 7.39,
    sinopsis:
      "Ash Ketchum recorre distintas regiones capturando Pokémones, enfrentando entrenadores y persiguiendo su sueño de ser Maestro Pokémon.",
  },
  {
    titulo: "Mo da zu shi",
    imagen: "img/Mo-dao-zu-shi.jpg",
    genero: "Fantasía",
    rating: 8.8,
    sinopsis:
      "Wei Wuxian regresa a la vida y, junto a Lan Wangji, investiga una serie de misterios relacionados a su turbulento pasado.",
  },
  {
    titulo: "Nana",
    imagen: "img/Nana.jpg",
    genero: "Romance",
    rating: 8.65,
    sinopsis:
      "Dos jóvenes llamadas Nana, con personalidades y sueños distintos, se conocen por casualidad y desarollan una profunda amistad.",
  },
  {
    titulo: "Astro boy",
    imagen: "img/Astro-boy.jpg",
    genero: "Ciencia ficción",
    rating: 7.5,
    sinopsis:
      "Un niño robot con poderes increíbles lucha por proteger a la humanidad mientras busca su lugar entre humanos y máquinas.",
  },
  {
    titulo: "Naruto",
    imagen: "img/Naruto.jpg",
    genero: "Acción",
    rating: 8.0,
    sinopsis:
      "Naruto Uzumaki sueña con convertirse en Hokage mientras supera desafíos y protege a sus amigos y su aldea.",
  },
  {
    titulo: "Candy Candy",
    imagen: "img/Candy.jpg",
    genero: "Romance",
    rating: 8.0,
    sinopsis:
      "Candy es una joven huérfana que enfrenta alegrías y dificultades mientras busca el amor, la felicidad y su propio camino.",
  },
  {
    titulo: "Sk8 the Infinity",
    imagen: "img/Sk-the-Infinity.jpg",
    genero: "Deportes",
    rating: 7.84,
    sinopsis:
      " Reki introduce a Langa al mundo de las carreras clandestinas de skate, donde ambos vivirán emocionantes competencias.",
  },
  {
    titulo: "Sailor Moon",
    imagen: "img/Sailor-Moon.jpg",
    genero: "Fantasía",
    rating: 7.74,
    sinopsis:
      "Usagi Tsukino descubre que es una guerrera mágica destinanda a proteger la Tierra junto a las Sailor Guardians.",
  },
  {
    titulo: "Tian Guan Cifu",
    imagen: "img/Tian-Guan-Cifu.jpg",
    genero: "Fantasía",
    rating: 8.7,
    sinopsis:
      "Xie Lian, un príncipe convertido en dios, emprende nuevas misiones y conoce al enigmático Hua Cheng, quien cambiará su destino.",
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

  card.addEventListener("click", function () {
    alert("Anime: " + anime.titulo + "\nRating: ★ " + anime.rating);
  });

  return card;
}

function renderGrilla(lista) {
  const grilla = document.querySelector("#grilla");
  const contador = document.querySelector("#contador");

  grilla.innerHTML = "";

  if (lista.length === 0) {
    grilla.innerHTML = "<p>No se encontraron resultados.</p>";
    contador.textContent = "0 animes encontrados.";
    return;
  }

  lista.forEach(function (anime) {
    const card = crearCard(anime);
    grilla.appendChild(card);
  });

  contador.textContent = lista.length + " animes encontrados";
}

function buscar(lista, termino) {
  return lista.filter(function (anime) {
    return anime.titulo.toLowerCase().includes(termino.toLowerCase());
  });
}

function filtrarPorGenero(lista, genero) {
  if (genero === "") return lista;

  return lista.filter(function (anime) {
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

const botonLimpiar = document.querySelector("#limpiar");

botonLimpiar.addEventListener("click", function () {
  document.querySelector("#busqueda").value = "";

  document.querySelector("#genero").value = "";

  renderGrilla(animes);
});
