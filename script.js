console.log("welcome to SoftPlay");

let songIndex = 0;
let audioElement = new Audio();
let masterPlay = document.getElementById("masterPlay");
let progressBar = document.getElementById("myProgressBar");
let prevBtn = document.getElementById("prev");
let nextBtn = document.getElementById("next");

let songInfoCover = document.getElementById("songInfoCover");
let songInfoName = document.getElementById("songInfoName");
let songItems = Array.from(document.getElementsByClassName("songItem"));

let songs = [
  {
    songName: "Miffy cafe",
    filePath: "assest/1.mp3",
    coverPath: "assest/Miffy icon.jpg",
  },
  { songName: "Magnetic", filePath: "assest/3.mp3", coverPath: "assest/Magnetic cover.jpg" },
  {
    songName: "whatdoyousee",
    filePath: "assest/whatdoyousee.mp3",
    coverPath: "assest/cover6.jpg",
  },
  { songName: "FAVELA", filePath: "assest/FAVELA.mp3", coverPath: "assest/cover4.jpg" },
  {
    songName: "Sweet Memories",
    filePath: "assest/5.mp3",
    coverPath: "assestcover5.jpg",
  },
  {
    songName: "Don't blame me",
    filePath: "assest/Don't blame me.mp3",
    coverPath: "assest/cover3.jpg",
  },
  { songName: "Overdose", filePath: "assest/Overdose.mp3", coverPath: "assest/cover7.jpg" },
  {
    songName: "Tv",
    filePath: "assest/Tv.mp3",
    coverPath: "cover8.jpg",
  },
  { songName: "Lover Girl", filePath: "assest/Lover Girl.mp3", coverPath: "assest/cover9.jpg" },
];


// ✅ Single loadSong — updates audio + banner + bottom bar
const loadSong = (index) => {
  audioElement.src = songs[index].filePath;
  audioElement.currentTime = 0;
  
  
  songInfoCover.src = songs[index].coverPath;
  songInfoName.innerText = songs[index].songName;
};

const makeAllPlays = () => {
  Array.from(document.getElementsByClassName("songItemPlay")).forEach((el) => {
    el.classList.remove("fa-pause-circle");
    el.classList.add("fa-play-circle");
  });
};

const setMasterPlay = (playing) => {
  if (playing) {
    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");
  } else {
    masterPlay.classList.remove("fa-pause-circle");
    masterPlay.classList.add("fa-play-circle");
  }
};

const highlightPlaying = (index) => {
  makeAllPlays();
  const allPlayBtns = Array.from(
    document.getElementsByClassName("songItemPlay"),
  );
  if (allPlayBtns[index]) {
    allPlayBtns[index].classList.remove("fa-play-circle");
    allPlayBtns[index].classList.add("fa-pause-circle");
  }
};

// Master play/pause
masterPlay.addEventListener("click", () => {
  if (audioElement.paused) {
    if (!audioElement.src || audioElement.src === window.location.href) {
      loadSong(songIndex);
    }
    audioElement.play();
    setMasterPlay(true);
    highlightPlaying(songIndex);
  } else {
    audioElement.pause();
    setMasterPlay(false);
    makeAllPlays();
  }
});

// Progress bar update
audioElement.addEventListener("timeupdate", () => {
  if (audioElement.duration) {
    let progress = (audioElement.currentTime / audioElement.duration) * 100;
    progressBar.value = progress;
  }
});

// Seek
progressBar.addEventListener("input", () => {
  audioElement.currentTime = (progressBar.value / 100) * audioElement.duration;
});

// Auto-next when song ends
audioElement.addEventListener("ended", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songIndex);
  audioElement.play();
  highlightPlaying(songIndex);
  setMasterPlay(true);
});

// Prev button
prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songIndex);
  audioElement.play();
  highlightPlaying(songIndex);
  setMasterPlay(true);
});

// Next button
nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songIndex);
  audioElement.play();
  highlightPlaying(songIndex);
  setMasterPlay(true);
});

// Click any song in playlist
Array.from(document.getElementsByClassName("songItemPlay")).forEach(
  (element, i) => {
    element.addEventListener("click", (e) => {
      songIndex = i;
      loadSong(songIndex);
      audioElement.play();
      highlightPlaying(songIndex);
      setMasterPlay(true);
    });
  },
);

// Load first song on startup
loadSong(songIndex);
