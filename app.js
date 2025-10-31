// Array de objetos com as músicas
const musicas = [
    {
        titulo: "Monster",
        artista: "Skillet",
        capaUrl: "https://i.scdn.co/image/ab67616d0000b27389f8d16ffe15fccfa0a7e31d",
        audioUrl: "#"
    },
    {
        titulo: "Animal I Have Become",
        artista: "Three Days Grace",
        capaUrl: "https://i.scdn.co/image/ab67616d0000b273fa4c18fdbd1bf1a39b7b794f",
        audioUrl: "#"
    },
    {
        titulo: "In The End",
        artista: "Linkin Park",
        capaUrl: "https://cdn-images.dzcdn.net/images/cover/033a271b5ec10842c287827c39244fb5/1900x1900-000000-80-0-0.jpg",
        audioUrl: "https://www.youtube.com/watch?v=eVTXPUF4Oz4&list=RDijfyDW5Uj-E&index=2"
    },
    {
        titulo: "Numb",
        artista: "Linkin Park",
        capaUrl: "https://upload.wikimedia.org/wikipedia/pt/b/b9/Linkin_Park_-_Numb_CD_cover.jpg",
        audioUrl: "#"
    },
    {
        titulo: "Breaking The Habit",
        artista: "Linkin Park",
        capaUrl: "https://upload.wikimedia.org/wikipedia/pt/e/ec/Linkin_park_breaking_the_habit.png",
        audioUrl: "#"
    },
    {
        titulo: "Smells Like Teen Spirit",
        artista: "Nirvana",
        capaUrl: "https://i1.sndcdn.com/artworks-2fReKzWR7mCHC8Ff-zFCnsw-t1080x1080.jpg",
        audioUrl: "#"
    }
];

// Player global
const audioPlayer = new Audio();
let currentIndex = null;
const playButtons = [];

function updatePlayerInfo(text) {
    const info = document.getElementById('player-info');
    if (info) info.textContent = text;
}

function updateButtons() {
    playButtons.forEach((btn, idx) => {
        if (idx === currentIndex && !audioPlayer.paused) btn.textContent = 'Pausar';
        else btn.textContent = 'Tocar';
    });
}

function togglePlay(index) {
    const musica = musicas[index];
    if (!musica.audioUrl || musica.audioUrl === '#') {
        updatePlayerInfo('Áudio não disponível para: ' + musica.titulo);
        return;
    }

    if (currentIndex === index && !audioPlayer.paused) {
        audioPlayer.pause();
        updatePlayerInfo('Pausado: ' + musica.titulo);
    } else {
        if (currentIndex !== index) {
            audioPlayer.src = musica.audioUrl;
            currentIndex = index;
        }
        audioPlayer.play().then(() => {
            updatePlayerInfo('Tocando: ' + musica.titulo + ' — ' + musica.artista);
            updateButtons();
        }).catch(err => {
            updatePlayerInfo('Erro ao tocar: ' + err.message);
        });
    }
    updateButtons();
}

// Renderização dos cards
function renderizarMusicas() {
    const listaDeMusicas = document.getElementById('lista-de-musicas');
    listaDeMusicas.innerHTML = '';

    musicas.forEach((musica, index) => {
        const musicaCard = document.createElement('div');
        musicaCard.className = 'musica-card';

        // Só adiciona a imagem se houver uma capa válida
        if (musica.capaUrl && musica.capaUrl !== '#') {
            const img = document.createElement('img');
            img.src = musica.capaUrl;
            img.alt = `Capa de ${musica.titulo}`;
            musicaCard.appendChild(img);
        }

        const titulo = document.createElement('h3');
        titulo.textContent = musica.titulo;

        const artista = document.createElement('p');
        artista.textContent = musica.artista;

        const btn = document.createElement('button');
        btn.className = 'play-btn';
        btn.textContent = 'Tocar';
        btn.addEventListener('click', () => togglePlay(index));

        playButtons.push(btn);

        musicaCard.appendChild(titulo);
        musicaCard.appendChild(artista);
        musicaCard.appendChild(btn);

        listaDeMusicas.appendChild(musicaCard);
    });
}

// Atualiza botões quando o estado do audio muda
audioPlayer.addEventListener('play', updateButtons);
audioPlayer.addEventListener('pause', updateButtons);
audioPlayer.addEventListener('ended', () => {
    updatePlayerInfo('Parado');
    currentIndex = null;
    updateButtons();
});

// Executar a função quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    renderizarMusicas();
    updatePlayerInfo('Pronto. Selecione uma música para tocar.');
});