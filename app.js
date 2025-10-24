// Array de objetos com as músicas
const musicas = [
    {
        titulo: "Monster",
        artista: "Skillet",
        capaUrl: "#"
    },
    {
        titulo: "Animal I Have Become",
        artista: "Three Days Grace",
        capaUrl: "#"
    },
    {
        titulo: "In The End",
        artista: "Linkin Park",
        capaUrl: "#"
    },
    {
        titulo: "Numb",
        artista: "Linkin Park",
        capaUrl: "#"
    },
    {
        titulo: "Breaking The Habit",
        artista: "Linkin Park",
        capaUrl: "#"
    }
];

// Função para renderizar os cards de música
function renderizarMusicas() {
    const listaDeMusicas = document.getElementById('lista-de-musicas');
    
    musicas.forEach(musica => {
        const musicaCard = document.createElement('div');
        musicaCard.className = 'musica-card';
        
        musicaCard.innerHTML = `
            <img src="${musica.capaUrl}" alt="Capa de ${musica.titulo}">
            <h3>${musica.titulo}</h3>
            <p>${musica.artista}</p>
        `;
        
        listaDeMusicas.appendChild(musicaCard);
    });
}

// Executar a função quando a página carregar
document.addEventListener('DOMContentLoaded', renderizarMusicas);