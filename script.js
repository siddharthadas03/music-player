const songs = [
  {
    title: "I'm a Mess",
    artist: "Bebe Rexha",
    src: "songs/im-a-mess.mp3",
    cover: "images/song-img/I'm a Mess.jpg",
  },
  {
    title: "Blank Space",
    artist: "Taylor Swift",
    src: "songs/blank-space.mp3",
    cover: "images/song-img/blank space.jpg",
  },
  {
    title: "Call Me By Your Name",
    artist: "Lil Nas X",
    src: "songs/call-me-by-your-name.mp3",
    cover: "images/song-img/Call Me By Your Name.jpg",
  },
  {
    title: "Closer",
    artist: "Chainsmokers",
    src: "songs/closer.mp3",
    cover: "images/song-img/closer.jpg",
  },
];

let currentSongIndex = 0;
let isPlaying = false;

const audio = new Audio();

const playBtn = document.querySelector(".fa-play");
const nextBtn = document.querySelector(".fa-forward-step");
const prevBtn = document.querySelector(".fa-backward-step");

const footerImg = document.querySelector(".footer-img img");
const footerTitle = document.querySelector(".font-mid");
const footerArtist = document.querySelector(".play-song-info p");

const playlistItems = document.querySelectorAll(".playlist-item");

function setActive(index) {
  playlistItems.forEach((i) => i.classList.remove("active"));
  if (playlistItems[index]) {
    playlistItems[index].classList.add("active");
  }
}

function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.classList.replace("fa-play", "fa-pause");
  playBtn.classList.add("playing");
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.classList.replace("fa-pause", "fa-play");
  playBtn.classList.remove("playing");
}

playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

nextBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(currentSongIndex);
  playSong();
});

prevBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(currentSongIndex);
  playSong();
});

playlistItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentSongIndex = index;
    loadSong(currentSongIndex);
    playSong();
  });
});

loadSong(currentSongIndex);
