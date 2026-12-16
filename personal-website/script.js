const videos = {
  life: { title: 'Life Waltz · 人生圆舞曲', src: 'https://yinyesun.github.io/personal-website/assets/videos/life-waltz.mp4' },
  trip: { title: 'Annual Report · 携程程里内推', src: 'https://yinyesun.github.io/personal-website/assets/videos/trip-insider.mp4' },
  magic: { title: 'Magic Watch Special Effects Design · 魔表特效设计', src: 'https://yinyesun.github.io/personal-website/assets/videos/magic-watch.mp4' },
  car: { title: '古车博物馆', src: 'https://yinyesun.github.io/personal-website/assets/videos/vintage-car.mp4' },
};

const honors = {
  competition: [
    '第八届服务设计大会十大优秀案例 高校 第三名', 'SDN 全球服务设计大赛学生组决赛', 'Home+国际服务设计大赛全国金奖',
    'NCDA省级一/二等奖', '第17届大广赛江苏赛区省级一/三等奖', '第九届米兰设计周江苏赛区省二等奖',
    '第八届“两岸新锐设计竞赛·华灿奖”华南赛区省三等奖', '第七届米兰设计周华南赛区二/三等奖',
    '全国三维数字化创新设计大赛人居设计大赛省一等奖',
  ],
  school: [
    '2024-2025江南大学校二等奖学金', '2020-2021桂林理工大学校一等奖学金', '2021-2022桂林理工大学校二等奖学金',
    '2022-2023桂林理工大学校二等奖学金', '2021-2022桂林理工大学校优秀学生干部', '2022-2023桂林理工大学校优秀共青团员',
    '2020-2021桂林理工大学校社会实践活动先进个人', '2021-2022桂林理工大学校社会工作先进个人', '2023-2024桂林理工大学校优秀毕设',
  ],
  student: ['2021-2022校全媒体中心校报部部长', '2022-2023学院第二党支部材料负责人', '2023-2024学院第二党支部组织委员'],
};


