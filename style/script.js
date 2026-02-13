const gif = document.getElementById('gif');
const question = document.getElementById('question');
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const sound1 = document.getElementById('bg-music1');
const sound2 = document.getElementById('bg-music2');
const sound3 = document.getElementById('bg-music3');
const sound4 = document.getElementById('bg-music4');

const content = [
  { gif: 'https://i.pinimg.com/originals/7a/ef/73/7aef734a86dce4dc206976d4f0586f2c.gif', message: 'Em có chắc không zậy 😢' },
  { gif: 'https://i.pinimg.com/originals/c8/07/e2/c807e26d8aed392f172f0bf441f60626.gif', message: 'Em thử nghĩ lại nha 🥺' },
  { gif: 'https://i.pinimg.com/originals/0d/ac/7e/0dac7e14010362ff081e2167be218341.gif', message: 'Đừng mà, cái này hay lắm à nha 💔' },
  { gif: 'https://i.pinimg.com/originals/88/e7/86/88e786492cc527584feee199936813dd.gif', message: 'Chời ơi, thiện lun đó hẻ 😭' },
  { gif: 'https://i.pinimg.com/originals/82/be/ae/82beaeb21c686871437f88bbc1593288.gif', message: 'Thui mầ người đẹp, có đi mầ 😉' },
  { gif: 'https://i.pinimg.com/originals/97/91/de/9791de11497556c4a5e800427c48fc47.gif', message: 'Chàii Quơ anh  bùn đó nha... 😔' },
];

let clickCount = 0;

noBtn.addEventListener('click', () => {
  const index = clickCount % content.length;
  gif.src = content[index].gif;
  question.textContent = content[index].message;
  clickCount++;

  if (clickCount === 3) {
    noBtn.textContent = 'Bấm Có đi 😭';
  } else if (clickCount === 7) {
    noBtn.textContent = 'Năn nỉ đó bấm Có đi 😭';
  }

  if (clickCount <= 5) {
    sound1.play(); 
  } else if (clickCount <= 8) {
    sound2.play(); 
  }else{
    sound3.play();
  }

  const emoji = document.createElement('div');
  emoji.textContent = '😭';
  emoji.classList.add('emoji-effect');

  const rect = noBtn.getBoundingClientRect();
  const scrollY = window.scrollY || window.pageYOffset;
  emoji.style.left = `${rect.left + rect.width / 2}px`;
  emoji.style.top = `${rect.top + scrollY}px`;

  document.body.appendChild(emoji);

  setTimeout(() => emoji.remove(), 1000);

  // Thêm class shake
  noBtn.classList.add('shake');

  // Gỡ class sau khi animation kết thúc để có thể lặp lại lần sau
  setTimeout(() => noBtn.classList.remove('shake'), 600);

});

yesBtn.addEventListener('click', () => {
  // ===== giữ nguyên hành vi cũ =====
  document.body.classList.add('yes-mode');
  question.textContent = '';
  gif.src = 'https://i.pinimg.com/originals/7e/f6/9c/7ef69cd0a6b0b78526c8ce983b3296fc.gif';
  noBtn.style.display = 'none';
  yesBtn.style.display = 'none';
  explodeHearts();
  sound4.currentTime = 103.5;
  sound4.play();

  // ===== ý tưởng mới: hiện bìa thiệp =====
  showCardCover();
});

function explodeHearts() {
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('div');
    const icons = ['❤️', '💖'];
    heart.textContent = icons[Math.floor(Math.random() * icons.length)];
    heart.classList.add('emoji-effect');

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`; // Không cộng scrollY nữa
    heart.style.fontSize = `${Math.random() * 1.5 + 1}rem`;

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
  }

  setTimeout(explodeHearts, 500);
}


// =========================
// Valentine Card flow (added)
// =========================
const cardCoverLayer = document.getElementById('cardCoverLayer');
const cardInsideLayer = document.getElementById('cardInsideLayer');
const cardCover = document.getElementById('cardCover');
const backToCoverBtn = document.getElementById('backToCover');

const typingTextEl = document.getElementById('typingText');
const replayTypingBtn = document.getElementById('replayTyping');
const CARD_MESSAGE = `Hí chào người đẹp nhá  💗.
Nay là ngày Valentine đó nha  💘
Đây là món quà nhỏ đầu tiên anh dành cho một người anh thương💝
Chúc ngoan xinh iu của anh luôn xinh đẹp, luôn vui vẻ và hạnh phúc
Mong rằng rằng chúng ta sẽ cùng nhau gắn bó thật bền lâu nhé💞
Cảm ơn em đã xuất hiện trong thế giới của anh
Làm cuộc sống của anh trở nên vui vẻ hơn💞
Tuy có thể anh không thể gặp em được mỗi ngày
Nhưng anh sẽ yêu em mỗi ngày nhiều hơn thế nữa 💕`;

let typingTimer = null;

function setCardState(state){
  document.body.classList.remove('show-card-cover', 'show-card-inside');
  if (state) document.body.classList.add(state);

  // aria
  if (cardCoverLayer) cardCoverLayer.setAttribute('aria-hidden', state !== 'show-card-cover');
  if (cardInsideLayer) cardInsideLayer.setAttribute('aria-hidden', state !== 'show-card-inside');
}

function showCardCover(){
  setCardState('show-card-cover');
}

function showCardInside(){
  // ✅ TẮT NHẠC NỀN "Hình như ta thích nhau"
  if (sound4 && !sound4.paused) {
    sound4.pause();
  }

  // Play open animation on cover, then switch to inside layer
  if (cardCover){
    cardCover.classList.add('opening');
  }

  // Delay matches CSS animation duration (700ms)
  window.setTimeout(() => {
    if (cardCover){
      cardCover.classList.remove('opening');
    }
    setCardState('show-card-inside');
    typeCardText(CARD_MESSAGE, 28);

    // ✅ TỰ CHẠY VIDEO (nếu bạn muốn video chạy luôn)
    const video = document.getElementById('cardVideo');
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  }, 680);
}


function typeCardText(text, speed = 32){
  if (!typingTextEl) return;
  typingTextEl.textContent = '';
  if (typingTimer) clearInterval(typingTimer);

  let i = 0;
  typingTimer = setInterval(() => {
    typingTextEl.textContent += text[i] ?? '';
    i += 1;
    if (i >= text.length){
      clearInterval(typingTimer);
      typingTimer = null;
    }
  }, speed);
}

// Events
cardCover?.addEventListener('click', showCardInside);
cardCover?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') showCardInside();
});

backToCoverBtn?.addEventListener('click', showCardCover);
replayTypingBtn?.addEventListener('click', () => typeCardText(CARD_MESSAGE, 28));

const cardVideo = document.getElementById('cardVideo');
if (cardVideo) {
  cardVideo.addEventListener('play', () => {
    if (sound4 && !sound4.paused) sound4.pause();
  });
}
