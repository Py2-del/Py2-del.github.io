const wrapper = document.querySelector(".wrapper");
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");
const btnGroup = document.querySelector(".btn-group");

// klik YES => ganti teks + gambar
yesBtn.addEventListener("click", () => {
  question.innerHTML = "Yeeeeeee, I LOVE YOUUUU ❤";
  // ganti src sesuai gif yang kamu inginkan:
  gif.src = "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif";
});

// fungsi untuk memindahkan tombol NO ke posisi random di dalam .btn-group
function moveNoRandom() {
  const groupRect = btnGroup.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = Math.max(0, groupRect.width - btnRect.width);
  const maxY = Math.max(0, groupRect.height - btnRect.height);

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
  // sedikit efek scale supaya kelihatan lucu
  noBtn.style.transform = "scale(1.05)";
  setTimeout(()=> noBtn.style.transform = "scale(1)", 140);
}

// hover/mouseenter untuk desktop
noBtn.addEventListener("mouseenter", moveNoRandom);

// tambah touchstart agar di HP/trackpad juga bereaksi
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault(); // mencegah click default
  moveNoRandom();
});