const projects = [
  ['KlingQ', 'AI 视频创作客户端',33,29,37,'把定时任务、设备状态和消息队列放进创作流程，让小团队更容易管理多条视频任务。'],
  ['KroWork', '设计系统',16,6,16,'从颜色、字体和间距到多状态组件，为首页、套件和对话界面建立统一的设计语言。'],
  ['携程内推年报', 'AIGC · 视觉设计',38,38,46,'用「程推官」串起员工一年的内推故事，把每个人的参与记录变成可以分享的年度标签。'],
  ['人生圆舞曲', '服务设计',71,64,72,'围绕安宁疗护设计共创工具，让患者与家人通过游戏和对话回顾共同的记忆。'],
  ['KroWork 套件', 'AI 产品设计',19,17,22,'串联首页推荐、工坊、套件详情和对话，帮助用户从具体案例开始搭建自己的 AI 工具。'],
  ['KroWork 商业化', '订阅与会员体验',28,23,28,'重新梳理套餐差异、积分用量和充值入口，让用户快速找到适合自己的方案。'],
  ['快手魔表', '特效与图文模板',61,56,63,'围绕拍摄和图文发布场景，设计可替换内容的特效与模板，降低创作者的制作成本。'],
  ['携程员工卡', '首页体验优化',54,47,55,'重新安排员工卡的信息层级，让日常使用频率最高的功能更容易找到。']
];
const $ = s => document.querySelector(s);
const main = $('main');
const root = 'https://yinyesun.github.io/';
const pad = n => String(n).padStart(2,'0');
const jpg = n => `${root}page-${pad(n)}.jpg`;
const arrow = (dir='') => `<svg class="${dir}" aria-hidden="true"><use href="#arrow"/></svg>`;
const star = `<svg class="burst" aria-hidden="true"><use href="#star"/></svg>`;
const face = `<span class="face"><img src="${root}personal-website/assets/figma/about-animated.svg" alt=""></span>`;
const back = (path,text) => `<a class="inline" href="#${path}">${arrow('left')}${text}</a>`;
const link = (path,text) => `<a class="inline" href="#${path}">${text}${arrow()}</a>`;
const integer = (n,max) => Number.isInteger(+n) && +n>=0 && +n<max ? +n : 0;
let route, parent, index, current, total, step, resetZoom;
function controls(n,count) {
  return `<div class="controls"><button data-step="-1" aria-label="上一页">${arrow('left')}</button>
    <span aria-live="polite">${pad(n+1)} <i>/</i> ${pad(count)}</span>
    <button data-step="1" aria-label="下一页">${arrow()}</button></div>`;
}
function picture(i){
  return `<span class="visual art${i}"><span class="canvas"><span class="crop"><img draggable="false" decoding="async" src="${jpg(projects[i][2])}" alt=""></span></span></span>`;
}
function card(i,source){
  const [title,tag]=projects[i];
  return `<a class="card" href="#project/${i}/${source}" style="--order:${i%4}">
    ${picture(i)}<span class="hover">${arrow('ne')}</span>
    <span class="caption"><strong>${title}</strong><small>${tag}</small>${arrow('ne')}</span>
  </a>`;
}
function home(n){
  parent='';
  step=delta=>replace('home/'+(n+delta+3)%3);
  return `<section class="home">
    <div class="hero">
      <h1>Jinye <span>Sun<svg aria-hidden="true" class="stroke" viewBox="0 0 300 37"><path pathLength="1" d="M6 30 Q123 -4 289 12 Q205 10 104 30"/></svg>${star}</span></h1>
      <a class="intro" href="#about">${face}<span><b>孙金叶</b><small>Product Designer</small><span>专注于 AI 产品与用户体验设计</span></span>${arrow('ne')}</a>
    </div>
    <div class="row"><h2>Selected Work<sup>03</sup></h2>${link('work','全部作品')}</div>
    <div class="cards" data-active="${n}">${[0,1,2].map(i=>card(i,'home')).join('')}</div>
    <div class="foot"><span>© ${new Date().getFullYear()} Jinye Sun</span><a href="#films"><i class="play"></i> Video Works ${arrow('ne')}</a>${controls(n,3)}</div>
  </section>`;
}
function archive(n){
  parent='home';
  step=()=>replace('work/'+(1-n));
  return `<section class="archive">
    <div class="row"><h1>All Work<sup>08</sup></h1>${controls(n,2)}</div>
    <div class="cards">${Array.from({length:4},(_,k)=>card(n*4+k,'work')).join('')}</div>
  </section>`;
}
function project(i,from){
  const [title,tag,,start,end,desc]=projects[i];
  parent=from==='home'&&i<3?'home/'+i:'work/'+Math.floor(i/4);
  return `<section class="project">
    ${back(parent,parent.startsWith('home')?'首页':'全部作品')}
    <div class="spread">${picture(i)}
      <div class="copy"><small>${pad(i+1)}　/　${tag}</small><h1>${title}</h1><p>${desc}</p>
        <a class="pill" href="#slide/${i}/0/${from}">查看设计稿 <span>${end-start+1} 页</span>${arrow()}</a>
      </div>
    </div>
    <div class="row">${link('work','全部作品')}${link('project/'+(i+1)%projects.length+'/work','下个项目')}</div>
  </section>`;
}
function slides(i,n,from){
  const [title,,,start,end]=projects[i];
  parent=`project/${i}/${from}`;
  total=end-start+1;
  step=delta=>replace(`slide/${i}/${(n+delta+total)%total}/${from}`);
  return `<section class="slides">
    <div class="row">${back(parent,title)}<button class="zoom">放大 ＋</button></div>
    <div class="stage" role="button" tabindex="0" aria-label="点击放大或还原，放大后可拖动">
      <img src="${jpg(start+n)}" alt="${title} 第 ${n+1} 页" draggable="false">
    </div>
    ${controls(n,total)}
  </section>`;
}
function initZoom(){
  const box=$('.stage'),img=box.querySelector('img'),btn=$('.zoom');
  btn.disabled=!img.naturalWidth;
  img.onload=()=>{btn.disabled=false};
  let scale=1,x=0,y=0,start,moved=false;
  function paint(){
    const ratio=img.naturalWidth/img.naturalHeight||1;
    const w=Math.min(box.clientWidth,box.clientHeight*ratio)*scale;
    const bound=(v,size)=>Math.sign(v)*Math.min(Math.abs(v),Math.max(0,size/2));
    x=bound(x,w-box.clientWidth);y=bound(y,w/ratio-box.clientHeight);
    img.style.transform=`translate(${x}px,${y}px) scale(${scale})`;
  }
  function toggle(e){
    if(!img.naturalWidth)return;
    const rect=box.getBoundingClientRect();
    scale=scale===1?Math.min(7,Math.max(rect.width<600?3.6:2.25,rect.width/rect.height*img.naturalHeight/img.naturalWidth)):1;
    x=e?.detail?(rect.left+rect.width/2-e.clientX)*(scale-1):0;
    y=e?.detail?(rect.top+rect.height/2-e.clientY)*(scale-1):scale>1?Number.MAX_SAFE_INTEGER:0;
    btn.textContent=scale>1?'还原 −':'放大 ＋';
    box.classList.toggle('large',scale>1);
    paint();
  }
  resetZoom=()=>{if(scale>1){toggle();return true}};
  btn.onclick=()=>toggle();
  box.onclick=e=>{if(!moved)toggle(e)};
  box.onkeydown=e=>{if(['Enter',' '].includes(e.key))toggle()};
  box.onpointerdown=e=>{
    moved=false;
    if(scale===1)return;
    box.setPointerCapture(e.pointerId);
    start=[e.clientX,e.clientY,x,y];
  };
  box.onpointermove=e=>{
    if(!start)return;
    const dx=e.clientX-start[0],dy=e.clientY-start[1];
    if(Math.abs(dx)+Math.abs(dy)>4)moved=true;
    if(!moved)return;
    box.classList.add('drag');
    x=start[2]+dx;y=start[3]+dy;paint();
  };
  box.onlostpointercapture=()=>{start=null;box.classList.remove('drag')};
  img.onerror=()=>{btn.disabled=true;box.innerHTML='<button class="retry">图片加载失败，点击重试</button>';box.onclick=()=>render()};
  if(img.complete&&!img.naturalWidth)img.onerror();
}


