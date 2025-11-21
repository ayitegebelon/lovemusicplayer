// Select DOM elements
const name1Input = document.getElementById('name1');
const name2Input = document.getElementById('name2');
const submitNamesBtn = document.getElementById('submitNames');
const coupleNamesDiv = document.getElementById('coupleNames');
const initialsDiv = document.getElementById('initials');
const loveMessageText = document.getElementById('loveMessageText');

const moreHeartsBtn = document.getElementById('moreHearts');
const changeColorsBtn = document.getElementById('changeColors');
const pulseEffectBtn = document.getElementById('pulseEffect');

const particlesContainer = document.getElementById('particles');
const floatingHeartsContainer = document.getElementById('floatingHearts');

// Music Player Elements
const fileInput = document.getElementById('fileInput');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const stopBtn = document.getElementById('stopBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const volumeSlider = document.getElementById('volumeSlider');
const trackName = document.getElementById('trackName');
const fileInfo = document.getElementById('fileInfo');
const progressContainer = document.getElementById('progressContainer');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const visualizer = document.getElementById('visualizer');

let audio = new Audio();
let songList = [];
let currentSongIndex = 0;
let audioContext, analyser, dataArray, bufferLength;

// Update names & initials
submitNamesBtn.addEventListener('click', () => {
    const name1 = name1Input.value.trim() || "A";
    const name2 = name2Input.value.trim() || "B";

    const initials = `${name1.charAt(0).toUpperCase()}/${name2.charAt(0).toUpperCase()}`;
    initialsDiv.textContent = initials;

    coupleNamesDiv.innerHTML = `
        <span class="name">${name1}</span>
        <span style="font-size: 2rem;">❤️</span>
        <span class="name">${name2}</span>
    `;

    loveMessageText.textContent = `${name1} and ${name2}, your love radiates like the stars in a cosmic galaxy.`;
});

// Create floating particles
function createParticles() {
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.animationDuration = `${15 + Math.random() * 20}s`;
        particle.style.opacity = Math.random();

        particlesContainer.appendChild(particle);
    }
}
createParticles();

// Create floating hearts
function createFloatingHearts() {
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = "❤️";

        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.animationDuration = `${10 + Math.random() * 15}s`;
        heart.style.opacity = Math.random();

        floatingHeartsContainer.appendChild(heart);
    }
}
createFloatingHearts();

// Buttons: More Hearts
moreHeartsBtn.addEventListener('click', () => {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = "💖";

    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.animationDuration = `${8 + Math.random() * 12}s`;

    floatingHeartsContainer.appendChild(heart);
});

// Buttons: Color Change
changeColorsBtn.addEventListener('click', () => {
    document.documentElement.style.setProperty('--primary-color', getRandomColor());
    document.documentElement.style.setProperty('--secondary-color', getRandomColor());
    document.documentElement.style.setProperty('--accent-color', getRandomColor());
});

// Get Random Color
function getRandomColor() {
    return `hsl(${Math.random() * 360}, 80%, 60%)`;
}

// Pulse Effect
pulseEffectBtn.addEventListener('click', () => {
    const heart = document.querySelector('.heart');
    if (!heart) return;

    heart.style.animation = 'none';
    void heart.offsetWidth;
    heart.style.animation = 'heartbeat 1.8s ease-in-out infinite';
});

// MUSIC PLAYER LOGIC
fileInput.addEventListener('change', (event) => {
    const files = Array.from(event.target.files);

    if (files.length === 0) return;

    songList = files;
    currentSongIndex = 0;

    loadSong(songList[currentSongIndex]);
    enableControls();
});

function loadSong(file) {
    const url = URL.createObjectURL(file);
    audio.src = url;
    audio.load();

    trackName.textContent = file.name;
    fileInfo.textContent = "Playing your uploaded love music 🎶";

    initVisualizer();
}

function enableControls() {
    playBtn.disabled = false;
    pauseBtn.disabled = false;
    stopBtn.disabled = false;
}

playBtn.addEventListener('click', () => audio.play());
pauseBtn.addEventListener('click', () => audio.pause());
stopBtn.addEventListener('click', () => {
    audio.pause();
    audio.currentTime = 0;
});

// Update Progress Bar
audio.addEventListener('timeupdate', () => {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = `${progress}%`;

    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
});

progressContainer.addEventListener('click', (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    audio.currentTime = (clickX / width) * duration;
});

// Format time
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Volume Control
volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value;
});

// NEXT / PREV
nextBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex + 1) % songList.length;
    loadSong(songList[currentSongIndex]);
    audio.play();
});

prevBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex - 1 + songList.length) % songList.length;
    loadSong(songList[currentSongIndex]);
    audio.play();
});

// Visualizer
function initVisualizer() {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const source = audioContext.createMediaElementSource(audio);

    analyser = audioContext.createAnalyser();
    analyser.fftSize = 64;

    bufferLength = analyser.frequencyBinCount;
    dataArray = new Uint8Array(bufferLength);

    source.connect(analyser);
    analyser.connect(audioContext.destination);

    visualizer.innerHTML = "";
    for (let i = 0; i < 20; i++) {
        const bar = document.createElement('div');
        bar.classList.add('bar');
        bar.style.height = "10px";
        visualizer.appendChild(bar);
    }

    visualize();
}

function visualize() {
    requestAnimationFrame(visualize);

    analyser.getByteFrequencyData(dataArray);
    const bars = document.querySelectorAll('.bar');

    bars.forEach((bar, index) => {
        const value = dataArray[index] || 0;
        bar.style.height = `${value / 2}px`;
    });
}
