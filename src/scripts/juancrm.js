window.onload = function() {
  var context = new AudioContext();
}


document.addEventListener('DOMContentLoaded', function() {
    const scene = document.querySelector('a-scene');
    const splash = document.querySelector('#splash');
    const loading = document.querySelector('#splash .loading');
    const startButton = document.querySelector('#splash .start-button');
    startButton.style.display = 'none';
    setTimeout(function(){
      startButton.style.display = 'block';
    }, 6000);

    const emitEvent = (eventName, listeners) => {
        listeners.forEach((listener) => {

        })
    };

    const emitMediaEvent = (eventType, listeners) => {
        listeners.forEach((listener) => {
            const el = document.querySelector(listener);
            el.components.sound[eventType]();
        })
    };

    const activateSoundsForTouch = () => {
      const entity = document.querySelector('[]');
      entity.components.sound.playSound();

        }


    scene.addEventListener('loaded', function (e) {
        setTimeout(() => {
            loading.style.display = 'none';
            splash.style.backgroundColor = 'rgba(245, 210, 255, 0.95)';
            startButton.style.opacity = 1;
        }, 50);
    });

    startButton.addEventListener('click', function (e) {

        splash.style.display = 'none';
        emitEvent('scene-started', ['']);

    });
});

// Enter song



window.onload = playSong;

function playSong() {
  var btnEnter = document.getElementById("btnEnter");
  btnEnter.addEventListener("click", clickBtnEnter)
}

function clickBtnEnter(){
  musicContainer.classList.add('btnEnter');
  playBtn.querySelector('i.fas').classList.remove('fa-play');
  playBtn.querySelector('i.fas').classList.add('fa-pause');

  audio.play();

}

// Event listeners
btnEnter.addEventListener('click', () => {
  const isPlaying = musicContainer.classList.contains('btnEnter');

  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});
