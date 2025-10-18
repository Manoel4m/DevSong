document.addEventListener('DOMContentLoaded', () => {

const artistsData = [
    { name: 'Henrique & Juliano', image: './img/artista-henrique-juliano.jpg'},
    { name: 'Vida Loka', image: './img/album-vida-loka.jpg'},
    { name: 'Gustavo Lima', image: './img/artista-gustavo-limma.jpg'},
    { name: 'Luan Santana', image: './img/artista-luan-santana.jpg'},
    { name: 'Mateus & Kaun', image: './img/artista-mateus-kauan.jpg'},
    { name: 'Zé Neto & Cristiano', image: './img/artista-ze-neto.jpg'}
];

    const albumsData = [
        { name: 'O Céu Explica Tudo (Ao Vivo)', artist: 'Henrique & Juliano', image: './img/artista-henrique-juliano.jpg'},
        { name: 'Nada como um dia após o outro', artist: 'Racionais MCs', image: './img/album-vida-loka.jpg'},
        { name: 'CAJU', artist: 'Liniker', image: './img/album-caju.jpg'},
        { name: 'Escândalo Intimo', artist:'Luísa Sonza', image: './img/album-escandalo.jpg'}

    ];

const artistGrid = document.querySelector('.artists-grid')
const albumsGrid = document.querySelector('.albums-grid')


    artistsData.forEach( artist => {
        const artistCard = document.createElement('div')
        artistCard.classList.add('artist-card')

        artistCard.innerHTML = `
          <img src="${artist.image}" alt="imagem do ${artist.name}">
         <div>
             <h3>${artist.name}</h3>
             <p>artista</p>
          </div>
        `

        artistGrid.appendChild(artistCard)
        

    })

     albumsData.forEach( album => {
        const albumCard = document.createElement('div')
        albumCard.classList.add('album-card')

        albumCard.innerHTML = `
          <img src="${album.image}" alt="imagem do ${album.name}">
          <div>
                <h3>${album.name}</h3>
                <p>${album.artist}</p>
          </div>
        `

        albumsGrid.appendChild(albumCard)
        

    })


})



