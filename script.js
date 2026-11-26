const pages = [
  {src:'images/page-01.svg', alt:'Страница 1 журнала'},
  {src:'images/page-02.svg', alt:'Страница 2 журнала'},
  {src:'images/page-03.svg', alt:'Страница 3 журнала'},
  {src:'images/page-04.svg', alt:'Страница 4 журнала'},
  {src:'images/page-05.svg', alt:'Страница 5 журнала'},
  {src:'images/page-06.svg', alt:'Страница 6 журнала'},
  {src:'images/page-07.svg', alt:'Страница 7 журнала'},
  {src:'images/page-08.svg', alt:'Страница 8 журнала'},
  {src:'images/page-09.svg', alt:'Страница 9 журнала'},
  {src:'images/page-10.svg', alt:'Страница 10 журнала'},
  {src:'images/page-11.svg', alt:'Страница 11 журнала'},
  {src:'images/page-12.svg', alt:'Страница 12 журнала'},
  {src:'images/page-13.svg', alt:'Страница 13 журнала'},
  {src:'images/page-14.svg', alt:'Страница 14 журнала'}
];
const book=document.getElementById('book'), left=document.getElementById('leftPage'), right=document.getElementById('rightPage');
const leaf=document.getElementById('flipLeaf'), front=document.getElementById('flipFront'), back=document.getElementById('flipBack');
const stateTitle=document.getElementById('stateTitle'), stateDetail=document.getElementById('stateDetail');
const progress=document.getElementById('progress');
const closedCoverImage = document.querySelector('#closedCover img');
const mobileQuery = window.matchMedia('(max-width: 680px)');
let mobileMode = mobileQuery.matches;
// -1 = передняя обложка, 0–13 = страницы 1–14, 14 = задняя обложка
let mobilePage = -1;
function isMobile() {
  return mobileMode;
}
let state=-1; // -1 = closed front cover, 0-6 = page spreads, 7 = closed back ending
let busy=false;
const spreads=Array.from({length:7},(_,i)=>[i*2,i*2+1]);
function safeImage(img, src, alt){img.src=src;img.alt=alt;img.onerror=()=>{img.onerror=null;img.src='images/page-placeholder.svg';img.alt=alt+' — добавьте файл в папку images';};}
function setSpread(idx){const pair=spreads[idx];safeImage(left,pages[pair[0]].src,pages[pair[0]].alt);safeImage(right,pages[pair[1]].src,pages[pair[1]].alt);}
function updateDesktop(){
  const closed=state===-1||state===7;
  closedCoverImage.src = state === 7
  ? 'images/ending.svg'
  : 'images/cover.svg';

  closedCoverImage.alt = state === 7
  ? 'Задняя обложка журнала'
  : 'Передняя обложка журнала';
  book.classList.toggle('closed',closed);book.classList.toggle('open',!closed);book.classList.remove('opening');
  if(state>=0&&state<7){setSpread(state);stateTitle.textContent=`СТРАНИЦЫ ${String(state*2+1).padStart(2,'0')}–${String(state*2+2).padStart(2,'0')}`;stateDetail.textContent=`РАЗВОРОТ ${state+1} ИЗ 7`;}
  else if(state===-1){stateTitle.textContent='ОБЛОЖКА';stateDetail.textContent='ЖУРНАЛ ЗАКРЫТ · НАЖМИТЕ, ЧТОБЫ ОТКРЫТЬ';}
  else{stateTitle.textContent='КОНЕЦ';stateDetail.textContent='ЖУРНАЛ ЗАКРЫТ · ОТ НАС ТРОИХ';}
  document.getElementById('back').disabled=state===-1;
  document.getElementById('forward').disabled=state===7;
  progress.innerHTML='';
  for(let i=0;i<9;i++){let dot=document.createElement('i');if(i===state+1)dot.className='active';progress.appendChild(dot);}
}
function updateMobile() {
  const closed = mobilePage === -1 || mobilePage === 14;

  book.classList.add('mobile-single');
  book.classList.toggle('closed', closed);
  book.classList.toggle('open', !closed);
  book.classList.remove('opening');

  if (closed) {
    closedCoverImage.src =
      mobilePage === 14 ? 'images/ending.svg' : 'images/cover.svg';

    stateTitle.textContent =
      mobilePage === 14 ? 'ЗАДНЯЯ ОБЛОЖКА' : 'ОБЛОЖКА';

    stateDetail.textContent =
      mobilePage === 14 ? 'КОНЕЦ ЖУРНАЛА' : 'НАЖМИТЕ, ЧТОБЫ ОТКРЫТЬ';
  } else {
    const page = pages[mobilePage];

    safeImage(right, page.src, page.alt);
    stateTitle.textContent =
      `СТРАНИЦА ${String(mobilePage + 1).padStart(2, '0')}`;

    stateDetail.textContent =
      `ИЗ ${pages.length} · ЛИСТАЙТЕ ВПЕРЁД ИЛИ НАЗАД`;
  }

  document.getElementById('back').disabled = mobilePage === -1;
  document.getElementById('forward').disabled = mobilePage === 14;

  progress.innerHTML = '';
  for (let i = 0; i < 16; i++) {
    const dot = document.createElement('i');
    if (i === mobilePage + 1) dot.className = 'active';
    progress.appendChild(dot);
  }
}

