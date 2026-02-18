const addBtn = document.getElementById("addBtn");
const input = document.getElementById("youtubeLink");
const dropZone = document.getElementById("dropZone");
const vinyl = document.getElementById("vinyl");

const shelves = [
  shelf1, shelf2, shelf3, shelf4
];

let shelfIndex = 0;
let player;

/* ADD RECORD */
addBtn.onclick = () => {
  const url = input.value.trim();
  const id = extractVideoId(url);
  if (!id) return;

  const record = document.createElement("div");
  record.className = "record";
  record.draggable = true;
  record.style.backgroundImage =
    `url(https://img.youtube.com/vi/${id}/0.jpg)`;

  record.addEventListener("dragstart", e => {
    e.dataTransfer.setData("videoId", id);
  });

  shelves[shelfIndex % 4].appendChild(record);
  shelfIndex++;
  input.value = "";
};

function extractVideoId(url) {
  const match = url.match(/v=([^&]+)/);
  return match ? match[1] : null;
}

/* DROP INTO JUKEBOX */
dropZone.addEventListener("drop", e => {
  e.preventDefault();
  const id = e.dataTransfer.getData("videoId");
  if (!id) return;

  vinyl.style.display = "block";
  vinyl.classList.add("spinning");
  vinyl.style.backgroundImage =
    `url(https://img.youtube.com/vi/${id}/0.jpg)`;

  loadVideo(id);
});


/* YOUTUBE */
function loadVideo(id) {
  if (!player) {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(tag);

    window.onYouTubeIframeAPIReady = () => {
      player = new YT.Player(document.createElement("div"), {
        height: "0",
        width: "0",
        videoId: id,
        playerVars: { autoplay: 1 }
      });
    };
  } else {
    player.loadVideoById(id);
  }
}

/* CONTROLS */
play.onclick = () => player?.playVideo();
pause.onclick = () => player?.pauseVideo();
