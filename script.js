/* SECTION SWITCH + ACTIVE MENU */

function showSection(section, element) {

    const sections = ["home", "playlists", "singers", "friends", "reels"];

    sections.forEach(id => {
        document.getElementById(id).classList.add("hidden");
    });

    document.getElementById(section).classList.remove("hidden");

    /* sidebar highlight */

    document.querySelectorAll("#menu li").forEach(li => {
        li.classList.remove("active");
    });

    if (element) element.classList.add("active");

}


/* MUSIC DATA */

const musicData = {
    "trending": [
        { title: "Tum Hi Ho", artist: "Arijit Singh", url: "tum hi ho.mpeg" },
        { title: "Sunn Raha Hai", artist: "Shreya Ghoshal", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
        { title: "Srivalli", artist: "Sid Sriram", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
    ],
    "telugu": [
        { title: "Srivalli", artist: "Sid Sriram", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
        { title: "Oo Antava", artist: "Indravathi Chauhan", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
        { title: "Butta Bomma", artist: "Armaan Malik", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" }
    ],
    "hindi": [
        { title: "Tum Hi Ho", artist: "Arijit Singh", url: "tum hi ho.mpeg" },
        { title: "Kesariya", artist: "Arijit Singh", url: "kesariya.mpeg" },
        { title: "Raataan Lambiyan", artist: "Jubin Nautiyal", url: "raataan lambiyan.mpeg" }
    ],
    "arijit": [
        { title: "Tum Hi Ho", artist: "Arijit Singh", url: "tum hi ho.mpeg" },
        { title: "Kesariya", artist: "Arijit Singh", url: "kesariya.mpeg" }
    ],
    "shreya": [
        { title: "Sunn Raha Hai", artist: "Shreya Ghoshal", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" },
        { title: "Saibo", artist: "Shreya Ghoshal", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3" }
    ],
    "sid": [
        { title: "Srivalli", artist: "Sid Sriram", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3" },
        { title: "Samajavaragamana", artist: "Sid Sriram", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3" }
    ],
    "90s": [
        { title: "90s Gold", artist: "Various", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
        { title: "Classic Love", artist: "Various", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" }
    ],
    "romantic": [
        { title: "Love Melodies", artist: "Arijit Singh", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
        { title: "Sweet Harmony", artist: "Shreya Ghoshal", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" }
    ],
    "workout": [
        { title: "Power Pump", artist: "Various", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
        { title: "Fast Lane", artist: "Various", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" }
    ],
    "party": [
        { title: "Tonight's Night", artist: "Various", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
        { title: "Dance Floor", artist: "Various", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" }
    ]
};

let currentPlaylist = musicData["trending"];
let currentIdx = 0;

const audio = document.getElementById("audio");
const nowPlaying = document.getElementById("nowPlaying");
const playPauseBtn = document.getElementById("playPauseBtn");

audio.onerror = function () {
    alert("Sorry, the audio file could not be loaded. Please check your internet connection or try another song.");
    playPauseBtn.innerText = "▶";
};

function playSong(idx, category = null) {
    if (category) {
        currentPlaylist = musicData[category];
    }
    currentIdx = idx;
    const song = currentPlaylist[currentIdx];

    audio.src = song.url;
    audio.play();

    nowPlaying.innerText = `Playing: ${song.title} - ${song.artist}`;
    playPauseBtn.innerText = "⏸";
}

function showCategorySongs(category, title) {
    const container = document.getElementById("categorySongs");
    const categoryTitle = document.getElementById("categoryTitle");
    const songList = document.getElementById("songList");

    categoryTitle.innerText = title;
    songList.innerHTML = "";

    const songs = musicData[category] || [];

    songs.forEach((song, index) => {
        const row = document.createElement("div");
        row.className = "song-row";
        row.onclick = () => playSong(index, category);
        row.innerHTML = `
            <div class="song-info">
                <span class="song-num">${index + 1}</span>
                <span class="song-name">${song.title}</span>
                <span class="song-artist">${song.artist}</span>
            </div>
            <span class="play-icon">▶</span>
        `;
        songList.appendChild(row);
    });

    showSection('categorySongs');
}

function togglePlay() {
    if (audio.src === "") {
        playSong(0, "trending");
        return;
    }
    if (audio.paused) {
        audio.play();
        playPauseBtn.innerText = "⏸";
    } else {
        audio.pause();
        playPauseBtn.innerText = "▶";
    }
}

function nextSong() {
    currentIdx++;
    if (currentIdx >= currentPlaylist.length) currentIdx = 0;
    playSong(currentIdx);
}

function prevSong() {
    currentIdx--;
    if (currentIdx < 0) currentIdx = currentPlaylist.length - 1;
    playSong(currentIdx);
}


/* FRIENDS */

function addFriend() {

    let name = document.getElementById("friendName").value;

    if (name === "") return;

    let li = document.createElement("li");
    li.innerText = name;
    li.style.padding = "10px";
    li.style.borderBottom = "1px solid #222";

    document.getElementById("friendList").appendChild(li);

    document.getElementById("friendName").value = "";

}

function syncMusic() {
    const status = document.getElementById("syncStatus");
    const btn = document.getElementById("syncBtn");
    const friendList = document.getElementById("friendList");
    const friends = friendList.querySelectorAll("li");

    if (friends.length === 0) {
        alert("Add some friends first to sync music!");
        return;
    }

    if (status.classList.contains("hidden")) {
        status.classList.remove("hidden");
        // Pick the last added friend for the sync message
        const latestFriend = friends[friends.length - 1].innerText;
        status.querySelector("p").innerHTML = `Syncing with <strong>${latestFriend}</strong>... 🎧`;

        btn.innerText = "⏹ Stop Syncing";
        btn.style.background = "#ff4444";
    } else {
        status.classList.add("hidden");
        btn.innerText = "🎵 Sync Music";
        btn.style.background = "linear-gradient(45deg, #1db954, #1ed760)";
    }
}


/* LIKE */

function likeReel(btn) {

    let span = btn.querySelector("span");

    span.innerText = parseInt(span.innerText) + 1;

}


/* BOOKMARK */

function bookmarkReel(btn) {
    btn.classList.toggle("saved");
}


/* COMMENT SYSTEM */

let activeReelSrc = "";
const reelComments = {};

function commentReel(btn) {
    const reel = btn.closest('.reel');
    const video = reel.querySelector('video');
    activeReelSrc = video.getAttribute('src'); // Use getAttribute to get original path

    document.getElementById('commentModal').classList.remove('hidden');
    renderComments();
}

function closeComments() {
    document.getElementById('commentModal').classList.add('hidden');
}

function renderComments() {
    const list = document.getElementById('commentList');
    list.innerHTML = "";

    const comments = reelComments[activeReelSrc] || [];
    if (comments.length === 0) {
        list.innerHTML = "<div style='text-align:center; color:#555; padding-top:20px;'>No comments yet<br>Be the first to share your thoughts!</div>";
        return;
    }

    comments.forEach(c => {
        const div = document.createElement('div');
        div.className = "comment";
        div.innerHTML = `<p>${c.text}</p><span>${c.time}</span>`;
        list.appendChild(div);
    });
}

function postComment() {
    const field = document.getElementById('commentField');
    const text = field.value.trim();
    if (!text) return;

    if (!reelComments[activeReelSrc]) reelComments[activeReelSrc] = [];

    reelComments[activeReelSrc].unshift({
        text: text,
        time: "Just now"
    });

    field.value = "";
    renderComments();
}


/* SHARE */

function shareReel() {

    navigator.clipboard.writeText(window.location.href);

    alert("Reel link copied!");

}


/* DOUBLE TAP LIKE */

document.addEventListener("click", function (e) {

    if (e.target.closest(".reel")) {

        let reel = e.target.closest(".reel");

        let heart = reel.querySelector(".heart");

        heart.classList.add("show");

        setTimeout(() => {

            heart.classList.remove("show");

        }, 500);

    }

});


/* AUTO PLAY REELS + VIEW COUNTER */

const reels = document.querySelectorAll(".reel video");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.play();

            let viewText = entry.target.parentElement.querySelector(".views");

            let views = parseInt(viewText.innerText.replace(/\D/g, '')) || 0;

            views++;

            viewText.innerText = "👁 " + views;

        } else {

            entry.target.pause();

        }

    });

}, { threshold: 0.6 });

reels.forEach(video => observer.observe(video));


/* UPLOAD REELS */

document.getElementById("uploadReel").addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const url = URL.createObjectURL(file);

    const reel = document.createElement("div");
    reel.className = "reel";

    reel.innerHTML = `
<video src="${url}" muted loop></video>
<div class="heart">❤️</div>
<div class="views">👁 0</div>

<div class="reelActions">
<button onclick="likeReel(this)">❤️ <span>0</span></button>
<button onclick="commentReel()">💬</button>
<button onclick="shareReel()">📤</button>
<button onclick="bookmarkReel(this)">🔖</button>
</div>
`;

    document.getElementById("reelsFeed").appendChild(reel);

});