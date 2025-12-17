const button = document.querySelector(".btn");
const answers = document.querySelectorAll(".answer");

button.addEventListener("click", result);

const par = document.querySelector("#disp");

function result(e) {
    e.preventDefault();

    let points = 0;
   
    answers.forEach(answer => {
        if (answer.checked) points++;
    })

    par.textContent = "Your result: " + points + " /10";

}

const music = document.querySelector("#play");
const audio = document.querySelector("#myAudio");
const playBtn = document.querySelector("#playButton");
const pauseBtn = document.querySelector("#pauseButton");
music.addEventListener("click", () => {
    if (audio.paused){
        audio.play();
        playBtn.style.display = "none";
        pauseBtn.style.display = "block";
      }
      else {
        audio.pause();
        pauseBtn.style.display = "none";
        playBtn.style.display = "block";

      }
});