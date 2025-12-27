const track = document.getElementById("track");
const cards = Array.from(track.querySelectorAll(".card"));
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let index = 0;

function update(){
  cards.forEach((c,i)=> c.classList.toggle("is-active", i === index));

  requestAnimationFrame(() => {
    const wrap = track.parentElement;
    const active = cards[index];

    const wrapRect = wrap.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();

    const activeCenter = (activeRect.left - wrapRect.left) + activeRect.width / 2;
    const wrapCenter = wrapRect.width / 2;

    const delta = activeCenter - wrapCenter;
    const currentX = new DOMMatrixReadOnly(getComputedStyle(track).transform).m41;

    track.style.transform = `translateX(${currentX - delta}px)`;
  });

  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === cards.length - 1;
}

prevBtn.addEventListener("click", ()=>{
  if(index > 0){ index--; update(); }
});

nextBtn.addEventListener("click", ()=>{
  if(index < cards.length - 1){ index++; update(); }
});

// 鍵盤左右鍵
window.addEventListener("keydown", (e)=>{
  if(e.key === "ArrowLeft" && index > 0){ index--; update(); }
  if(e.key === "ArrowRight" && index < cards.length - 1){ index++; update(); }
});

// 點卡片也能切換
cards.forEach((card, i)=>{
  card.addEventListener("click", ()=>{
    index = i;
    update();
  });
});

update();