const films=Object.values(videos);
const titles=['人生圆舞曲','携程程里内推','快手魔表特效','古车博物馆'];
function cinema(n){
  parent='home';step=delta=>replace('films/'+(n+delta+4)%4);
  return `<section class="cinema">
    <div class="row"><h1>Films<sup>04</sup></h1>${controls(n,4)}</div>
    <div class="screen">
      <video controls playsinline preload="metadata" aria-label="${titles[n]}" src="${films[n].src}#t=0.1"></video>
      <div class="playlist">${titles.map((name,i)=>`<button data-film="${i}" aria-pressed="${i===n}"><small>${pad(i+1)}</small>${name}<i class="play"></i></button>`).join('')}</div>
    </div>
  </section>`;
}
function about(){
  parent='home';
  return `<section class="bio">
    <div class="portrait">${face}${star}</div>
    <div class="story"><h1>Hi, I’m Zoe<span>.</span></h1>
    <p>我是孙金叶，江南大学设计学院视觉设计硕士在读。在校期间，我持续参与产品体验、服务设计和视觉设计实践，并获得多项专业竞赛奖项。</p>
    <p>先后在小红书、快手、可灵ai、携程相关团队担任用户体验设计师，积累了AI产品、视觉体验、设计系统和内容视觉等不同方向的项目经验，我一直在探索，怎样让复杂的技术更容易上手。</p>
    <div class="actions">${link('honors','个人荣誉')}<a class="inline" href="#resume">个人简历 ${arrow()}</a></div></div>
  </section>`;
}
function awards(i,n){
  const items=Object.values(honors)[i],count=Math.ceil(items.length/3);
  parent='about';
  step=delta=>replace(`honors/${i}/${(n+delta+count)%count}`);
  return `<section class="awards">${back(parent,'关于我')}
    <div class="row"><h1>Honors</h1>${count>1?controls(n,count):''}</div>
    <div class="tabs">${['竞赛奖项','学校荣誉','学生工作'].map((t,k)=>`<a href="#honors/${k}" aria-current="${k===i}">${t}</a>`).join('')}</div>
    <div class="entries">${items.slice(n*3,n*3+3).map((item,k)=>`<div><small>${pad(n*3+k+1)}</small>${item}</div>`).join('')}</div>
  </section>`;
}
const email='3106028553@qq.com';
function contact(){
  parent='home';
  return `<section class="reach"><h1>Let’s talk${star}</h1>
    <a class="inline" href="mailto:${email}">${email} ${arrow('ne')}</a>
    <div class="actions"><button class="pill" data-copy="${email}">复制邮箱</button><button class="inline" data-copy="13142888626Sjy">复制微信号 ${arrow()}</button></div>
    <div role="status"></div>
  </section>`;
}
function replace(path){
  history.replaceState(null,'','#'+path);
  render(true);
}
function render(paging=false){
  const lastButton=paging===true?document.activeElement?.dataset.step:null;
  document.body.classList.toggle('paging',paging===true);
  let [path,a,b,c]=location.hash.slice(1).split('/');
  route=path||'home';
  index=integer(a,8);
  step=resetZoom=null;
  let active=route,html;
  switch(route){
    case 'work':html=archive(integer(a,2));break;
    case 'project':active='work';html=project(index,b==='home'?'home':'work');break;
    case 'slide':
      active='work';
      current=integer(b,projects[index][4]-projects[index][3]+1);
      html=slides(index,current,c==='home'?'home':'work');break;
    case 'films':html=cinema(integer(a,4));break;
    case 'about':html=about();break;
    case 'resume':
      active='about';parent='about';
      html=`<section class="slides resume"><div class="row">${back(parent,'关于我')}<button class="zoom">放大 ＋</button></div><div class="stage" role="button" tabindex="0" aria-label="放大或还原简历"><img draggable="false" src="${jpg(4)}" alt="孙金叶简历"></div></section>`;break;
    case 'honors':
      active='about';index=integer(a,3);
      html=awards(index,integer(b,index===2?1:3));break;
    case 'contact':html=contact();break;
    default:active=route='home';html=home(integer(a,3));
  }
  document.body.dataset.route=route;
  document.body.classList.toggle('dark',['films','slide','resume'].includes(route));
  $('meta[name="theme-color"]').content=document.body.classList.contains('dark')?'#111111':'#fafaf9';
  document.querySelectorAll('header a').forEach(el=>el.setAttribute('aria-current',el.hash==='#'+active?'page':'false'));
  main.innerHTML=html;
  const focusTarget=lastButton && main.querySelector(`[data-step="${lastButton}"]`);
  (focusTarget||main).focus({preventScroll:true});
  if($('.stage'))initZoom();
  if(route==='films'){
    $('video').onerror=()=>{const fallback=document.createElement('a');fallback.href=films[integer(a,4)].src;fallback.innerText='打开原视频 ↗';$('video').replaceWith(fallback)};
  }
  document.title=($('main h1')?.firstChild.textContent || $('main .inline').textContent)+' — ZOE';
  if(route==='home')document.title='Jinye Sun — ZOE';
  if(route==='resume')document.title='个人简历 — ZOE';
}
main.addEventListener('click',async e=>{
  const el=e.target.closest('button');
  if(!el)return;
  if(el.dataset.step)step?.(+el.dataset.step);
  if(el.dataset.film){
    const path='films/'+el.dataset.film;
    if(location.hash!=='#'+path)replace(path);
    const video=$('video');
    if(video)video.paused?video.play().catch(()=>{}):video.pause();
  }
  if(el.dataset.copy){
    const status=$('[role=status]');
    try{await navigator.clipboard.writeText(el.dataset.copy);status.textContent='已复制 '+el.dataset.copy}
    catch{status.textContent='请手动复制 '+el.dataset.copy}
  }
});
addEventListener('keydown',e=>{
  if(e.target.tagName==='VIDEO'||e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.key==='Escape'&&parent&&!resetZoom?.())location.hash=parent;
  if(route==='home'&&!$('.foot .controls').offsetWidth)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft')step?.(e.key==='ArrowRight'?1:-1);
});
addEventListener('hashchange',render);
addEventListener('resize',()=>resetZoom?.());
render();

