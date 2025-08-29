const songs = [
  {
    title: "Fakira",
    artist: "Sanam",
    src: "song/1.mp3",
    cover: "song1.png"
  },
  {
    title: "Likhe jo khat tujhe",
    artist: "Sanam",
    src: "song/2.mp3",
    cover: "song2.png"
  },
  {
    title: "Tarif karo main",
    artist: "Sanam",
    src: "song/3.mp3",
    cover: "song3.png"
  },
  {
    title: "Jeene laga hoon",
    artist: "Atif Asalam",
    src: "song/4.mp3",
    cover: "song4.png"
  },
  {
    title: "Baarish",
    artist: "Arijit Singh",
    src: "song/5.mp3",
    cover: "song5.png"
  },
  {
    title: "Zara zara",
    artist: "Omkar Singh",
    src: "song/6.mp3",
    cover: "song6.png"
  }
];

let currentIndex = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("song-title");
const artist = document.getElementById("song-artist");
const cover = document.getElementById("cover");
const playlist = document.getElementById("playlist");

function loadSong(index, autoplay = false) {
  const song = songs[index];
  title.textContent = song.title;
  artist.textContent = song.artist;
  cover.src = song.cover;
  audio.src = song.src;

  if (autoplay) {
    audio.play();
  }
}

function nextSong() {
  const isPlaying = !audio.paused;
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex, isPlaying);
}

function prevSong() {
  const isPlaying = !audio.paused;
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex, isPlaying);
}

// Build playlist dynamically
songs.forEach((song, i) => {
  const li = document.createElement("li");
  li.textContent = `${song.title} - ${song.artist}`;
  li.onclick = () => {
    currentIndex = i;
    loadSong(currentIndex, true);
  };
  playlist.appendChild(li);
});

// Load initial song
loadSong(currentIndex);