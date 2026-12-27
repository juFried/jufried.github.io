const images = [];
const extensions = ["jpg", "jpeg", "png", "gif", "webp"];

function loadImages(number = 1, extIndex = 0) {
  if (extIndex >= extensions.length) {
    show(0);   // no extension worked for this number, so we're out of photos
    return;
  }

  const path = "/Resources/Slider/" + number + "." + extensions[extIndex];
  const test = new Image();

  test.onload = function () {
    images.push(path);
    loadImages(number + 1, 0);   // found it, move on to the next number
  };

  test.onerror = function () {
    loadImages(number, extIndex + 1);   // try the next extension
  };

  test.src = path;
}

loadImages();


const img = document.getElementById("hobbies-image"), thumbs = document.getElementById("thumbs");
let i = 0;
const go = d => show(i + d);

scroll_delay = 4000 //miliseconds
let timer = setInterval(() => go(1), scroll_delay)
function resetTimer() {
  clearInterval(timer);
  timer = setInterval(() => go(1), scroll_delay);
}

function show(n) {
  resetTimer();
  i = (n + images.length) % images.length;
  img.classList.add("fade");
  setTimeout(() => {
    img.src = images[i];
    img.classList.remove("fade");
  }, 100);
        
  thumbs.innerHTML = "";
  for (let offset = -1 * Math.min(2, (images.length-1)/2 | 0); offset <= Math.min(2, images.length/2 | 0); offset++) {
    const k = (i + offset + images.length) % images.length;
    const height = offset === 0 ? 64 : 40;
    const cls = offset === 0 ? "current" : "";
    thumbs.innerHTML += `<img src="${images[k]}" class="${cls}" onclick="show(${k})">`;
  }
}
show(0);