function update() {
  if (isMobile()) {
    updateMobile();
  } else {
    book.classList.remove('mobile-single');
    updateDesktop();
  }
}
function turnMobile(dir) {
  if (busy) return;

  const next = mobilePage + dir;
  if (next < -1 || next > 14) return;

  // Открытие и закрытие обложки
  if (next === -1 || next === 14 || mobilePage === -1 || mobilePage === 14) {
    mobilePage = next;
    updateMobile();
    return;
  }

  // Перелистывание между внутренними страницами
  busy = true;

  front.src = pages[mobilePage].src;
  back.src = pages[next].src;

  leaf.className = 'flip-leaf';
  void leaf.offsetWidth;
  leaf.classList.add(dir > 0 ? 'flipping' : 'flipping-back');

  setTimeout(() => {
    mobilePage = next;
    updateMobile();
    leaf.className = 'flip-leaf';
    busy = false;
  }, 1180);
}
function turn(dir){
if (isMobile()) {
  turnMobile(dir);
  return;
}if(busy)return;const next=state+dir;if(next < -1 || next>7)return;busy=true;
  if(state===-1&&dir===1){state=0;book.classList.remove('closed');book.classList.add('opening');setSpread(0);setTimeout(()=>{update();busy=false;},840);return;}
  if(state===7&&dir===-1){state=6;update();busy=false;return;}
  if(next===7){state=7;update();busy=false;return;}
  if(next===-1){state=-1;update();busy=false;return;}
  const oldPair=spreads[state],newPair=spreads[next];
  const forward=dir===1;
  front.src=pages[forward?oldPair[1]:oldPair[0]].src;
  back.src=pages[forward?newPair[0]:newPair[1]].src;
  leaf.className='flip-leaf';
  void leaf.offsetWidth;
  leaf.classList.add(forward?'flipping':'flipping-back');
  setTimeout(()=>{state=next;update();leaf.className='flip-leaf';busy=false;},830);
}
document.getElementById('closedCover').addEventListener('click', () => {
  if (isMobile() && mobilePage === -1) {
    turnMobile(1);
  } else if (!isMobile() && state === -1) {
    turn(1);
  }
});
document.getElementById('back').addEventListener('click',()=>turn(-1));
document.getElementById('forward').addEventListener('click',()=>turn(1));
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();turn(1)}if(e.key==='ArrowLeft'){e.preventDefault();turn(-1)}});
document.getElementById('spread').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();turn(e.clientX>r.left+r.width/2?1:-1)});
mobileQuery.addEventListener('change', (event) => {
  if (event.matches) {
    // При переходе на телефон открываем соответствующую страницу разворота
    mobilePage =
      state === -1 ? -1 :
      state === 7 ? 14 :
      state * 2;

    mobileMode = true;
  } else {
    // При возвращении на большой экран показываем соответствующий разворот
    state =
      mobilePage === -1 ? -1 :
      mobilePage === 14 ? 7 :
      Math.floor(mobilePage / 2);

    mobileMode = false;
  }

  update();
});
update();
