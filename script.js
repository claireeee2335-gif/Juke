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
  const videoId = extractVideoId(url);

  if (!videoId) {
    alert("Invalid YouTube link");
    return;
  }

  const record = document.createElement("div");
  record.className = "record";
  record.draggable = true;
  record.style.backgroundImage =
    `url(https://img.youtube.com/vi/${videoId}/0.jpg)`;

  record.addEventListener("dragstart", e => {
    e.dataTransfer.setData("videoId", videoId);
  });

  shelves[shelfIndex % shelves.length].appendChild(record);
  shelfIndex++;
  input.value = "";
};

/* SUPPORT ALL YOUTUBE LINKS */
function extractVideoId(url) {
  try {
    if (url.includes("youtu.be/")) {
      return url.split("youtu.be/")[1].split("?")[0];
    }

    if (url.includes("watch?v=")) {
      return new URL(url).searchParams.get("v");
    }

    if (url.includes("shorts/")) {
      return url.split("shorts/")[1].split("?")[0];
    }
  } catch (e) {
    return null;
  }
  return null;
}

/* DROP INTO JUKEBOX */
dropZone.addEventListener("dragover", e => e.preventDefault());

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

/* YOUTUBE PLAYER */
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
