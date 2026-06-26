let songs;

async function getsongs() {
    let a = await fetch("http://127.0.0.1:5501/songs/");
    let response = await a.text();

    let div = document.createElement("div");
    div.innerHTML = response;

    let as = div.getElementsByTagName("a");
    let songs = [];

    for (let i = 0; i < as.length; i++) {
        let element = as[i];

        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split("/songs/")[1]);
        }
    }

    return songs;
}

let currentsong = new Audio();
let currentbnimg = null;

const playmusic = (track, bnimg = null, pause = false) => {

    if (currentbnimg != null) {
        currentbnimg.src = "playnow.svg";
    }

    currentsong.src = "/songs/" + track;

    if (!pause) {
        currentsong.play();
        playf.src = "pause.svg";
    } else {
        playf.src = "playbarplay.svg";
    }

    if (bnimg != null) {
        currentbnimg = bnimg;
        currentbnimg.src = "pause.svg";
    } else {
        currentbnimg = null;
    }

    document.querySelector(".songinfo").innerHTML = decodeURI(track);

    document.querySelector(".songduration").innerHTML = "00:00";


};

function formatTime(seconds) {

    if (isNaN(seconds)) return "00:00";

    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = Math.floor(seconds % 60);

    if (minutes < 10) {
        minutes = "0" + minutes;
    }

    if (remainingSeconds < 10) {
        remainingSeconds = "0" + remainingSeconds;
    }

    return `${minutes}:${remainingSeconds}`;
}

async function main() {

    songs = await getsongs();

    playmusic(songs[0], null, true);

    let songsplay = document.querySelector(".songsplay").getElementsByTagName("ul")[0];

    for (let song of songs) {

        songsplay.innerHTML += `
        <li>
            <div class="likastyle">

                <img src="music.svg">

                <div class="info">
                    <div>${song.replaceAll("%20", " ")}</div>
                </div>

                <div>
                    PlayNow
                </div>

                <div>
                    <button>
                        <img src="playnow.svg">
                    </button>
                </div>

            </div>
        </li>`;
    }

    Array.from(document.querySelector(".songsplay").getElementsByTagName("li")).forEach(e => {

        const bn = e.querySelector("button");
        const bnimg = e.querySelector("button img");

        bn.addEventListener("click", () => {

            playmusic(
                e.querySelector(".info").firstElementChild.innerHTML.trim(),
                bnimg
            );

        });

    });

    playf.addEventListener("click", () => {

        if (currentsong.paused) {

            currentsong.play();
            playf.src = "pause.svg";

            if (currentbnimg != null) {
                currentbnimg.src = "pause.svg";
            }

        } else {

            currentsong.pause();
            playf.src = "playbarplay.svg";

            if (currentbnimg != null) {
                currentbnimg.src = "playnow.svg";
            }

        }

    });

    currentsong.addEventListener("timeupdate", () => {

        document.querySelector(".songduration").innerHTML =
            `${formatTime(currentsong.currentTime)}/${formatTime(currentsong.duration)}`;
        document.querySelector(".circle").style.left = (currentsong.currentTime / currentsong.duration) * 100 + "%";


    });


    document.querySelector(".seekbar").addEventListener("click", (e) => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100
        document.querySelector(".circle").style.left = percent + "%";
        currentsong.currentTime = (currentsong.duration * percent) / 100;
    })

    next.addEventListener("click", (element) => {
        currentsong.pause()
        let index = songs.indexOf((currentsong.src.split("/").slice(-1))[0])
        if (index < songs.length - 1) {
            playmusic(songs[index + 1])
        }
        else{
            playmusic(songs[0])
        }
    })


    previous.addEventListener("click", (element) => {
        currentsong.pause()
        let index = songs.indexOf((currentsong.src.split("/").slice(-1))[0])
        if (index >= 0) {
            playmusic(songs[index - 1])
        }
        
    })

    currentsong.addEventListener("timeupdate", () => {

        if (currentsong.currentTime == currentsong.duration) {
            let index = songs.indexOf((currentsong.src.split("/").slice(-1))[0])
            if (index < songs.length-1) {
                playmusic(songs[index + 1])
            }
            else{
                playmusic(songs[0])
            }
        }
    });






}

main();