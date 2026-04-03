window.addEventListener("load", () => {

  const loader = document.getElementById("loader");

  // ⏳ Hide loader after 1.8s
  setTimeout(() => {
    loader.style.opacity = "0";
    
    setTimeout(() => {
      loader.style.display = "none";
    }, 500);

  }, 1800);

});

let selectedExercise = null;
// ═══════════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════════
const WORKOUTS = [
// ═══════════════════════════════════════════════════════════
// 📸 HOW TO USE YOUR OWN IMAGES (PERMANENT METHOD)
// ═══════════════════════════════════════════════════════════
//
// ────────────────────────────────────────────────────────
  // ── 2. PULL DAY (Back, Biceps) ───────────────────────────
  {
    id:'w2', name:'Pull Day', category:'Strength', emoji:'🏹',
    image:'./images/cover_pull_day.jpg',
    color:'#2ee8c4', difficulty:'Beginner', duration:35, calories:250,
    exercises:[
      {id:'e7', name:'Pull-Up',            icon:'🏋️',muscle:'Back',       type:'reps',sets:4,reps:8,weight:0},
      {id:'e8', name:'Inverted Row',       icon:'↩️',muscle:'Back',       type:'reps',sets:3,reps:12,weight:0},
      {id:'e9', name:'Doorframe Row',      icon:'🚪',muscle:'Back',       type:'reps',sets:3,reps:12,weight:0},
      {id:'e10',name:'Towel Curl',icon:'T',image:'./images/ex_towel_curl.jpg',muscle:'Biceps',type:'reps',sets:3,reps:15,weight:0},
      {id:'e11',name:'Superman Hold',icon:'S',image:'./images/ex_superman.jpg',muscle:'Lower Back',type:'timed',duration:45},
      {id:'e12',name:'Reverse Snow Angel',icon:'R',image:'./images/ex_snow_angel.jpg',muscle:'Upper Back',type:'reps',sets:3,reps:15,weight:0},
    ]
  },
  // ── 3. LEG DAY ───────────────────────────────────────────
  {
    id:'w3', name:'Leg Day', category:'Strength', emoji:'🦵',
    image:'./images/cover_leg_day.jpg',
    color:'#ff7043', difficulty:'Beginner', duration:40, calories:320,
    exercises:[
      {id:'e13',name:'Squat',icon:'S',image:'./images/ex_squat.jpg',muscle:'Legs',type:'reps',sets:4,reps:20,weight:0},
      {id:'e14',name:'Lunge',icon:'L',image:'./images/ex_lunge.jpg',muscle:'Legs',type:'reps',sets:3,reps:16,weight:0},
      {id:'e15',name:'Glute Bridge',icon:'G',image:'./images/ex_glute_bridge.jpg',muscle:'Glutes',type:'reps',sets:3,reps:20,weight:0},
      {id:'e16',name:'Wall Sit',icon:'W',image:'./images/ex_wall_sit.jpg',muscle:'Legs',type:'timed',duration:60},
      {id:'e17',name:'Calf Raise',icon:'C',image:'./images/ex_calf_raise.jpg',muscle:'Calves',type:'reps',sets:3,reps:25,weight:0},
      {id:'e18',name:'Bulgarian Split Squat',icon:'B',image:'./images/ex_bulgarian_squat.jpg',muscle:'Legs',type:'reps',sets:3,reps:10,weight:0},
      {id:'e19',name:'Step-Up',icon:'S',image:'./images/ex_step_up.jpg',muscle:'Legs',type:'reps',sets:3,reps:12,weight:0},
    ]
  },
  // ── 4. CORE CRUSHER ──────────────────────────────────────
  {
    id:'w4', name:'Core Crusher', category:'Strength', emoji:'🔥',
    image:'./images/cover_core.jpg',
    color:'#a78bfa', difficulty:'Intermediate', duration:30, calories:200,
    exercises:[
      {id:'e20',name:'Plank',icon:'P',image:'./images/ex_plank.jpg',muscle:'Core',type:'timed',duration:60},
      {id:'e21',name:'Leg Raise',icon:'L',image:'./images/ex_leg_raise.jpg',muscle:'Core',type:'reps',sets:3,reps:15,weight:0},
      {id:'e22',name:'Mountain Climber',icon:'M',image:'./images/ex_mountain_climber.jpg',muscle:'Core',type:'timed',duration:45},
      {id:'e23',name:'Hollow Hold',icon:'H',image:'./images/ex_hollow_hold.jpg',muscle:'Core',type:'timed',duration:30},
      {id:'e24',name:'Russian Twist',icon:'R',image:'./images/ex_russian_twist.jpg',muscle:'Core',type:'reps',sets:3,reps:20,weight:0},
      {id:'e25',name:'Bicycle Crunch',icon:'B',image:'./images/ex_bicycle_crunch.jpg',muscle:'Core',type:'reps',sets:3,reps:20,weight:0},
    ]
  },
  // ── 5. ADVANCED PUSH (V-Shape) ───────────────────────────
  {
    id:'w5', name:'V-Shape Grind', category:'HIIT', emoji:'🔱',
    image:'./images/cover_vshape.jpg',
    color:'#fbbf24', difficulty:'Advanced', duration:45, calories:400,
    exercises:[
      {id:'e26',name:'Wall Handstand Push-Up',icon:'W',image:'./images/ex_handstand.jpg',muscle:'Shoulders',type:'reps',sets:3,reps:6,weight:0},
      {id:'e27',name:'Archer Push-Up',icon:'A',image:'./images/ex_archer_pushup.jpg',muscle:'Chest',type:'reps',sets:3,reps:8,weight:0},
      {id:'e28',name:'Pseudo Planche Push-Up',icon:'P',image:'./images/ex_planche_pushup.jpg',muscle:'Full Body',type:'reps',sets:3,reps:8,weight:0},
      {id:'e29',name:'Pike Push-Up',icon:'P',image:'./images/ex_pike_pushup.jpg',muscle:'Shoulders',type:'reps',sets:4,reps:12,weight:0},
      {id:'e30',name:'Diamond Push-Up',icon:'D',image:'./images/ex_diamond_pushup.jpg',muscle:'Triceps',type:'reps',sets:3,reps:10,weight:0},
      {id:'e31',name:'Dips',icon:'D',image:'./images/ex_dips.jpg',muscle:'Triceps',type:'reps',sets:4,reps:15,weight:0},
    ]
  },
  // ── 6. CARDIO BURN ───────────────────────────────────────
  {
    id:'w6', name:'Cardio Burn', category:'Cardio', emoji:'🏃',
    image:'./images/cover_cardio.jpg',
    color:'#ff4b70', difficulty:'Beginner', duration:25, calories:280,
    exercises:[
      {id:'e32',name:'Jumping Jack',icon:'J',image:'./images/ex_jumping_jack.jpg',muscle:'Full Body',type:'timed',duration:60},
      {id:'e33',name:'High Knees',icon:'H',image:'./images/ex_high_knees.jpg',muscle:'Cardio',type:'timed',duration:45},
      {id:'e34',name:'Jump Squat',icon:'J',image:'./images/ex_jump_squat.jpg',muscle:'Legs',type:'reps',sets:3,reps:15,weight:0},
      {id:'e35',name:'Mountain Climber',icon:'M',image:'./images/ex_mountain_climber.jpg',muscle:'Core',type:'timed',duration:45},
      {id:'e36',name:'Lunge',icon:'L',image:'./images/ex_lunge.jpg',muscle:'Legs',type:'reps',sets:3,reps:16,weight:0},
      {id:'e37',name:'Step-Up',icon:'S',image:'./images/ex_step_up.jpg',muscle:'Legs',type:'reps',sets:3,reps:12,weight:0},
    ]
  },
  // ── 7. FULL BODY BEGINNER ────────────────────────────────
  {
    id:'w7', name:'Full Body Starter', category:'Strength', emoji:'🌟',
    image:'./images/cover_fullbody.jpg',
    color:'#2ee8c4', difficulty:'Beginner', duration:30, calories:220,
    exercises:[
      {id:'e38',name:'Push-Up',icon:'P',image:'./images/ex_pushup.jpg',muscle:'Chest',type:'reps',sets:3,reps:12,weight:0},
      {id:'e39',name:'Squat',icon:'S',image:'./images/ex_squat.jpg',muscle:'Legs',type:'reps',sets:3,reps:15,weight:0},
      {id:'e40',name:'Glute Bridge',icon:'G',image:'./images/ex_glute_bridge.jpg',muscle:'Glutes',type:'reps',sets:3,reps:15,weight:0},
      {id:'e41',name:'Inverted Row',icon:'I',image:'./images/ex_inverted_row.jpg',muscle:'Back',type:'reps',sets:3,reps:10,weight:0},
      {id:'e42',name:'Plank',icon:'P',image:'./images/ex_plank.jpg',muscle:'Core',type:'timed',duration:45},
      {id:'e43',name:'Jumping Jack',icon:'J',image:'./images/ex_jumping_jack.jpg',muscle:'Full Body',type:'timed',duration:60},
    ]
  },
  // ── 8. STRENGTH & SKILL ──────────────────────────────────
  {
    id:'w8', name:'Strength & Skill', category:'Strength', emoji:'🎯',
    image:'./images/cover_strength.jpg',
    color:'#4f9eff', difficulty:'Intermediate', duration:50, calories:380,
    exercises:[
      {id:'e44',name:'Pull-Up',icon:'P',image:'./images/ex_pullup.jpg',muscle:'Back',type:'reps',sets:5,reps:8,weight:0},
      {id:'e45',name:'Pseudo Planche Push-Up',icon:'P',image:'./images/ex_planche_pushup.jpg',muscle:'Full Body',type:'reps',sets:3,reps:10,weight:0},
      {id:'e46',name:'Bulgarian Split Squat',icon:'B',image:'./images/ex_bulgarian_squat.jpg',muscle:'Legs',type:'reps',sets:3,reps:10,weight:0},
      {id:'e47',name:'Hollow Hold',icon:'H',image:'./images/ex_hollow_hold.jpg',muscle:'Core',type:'timed',duration:40},
      {id:'e48',name:'Superman Hold',icon:'S',image:'./images/ex_superman.jpg',muscle:'Lower Back',type:'timed',duration:45},
      {id:'e49',name:'Towel Curl',icon:'T',image:'./images/ex_towel_curl.jpg',muscle:'Biceps',type:'reps',sets:3,reps:15,weight:0},
      {id:'e50',name:'Leg Raise',icon:'L',image:'./images/ex_leg_raise.jpg',muscle:'Core',type:'reps',sets:3,reps:15,weight:0},
    ]
  },
];

const ALL_EXERCISES = [
// ═══════════════════════════════════════════════════════════
// 📸 EXERCISE IMAGES — replace the placehold.co URLs with your own:
//   Each entry has:  image: 'YOUR_URL_HERE'
//   You can also upload via the app — tap any exercise → 📷 Upload Image
// ─────────────────────────────────────────────────────────
  // CHEST
  {name:'Push-Up',icon:'P',image:'./images/ex_pushup.jpg',muscle:'Chest',difficulty:'beginner'},
  {name:'Decline Push-Up',icon:'D',image:'./images/ex_decline_pushup.jpg',muscle:'Upper Chest',difficulty:'intermediate'},
  {name:'Archer Push-Up',icon:'A',image:'./images/ex_archer_pushup.jpg',muscle:'Chest',difficulty:'advanced'},
  // SHOULDERS
  {name:'Pike Push-Up',icon:'P',image:'./images/ex_pike_pushup.jpg',muscle:'Shoulders',difficulty:'intermediate'},
  {name:'Wall Handstand Push-Up',icon:'W',image:'./images/ex_handstand.jpg',muscle:'Shoulders',difficulty:'advanced'},
  // TRICEPS
  {name:'Diamond Push-Up',icon:'D',image:'./images/ex_diamond_pushup.jpg',muscle:'Triceps',difficulty:'intermediate'},
  {name:'Dips',icon:'D',image:'./images/ex_dips.jpg',muscle:'Triceps',difficulty:'intermediate'},
  // FULL BODY PUSH
  {name:'Pseudo Planche Push-Up',icon:'P',image:'./images/ex_planche_pushup.jpg',muscle:'Full Body',difficulty:'advanced'},
  // BACK
  {name:'Pull-Up',icon:'P',image:'./images/ex_pullup.jpg',muscle:'Back',difficulty:'intermediate'},
  {name:'Inverted Row',icon:'I',image:'./images/ex_inverted_row.jpg',muscle:'Back',difficulty:'beginner'},
  {name:'Doorframe Row',icon:'D',image:'./images/ex_doorframe_row.jpg',muscle:'Back',difficulty:'beginner'},
  {name:'Reverse Snow Angel',icon:'R',image:'./images/ex_snow_angel.jpg',muscle:'Upper Back',difficulty:'beginner'},
  {name:'Superman Hold',icon:'S',image:'./images/ex_superman.jpg',muscle:'Lower Back',difficulty:'beginner'},
  // BICEPS
  {name:'Towel Curl',icon:'T',image:'./images/ex_towel_curl.jpg',muscle:'Biceps',difficulty:'beginner'},
  // CORE
  {name:'Plank',icon:'P',image:'./images/ex_plank.jpg',muscle:'Core',difficulty:'beginner'},
  {name:'Leg Raise',icon:'L',image:'./images/ex_leg_raise.jpg',muscle:'Core',difficulty:'intermediate'},
  {name:'Mountain Climber',icon:'M',image:'./images/ex_mountain_climber.jpg',muscle:'Core',difficulty:'beginner'},
  {name:'Hollow Hold',icon:'H',image:'./images/ex_hollow_hold.jpg',muscle:'Core',difficulty:'intermediate'},
  {name:'Russian Twist',icon:'R',image:'./images/ex_russian_twist.jpg',muscle:'Core',difficulty:'beginner'},
  {name:'Bicycle Crunch',icon:'B',image:'./images/ex_bicycle_crunch.jpg',muscle:'Core',difficulty:'beginner'},
  // LEGS
  {name:'Squat',icon:'S',image:'./images/ex_squat.jpg',muscle:'Legs',difficulty:'beginner'},
  {name:'Lunge',icon:'L',image:'./images/ex_lunge.jpg',muscle:'Legs',difficulty:'beginner'},
  {name:'Wall Sit',icon:'W',image:'./images/ex_wall_sit.jpg',muscle:'Legs',difficulty:'beginner'},
  {name:'Jump Squat',icon:'J',image:'./images/ex_jump_squat.jpg',muscle:'Legs',difficulty:'intermediate'},
  {name:'Bulgarian Split Squat',icon:'B',image:'./images/ex_bulgarian_squat.jpg',muscle:'Legs',difficulty:'intermediate'},
  {name:'Step-Up',icon:'S',image:'./images/ex_step_up.jpg',muscle:'Legs',difficulty:'beginner'},
  {name:'Calf Raise',icon:'C',image:'./images/ex_calf_raise.jpg',muscle:'Calves',difficulty:'beginner'},
  // GLUTES
  {name:'Glute Bridge',icon:'G',image:'./images/ex_glute_bridge.jpg',muscle:'Glutes',difficulty:'beginner'},
  // CARDIO
  {name:'High Knees',icon:'H',image:'./images/ex_high_knees.jpg',muscle:'Cardio',difficulty:'beginner'},
  {name:'Jumping Jack',icon:'J',image:'./images/ex_jumping_jack.jpg',muscle:'Full Body',difficulty:'beginner'},
];
const MUSCLES = ['All','Chest','Upper Chest','Shoulders','Triceps','Back','Upper Back','Lower Back','Biceps','Core','Legs','Calves','Glutes','Cardio','Full Body'];

// ═══════════════════════════════════════════════════════════
// STORAGE
// ═══════════════════════════════════════════════════════════
const ls = (k,d) => { try{return JSON.parse(localStorage.getItem(k))||d}catch{return d} };

// ═══════════════════════════════════════════════════════════
// IMAGE PERSISTENCE — localStorage
// ═══════════════════════════════════════════════════════════
// Saves a base64 image (from file upload) to localStorage
function saveImageToStorage(key, dataUrl){
  try { localStorage.setItem('batak_' + key, dataUrl); } catch(e) {
    // localStorage full (base64 images are large) — warn user
    toast('Storage full! Try clearing old images.', 'orange');
  }
}

// Loads all saved images from localStorage and applies them to data on startup
function loadSavedImages(){
  // --- Exercise images ---
  ALL_EXERCISES.forEach(ex => {
    const saved = localStorage.getItem('batak_ex_img_' + ex.name);
    if(saved){
      ex.image = saved;
      // Apply to all workout exercises with same name
      WORKOUTS.forEach(w => w.exercises.forEach(we => { if(we.name === ex.name) we.image = saved; }));
    }
  });
  // --- Workout cover images ---
  WORKOUTS.forEach(w => {
    const saved = localStorage.getItem('batak_wkt_img_' + w.id);
    if(saved) w.image = saved;
  });
}
const ss = (k,v) => localStorage.setItem(k,JSON.stringify(v));

// ── XSS escape helper ──────────────────────────────────────
function esc(str){
  const d=document.createElement('div');
  d.textContent=String(str??'');
  return d.innerHTML;
}

// ── Data store for onclick-safe ID lookups ─────────────────
const _dataStore = new Map();
function storeData(id, obj){ _dataStore.set(id, obj); return id; }
function getData(id){ return _dataStore.get(id); }

// ── Per-user keyed storage ─────────────────────────────────
function userKey(k){
  const u = ls('fg_auth_user', null);
  if(u && u.email) return k + '_' + u.email.replace(/[^a-z0-9]/gi,'_');
  return k + '_guest';
}
function uls(k,d){ return ls(userKey(k),d); }
function uss(k,v){ return ss(userKey(k),v); }

// Load all user-scoped data (called on login/signup/logout/init)
function loadUserData(){
  history       = uls('fg_hist',[]);
  userData      = uls('fg_user',{joinDate: new Date().toISOString().split('T')[0], bestStreak:0});
  weekGoal      = uls('fg_goal',{workouts:5,calories:2000});
  nutGoals      = uls('fg_nutgoals',{calories:2000,protein:150,carbs:250,fat:65});
  nutLogs       = uls('fg_nutlogs',{});
  waterData     = uls('fg_water',{});
  customWorkouts= uls('fg_custom',[]);
  pruneOldLogs();
}

let history    = [];
let userData   = {};
let weekGoal   = {};

// ═══════════════════════════════════════════════════════════
// CLOCK
// ═══════════════════════════════════════════════════════════
function tick(){
  const d=new Date();
  document.getElementById('clock').textContent=d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  const h=d.getHours();
  const g=h<12?'GOOD MORNING':h<17?'GOOD AFTERNOON':'GOOD EVENING';
  document.getElementById('home-greeting').textContent=g;
}
tick(); setInterval(tick,60000);

// ═══════════════════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════════════════
const PAGES = ['home','workouts','exercises','history','profile','nutrition','calendar'];
let curPage = 'home';
const nbMap = {home:'nb-home',workouts:'nb-workouts',exercises:'nb-workouts',nutrition:'nb-nutrition',profile:'nb-profile',history:'nb-home',calendar:'nb-calendar'};

function goTo(page){
  if(page===curPage) return;
  const prev = document.getElementById('s-'+curPage);
  const next = document.getElementById('s-'+page);
  prev.classList.remove('active'); prev.classList.add('exit');
  setTimeout(()=>prev.classList.remove('exit'),300);
  next.classList.add('active');
  curPage = page;
  document.querySelectorAll('.nb').forEach(b=>b.classList.remove('active'));
  if(nbMap[page]) document.getElementById(nbMap[page]).classList.add('active');
  if(page==='home')      renderHome();
  if(page==='workouts')  renderWorkouts();
  if(page==='exercises') renderExercises();
  if(page==='history')   renderHistory();
  if(page==='profile')   renderProfile();
  if(page==='nutrition') renderNutrition();
  if(page==='calendar')  renderCalendar();
}

// ═══════════════════════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════════════════════
function toast(msg, type = 'success'){
  const t = document.getElementById('toast');
  t.innerHTML = (type === 'success' ? '✅' : '🔥') + ' ' + msg;
  t.className = 'toast show ' + type;
  setTimeout(() => t.classList.remove('show'), 3000);
}
// ═══════════════════════════════════════════════════════════
// HOME
// ═══════════════════════════════════════════════════════════
function getThisWeek(){
  const now=new Date(); const day=now.getDay();
  const mon=new Date(now); mon.setDate(now.getDate()-((day+6)%7));
  const sun=new Date(mon); sun.setDate(mon.getDate()+6);
  return history.filter(h=>{
    const d=new Date(h.date);
    return d>=mon && d<=sun;
  });
}
function getStreak(){
  if(!history.length) return 0;
  const sorted=[...history].sort((a,b)=>new Date(b.date)-new Date(a.date));
  const todayStr=new Date().toISOString().split('T')[0];
  const dates=[...new Set(sorted.map(h=>h.date))];
  // Only start streak from today if there's actually a workout today
  let streak=0;
  let cur=new Date(dates[0]); cur.setHours(0,0,0,0);
  // If the most recent workout isn't today or yesterday, streak is 0
  const todayDate=new Date(); todayDate.setHours(0,0,0,0);
  const gapFromToday=(todayDate-cur)/(1000*60*60*24);
  if(gapFromToday>1) return 0;
  for(let i=0;i<dates.length;i++){
    const d=new Date(dates[i]); d.setHours(0,0,0,0);
    if(i===0){ streak=1; cur=d; continue; }
    const diff=(cur-d)/(1000*60*60*24);
    if(diff===1){ streak++; cur=d; } else break;
  }
  return streak;
}
function renderHome(){
  const week=getThisWeek();
  const totalWorkouts=history.length;
  const totalMins=history.reduce((s,h)=>s+h.duration,0);
  const totalCal=history.reduce((s,h)=>s+h.calories,0);
  const streak=getStreak();
  const weekCal=week.reduce((s,h)=>s+h.calories,0);

  document.getElementById('h-workouts').textContent=totalWorkouts;
  document.getElementById('h-mins').textContent=totalMins;
  document.getElementById('h-cal').textContent=totalCal;
  document.getElementById('streak-label').textContent=`🔥 ${streak} DAY STREAK`;
  document.getElementById('hero-sub-text').textContent=totalWorkouts>0?`${totalWorkouts} workouts completed!`:'Start your first workout!';
  document.getElementById('home-date').textContent=new Date().toLocaleDateString([],{weekday:'long',month:'long',day:'numeric'});

  // Rings
  const wgW = weekGoal.workouts||5, wgC = weekGoal.calories||2000;
  drawRing('ring-workouts', week.length/wgW, '#ff6b2b');
  drawRing('ring-calories', weekCal/wgC, '#00d4ff');
  document.getElementById('ring-w-val').textContent=`${week.length} / ${wgW} this week`;
  document.getElementById('ring-c-val').textContent=`${weekCal} / ${wgC} kcal`;

  // Today's workouts
  const rec=WORKOUTS.slice(0,3);
  const el=document.getElementById('today-workouts');
  el.innerHTML=rec.map(w=>`
    <div class="workout-card-sm px22" onclick="showWorkoutSheet('${esc(w.id)}')">
      <div class="wc-icon" style="background:${esc(w.color)}20;border:1px solid ${esc(w.color)}30;overflow:hidden;">${w.image?`<img src="${esc(w.image)}" alt="${esc(w.name)}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;">`:esc(w.emoji)}</div>
      <div class="wc-info">
        <div class="wc-name">${esc(w.name)}</div>
        <div class="wc-meta">${esc(w.exercises.length)} exercises · ${esc(w.duration)} min · ${esc(w.calories)} kcal</div>
      </div>
      <div class="wc-badge badge-orange">${esc(w.difficulty)}</div>
    </div>`).join('');

  drawWeekChart();
}

function drawRing(id, pct, color){
  const c=document.getElementById(id);
  if(!c) return;
  const ctx=c.getContext('2d'), S=52, cx=26, cy=26, R=20;
  ctx.clearRect(0,0,S,S);
  ctx.beginPath(); ctx.arc(cx,cy,R,-Math.PI/2,Math.PI*2-Math.PI/2); ctx.strokeStyle='rgba(255,255,255,0.06)'; ctx.lineWidth=5; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx,cy,R,-Math.PI/2,(Math.PI*2*Math.min(pct,1))-Math.PI/2); ctx.strokeStyle=color; ctx.lineWidth=5; ctx.lineCap='round'; ctx.stroke();
}

function drawWeekChart(){
  const c=document.getElementById('week-chart'); if(!c) return;
  const W=c.offsetWidth||349, H=120;
  c.width=W*2; c.height=H*2; c.style.width=W+'px'; c.style.height=H+'px';
  const ctx=c.getContext('2d'); ctx.scale(2,2);
  const days=[]; const labels=[]; const vals=[];
  for(let i=6;i>=0;i--){
    const d=new Date(); d.setDate(d.getDate()-i);
    const ds=d.toISOString().split('T')[0];
    days.push(ds);
    labels.push(d.toLocaleDateString([],{weekday:'short'}).toUpperCase()[0]);
    vals.push(history.filter(h=>h.date===ds).length);
  }
  const maxV=Math.max(...vals,1);
  const todayStr=new Date().toISOString().split('T')[0];
  const slot=W/7, bw=Math.min(slot*0.48,28);
  const padB=28, padT=12;
  ctx.clearRect(0,0,W,H);

  days.forEach((d,i)=>{
    const cx=i*slot+slot/2;
    const x=cx-bw/2;
    const isToday=d===todayStr;
    const hasData=vals[i]>0;
    const bh=hasData?(vals[i]/maxV)*(H-padT-padB):5;
    const y=H-padB-bh;
    const r=6;

    // Bar shadow/glow under bar
    if(hasData){
      ctx.save();
      ctx.shadowColor=isToday?'rgba(255,107,43,0.5)':'rgba(0,212,255,0.35)';
      ctx.shadowBlur=10;
      // Gradient fill
      const gr=ctx.createLinearGradient(0,y,0,H-padB);
      if(isToday){
        gr.addColorStop(0,'rgba(255,107,43,1)');
        gr.addColorStop(1,'rgba(255,107,43,0.55)');
      } else {
        gr.addColorStop(0,'rgba(0,212,255,0.9)');
        gr.addColorStop(1,'rgba(0,212,255,0.4)');
      }
      ctx.fillStyle=gr;
      ctx.beginPath();
      ctx.moveTo(x+r,y); ctx.lineTo(x+bw-r,y);
      ctx.quadraticCurveTo(x+bw,y,x+bw,y+r);
      ctx.lineTo(x+bw,H-padB); ctx.lineTo(x,H-padB);
      ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y);
      ctx.fill();
      ctx.restore();
      // Value label above bar
      ctx.fillStyle=isToday?'rgba(255,107,43,0.9)':'rgba(0,212,255,0.8)';
      ctx.font='bold 8px "DM Mono",monospace';
      ctx.textAlign='center';
      ctx.fillText(vals[i]+'x', cx, y-4);
    } else {
      // Empty bar placeholder
      ctx.fillStyle='rgba(255,255,255,0.05)';
      ctx.beginPath();
      ctx.moveTo(x+r,y); ctx.lineTo(x+bw-r,y);
      ctx.quadraticCurveTo(x+bw,y,x+bw,y+r);
      ctx.lineTo(x+bw,H-padB); ctx.lineTo(x,H-padB);
      ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y);
      ctx.fill();
    }

    // Day label
    const isActive=isToday||hasData;
    ctx.fillStyle=isToday?'rgba(255,107,43,0.95)':isActive?'rgba(255,255,255,0.7)':'rgba(255,255,255,0.25)';
    ctx.font=(isToday?'bold ':'')+'9px "Space Grotesk",sans-serif';
    ctx.textAlign='center';
    ctx.fillText(labels[i], cx, H-8);

    // Today dot indicator
    if(isToday){
      ctx.beginPath(); ctx.arc(cx,H-3,2,0,Math.PI*2);
      ctx.fillStyle='rgba(255,107,43,0.9)'; ctx.fill();
    }
  });
}

// ═══════════════════════════════════════════════════════════
// WORKOUTS
// ═══════════════════════════════════════════════════════════
let planFilter='All';
function filterPlans(cat){
  planFilter=cat;
  document.querySelectorAll('.plan-tab').forEach(t=>{
    t.classList.toggle('active',t.textContent===cat);
  });
  renderWorkouts();
}
function renderWorkouts(){
  const allWorkouts=[...WORKOUTS,...customWorkouts];
  const filtered = planFilter==='All'?allWorkouts:allWorkouts.filter(w=>w.category===planFilter);
  filtered.forEach(w=>storeData(w.id,w));
  document.getElementById('workout-list').innerHTML = (filtered.length?filtered.map(w=>`
    <div class="workout-big-card" onclick="showWorkoutSheet('${esc(w.id)}')">
      <div class="wbc-img" style="background:${esc(w.color)}18;overflow:hidden;border-radius:12px;">${w.image?`<img src="${esc(w.image)}" alt="${esc(w.name)}" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">`:esc(w.emoji)}</div>
      <div class="wbc-body">
        <div style="display:flex;align-items:center;gap:8px;">
          <div class="wbc-name">${esc(w.name)}</div>
          ${w.custom?'<span style="font-size:0.6rem;font-weight:700;padding:2px 8px;border-radius:99px;background:rgba(196,77,255,0.15);color:var(--purple);">CUSTOM</span>':''}
        </div>
        <div class="wbc-meta">${esc(w.exercises.length)} exercises · ${esc(w.duration)} min · ~${esc(w.calories)} kcal</div>
        <div class="wbc-tags">
          <span class="tag" style="background:${esc(w.color)}20;color:${esc(w.color)}">${esc(w.category)}</span>
          <span class="tag" style="background:rgba(255,255,255,0.06);color:var(--muted2)">${esc(w.difficulty)}</span>
          <span class="tag" style="background:rgba(57,211,83,0.12);color:var(--green)">${esc(w.duration)} min</span>
        </div>
      </div>
    </div>`).join(''):'<div style="text-align:center;padding:48px 22px;color:var(--muted)"><div style="font-size:2.5rem;margin-bottom:10px">🏋️</div><div>No workouts in this category yet.</div></div>')
  + `<div style="margin:8px 22px 16px;">
      <div onclick="openBuilder()" style="border:1.5px dashed rgba(0,255,136,0.2);border-radius:16px;padding:18px;text-align:center;cursor:pointer;color:var(--neon);font-weight:700;font-size:0.88rem;transition:background 0.2s;" onmouseenter="this.style.background='rgba(255,107,43,0.05)'" onmouseleave="this.style.background='transparent'">
        ✏️ Create Custom Workout
      </div>
    </div>`;
}

function showWorkoutSheet(id){
  const w=[...WORKOUTS,...customWorkouts].find(x=>x.id===id);
  if(!w) return;
  storeData(w.id, w);
  const sh=document.getElementById('sheet');
  document.getElementById('sheet-content').innerHTML=`
    <div class="sheet-handle"></div>
    <div style="position:relative;width:100%;height:140px;border-radius:16px;overflow:hidden;margin-bottom:14px;background:var(--s2);">
      ${w.image
        ? `<img src="${esc(w.image)}" id="workout-sheet-img-${esc(w.id)}" alt="${esc(w.name)}" style="width:100%;height:100%;object-fit:cover;">`
        : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:3.5rem;">${esc(w.emoji)}</div>`}
      <div style="position:absolute;bottom:0;left:0;right:0;background:linear-gradient(transparent,rgba(0,0,0,0.7));padding:12px 14px;">
        <div style="font-size:1.1rem;font-weight:800;color:#fff;">${esc(w.name)}</div>
      </div>
      <label style="position:absolute;top:8px;right:8px;background:rgba(0,0,0,0.6);border-radius:99px;padding:4px 10px;cursor:pointer;font-size:0.65rem;color:#fff;font-weight:700;backdrop-filter:blur(4px);">
        📷 Change
        <input type="file" accept="image/*" style="display:none;" onchange="handleWorkoutImageUpload(event,'${esc(w.id)}')">
      </label>
    </div>
    <div style="display:flex;gap:10px;margin-bottom:16px;">
      <span class="tag" style="background:${esc(w.color)}20;color:${esc(w.color)};padding:5px 12px;border-radius:99px;font-size:0.72rem;font-weight:700">${esc(w.category)}</span>
      <span class="tag" style="background:rgba(255,255,255,0.06);color:var(--muted2);padding:5px 12px;border-radius:99px;font-size:0.72rem;font-weight:700">${esc(w.difficulty)}</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:18px;">
      <div style="background:var(--s2);border-radius:12px;padding:12px;text-align:center;border:1px solid var(--border);">
        <div style="font-family:'DM Mono',monospace;font-size:1.1rem;color:var(--neon)">${esc(w.exercises.length)}</div>
        <div style="font-size:0.62rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--muted2);margin-top:2px">Exercises</div>
      </div>
      <div style="background:var(--s2);border-radius:12px;padding:12px;text-align:center;border:1px solid var(--border);">
        <div style="font-family:'DM Mono',monospace;font-size:1.1rem;color:var(--cyan)">${esc(w.duration)}</div>
        <div style="font-size:0.62rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--muted2);margin-top:2px">Minutes</div>
      </div>
      <div style="background:var(--s2);border-radius:12px;padding:12px;text-align:center;border:1px solid var(--border);">
        <div style="font-family:'DM Mono',monospace;font-size:1.1rem;color:var(--green)">${esc(w.calories)}</div>
        <div style="font-size:0.62rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--muted2);margin-top:2px">Calories</div>
      </div>
    </div>
    <div style="margin-bottom:18px;">
      ${w.exercises.map((e,i)=>`
        <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);">
          <div style="width:40px;height:40px;border-radius:8px;background:var(--s3);overflow:hidden;flex-shrink:0">${e.image?`<img src="${esc(e.image)}" alt="${esc(e.name)}" style="width:100%;height:100%;object-fit:cover;">`:esc(e.icon)}</div>
          <div style="flex:1">
            <div style="font-size:0.85rem;font-weight:700;color:var(--text)">${esc(e.name)}</div>
            <div style="font-size:0.7rem;color:var(--muted2)">${e.type==='timed'?esc(e.duration)+'s':esc(e.sets)+'×'+esc(e.reps)+' reps'} · ${esc(e.muscle)}</div>
          </div>
        </div>`).join('')}
    </div>
    <button class="sheet-btn primary" onclick="startWorkout('${esc(w.id)}')">▶ START WORKOUT</button>
    ${w.custom?`<button class="sheet-btn ghost" onclick="openBuilderById('${esc(w.id)}')" style="background:rgba(196,77,255,0.1);color:var(--purple);border:1px solid rgba(196,77,255,0.2);">✏️ Edit Workout</button>
    <button class="sheet-btn ghost" onclick="deleteCustomWorkout('${esc(w.id)}')" style="background:var(--red-dim);color:var(--red);">🗑 Delete Workout</button>`:''}
    <button class="sheet-btn ghost" onclick="closeSheet()">Cancel</button>`;
  sh.classList.add('open');
}

function openBuilderById(id){ openBuilder(getData(id)); }
function closeSheet(){document.getElementById('sheet').classList.remove('open');}
document.getElementById('sheet').addEventListener('click',e=>{if(e.target===document.getElementById('sheet'))closeSheet();});

// ═══════════════════════════════════════════════════════════
// EXERCISES
// ═══════════════════════════════════════════════════════════
let muscleFilter='All', searchQ='';
function renderExercises(){
  // Chips
  document.getElementById('muscle-chips').innerHTML=MUSCLES.map(m=>`
    <button class="chip ${m===muscleFilter?'active':''}" onclick="filterMuscle('${m}')">${m}</button>`).join('');
  filterExercises();
}
function filterMuscle(m){ muscleFilter=m; renderExercises(); }
function filterExercises(){
  searchQ=document.getElementById('ex-search')?.value?.toLowerCase()||'';
  let list=ALL_EXERCISES;
  if(muscleFilter!=='All') list=list.filter(e=>e.muscle===muscleFilter||e.muscle.includes(muscleFilter));
  if(searchQ) list=list.filter(e=>e.name.toLowerCase().includes(searchQ));
  const diffClass={beginner:'diff-b',intermediate:'diff-i',advanced:'diff-a'};
  document.getElementById('ex-grid').innerHTML=list.map(e=>`
    <div class="ex-card" onclick="openExercisePopup('${esc(e.name)}')">
      <div class="ex-icon">${e.image?`<img src="${e.image}" alt="${e.name}" style="width:52px;height:52px;object-fit:cover;border-radius:10px;">`:e.icon}</div>
      <div class="ex-info">
        <div class="ex-name">${e.name}</div>
        <div class="ex-muscle">🎯 ${e.muscle}</div>
      </div>
      <div class="ex-diff ${diffClass[e.difficulty]||'diff-b'}">${e.difficulty}</div>
    </div>`).join('');
}
//pop up function\\
function openExercisePopup(name){
  const e = ALL_EXERCISES.find(x => x.name === name);
  if(!e) return;

  const popup = document.getElementById('exercise-popup');
  const content = document.getElementById('ex-popup-content');

  content.innerHTML = `
    <div style="text-align:center;">
      <div style="width:100%;height:160px;border-radius:14px;overflow:hidden;margin-bottom:14px;background:var(--s2);">
        ${e.image
          ? `<img src="${e.image}" alt="${e.name}" id="ex-popup-img" style="width:100%;height:100%;object-fit:cover;border-radius:14px;">`
          : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:3rem;">${e.icon}</div>`}
      </div>
      <div style="font-size:0.65rem;color:var(--muted);margin-bottom:6px;font-family:var(--font-mono);letter-spacing:0.08em;">TAP IMAGE TO CHANGE PHOTO</div>
      <input type="file" id="ex-img-input" accept="image/*" style="display:none;" onchange="handleExerciseImageUpload(event,'${e.name}')">
      <div onclick="document.getElementById('ex-img-input').click()" style="cursor:pointer;display:inline-block;margin-bottom:12px;">
        <span style="font-size:0.72rem;color:var(--orange);font-weight:700;border:1px solid rgba(255,107,43,0.3);padding:4px 12px;border-radius:99px;">📷 Upload Image</span>
      </div>
      <div style="font-size:1.5rem;font-weight:800;color:var(--text);margin-bottom:4px;">${e.name}</div>
      <div style="color:var(--muted2);margin-bottom:12px;font-size:0.82rem;">🎯 ${e.muscle}</div>
      <div style="margin-bottom:16px;">
        <span class="tag">${e.difficulty}</span>
      </div>
      <button class="sheet-btn primary" onclick="addExerciseToBuilder('${e.name}')">
        ➕ Add to Workout
      </button>
      <button class="sheet-btn ghost" onclick="closeExercisePopup()">Close</button>
    </div>
  `;

  popup.classList.add('open');
}

function closeExercisePopup(){
  document.getElementById('exercise-popup').classList.remove('open');
}

// Handle custom image upload for exercises
function handleExerciseImageUpload(event, exerciseName){
  const file = event.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(e){
    const dataUrl = e.target.result;
    // Update in-memory data
    const ex = ALL_EXERCISES.find(x => x.name === exerciseName);
    if(ex) ex.image = dataUrl;
    WORKOUTS.forEach(w => w.exercises.forEach(we => { if(we.name === exerciseName) we.image = dataUrl; }));
    customWorkouts.forEach(w => w.exercises.forEach(we => { if(we.name === exerciseName) we.image = dataUrl; }));
    // ✅ SAVE TO localStorage — persists across refreshes
    saveImageToStorage('ex_img_' + exerciseName, dataUrl);
    // Update popup image live
    const img = document.getElementById('ex-popup-img');
    if(img) img.src = dataUrl;
    toast('Image saved permanently! ✓', 'success');
  };
  reader.readAsDataURL(file);
}

// Close when tapping background
document.getElementById('exercise-popup').addEventListener('click', e=>{
  if(e.target.id === 'exercise-popup'){
    closeExercisePopup();
  }
});

//pop up\\
function addExerciseToBuilder(name){
  const exercise = ALL_EXERCISES.find(e => e.name === name);
  if(!exercise) return;

  selectedExercise = exercise;
  closeExercisePopup();
  openBuilder();

  toast('Added: ' + exercise.name);
}

// Handle custom image upload for workouts
function handleWorkoutImageUpload(event, workoutId){
  const file = event.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(e){
    const dataUrl = e.target.result;
    const allW = [...WORKOUTS, ...customWorkouts];
    const w = allW.find(x => x.id === workoutId);
    if(w) w.image = dataUrl;
    // ✅ SAVE TO localStorage — persists across refreshes
    saveImageToStorage('wkt_img_' + workoutId, dataUrl);
    const img = document.getElementById('workout-sheet-img-' + workoutId);
    if(img){ img.src = dataUrl; } else {
      showWorkoutSheet(workoutId);
    }
    toast('Workout image saved permanently! ✓', 'success');
  };
  reader.readAsDataURL(file);
}
// ═══════════════════════════════════════════════════════════
function renderHistory(){
  const el=document.getElementById('history-list');
  document.getElementById('hist-sub').textContent=`${history.length} workout${history.length!==1?'s':''} logged`;
  if(!history.length){
    el.innerHTML='<div style="text-align:center;padding:60px 22px;color:var(--muted)"><div style="font-size:3rem;margin-bottom:12px">📋</div><div style="font-size:0.88rem">No workouts yet.<br>Complete your first one!</div></div>';
    return;
  }
  const sorted=[...history].sort((a,b)=>new Date(b.date)-new Date(a.date));
  el.innerHTML=sorted.map((h,i)=>`
    <div class="hist-card">
      <div class="hist-top">
        <div>
          <div class="hist-name">${esc(h.workoutName)}</div>
          <div class="hist-date">${esc(new Date(h.date+'T12:00:00').toLocaleDateString([],{weekday:'short',month:'short',day:'numeric',year:'numeric'}))}</div>
        </div>
        <div style="font-size:1.5rem">${esc(h.emoji||'💪')}</div>
      </div>
      <div class="hist-stats">
        <div class="hs-item">⏱ <span>${esc(h.duration)}</span> min</div>
        <div class="hs-item">🔥 <span>${esc(h.calories)}</span> kcal</div>
        <div class="hs-item">💪 <span>${esc(h.exercises)}</span> exercises</div>
      </div>
    </div>`).join('');
}

// ═══════════════════════════════════════════════════════════
// PROFILE
// ═══════════════════════════════════════════════════════════
const ACHIEVEMENTS = [
  {id:'first',    name:'First Rep',   icon:'🌟', desc:'Complete first workout', check:h=>h.length>=1},
  {id:'week',     name:'Week Warrior',icon:'📅', desc:'7 workouts',            check:h=>h.length>=7},
  {id:'fire',     name:'On Fire',     icon:'🔥', desc:'3-day streak',          check:(h,s)=>s>=3},
  {id:'iron',     name:'Iron Will',   icon:'🏆', desc:'20 workouts',           check:h=>h.length>=20},
  {id:'century',  name:'Century',     icon:'💯', desc:'100 workouts',          check:h=>h.length>=100},
  {id:'calorie',  name:'Calorie King',icon:'⚡', desc:'10,000 kcal burned',   check:h=>h.reduce((s,x)=>s+x.calories,0)>=10000},
];
function renderProfile(){
  loadAvatar();
  const totalW=history.length;
  const totalM=history.reduce((s,h)=>s+h.duration,0);
  const totalC=history.reduce((s,h)=>s+h.calories,0);
  const streak=getStreak();
  const best=Math.max(streak, userData.bestStreak||0);
  const week=getThisWeek();
  const weekCal=week.reduce((s,h)=>s+h.calories,0);

  const level = totalW>=50?'ELITE':totalW>=20?'ADVANCED':totalW>=10?'INTERMEDIATE':'BEGINNER';
  document.getElementById('prof-level').textContent=level;
  document.getElementById('prof-since').textContent=`Member since ${new Date(userData.joinDate).toLocaleDateString([],{month:'long',year:'numeric'})}`;
  document.getElementById('pg-total').textContent=totalW;
  document.getElementById('pg-mins').textContent=totalM;
  document.getElementById('pg-cal').textContent=totalC;
  document.getElementById('pg-streak').textContent=best;

  // Achievements
  document.getElementById('achievements').innerHTML=ACHIEVEMENTS.map(a=>{
    const unlocked=a.check(history,streak);
    return `<div class="ach-card ${unlocked?'unlocked':''}">
      <div class="ach-icon">${a.icon}</div>
      <div class="ach-name">${a.name}</div>
      <div class="ach-status">${unlocked?'✓ Unlocked':'Locked'}</div>
    </div>`;
  }).join('');

  // Goals
  const goals=[
    {name:'Workouts / Week', val:week.length, target:weekGoal.workouts||5, color:'var(--orange)', glow:'var(--orange-glow)', icon:'🏋️'},
    {name:'Calories / Week',  val:weekCal,     target:weekGoal.calories||2000, color:'var(--cyan)',   glow:'var(--cyan-glow)',   icon:'🔥'},
    {name:'Total Workouts',   val:totalW,      target:50,                color:'var(--purple)', glow:'rgba(191,90,242,0.3)', icon:'🏆'},
  ];
  const R=18, CIRC2=2*Math.PI*R;
  document.getElementById('goals-list').innerHTML=goals.map(g=>{
    const pct=Math.min(g.val/g.target,1);
    const dash=CIRC2*pct;
    const gap=CIRC2-dash;
    const over=g.val>g.target;
    const label=over?'DONE!':Math.round(pct*100)+'%';
    return `<div class="goal-item">
      <div class="goal-ring-wrap">
        <svg width="44" height="44" viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="${R}" fill="none" stroke="var(--s3)" stroke-width="3.5"/>
          <circle cx="22" cy="22" r="${R}" fill="none" stroke="${g.color}" stroke-width="3.5"
            stroke-linecap="round"
            stroke-dasharray="${dash} ${gap}"
            transform="rotate(-90 22 22)"
            style="filter:drop-shadow(0 0 4px ${g.glow});transition:stroke-dasharray 0.9s cubic-bezier(0.4,0,0.2,1)"/>
        </svg>
        <div class="goal-ring-pct" style="color:${g.color};font-size:0.5rem;">${label}</div>
      </div>
      <div class="goal-info">
        <div class="goal-header">
          <div class="goal-name">${g.icon} ${g.name}</div>
          <div class="goal-prog" style="color:${g.color}">${g.val}<span style="color:var(--muted2)"> / ${g.target}</span></div>
        </div>
        <div class="goal-bar"><div class="goal-fill" style="width:${pct*100}%;background:${g.color};box-shadow:0 0 8px ${g.glow};"></div></div>
      </div>
    </div>`;
  }).join('');

  drawMonthChart();
}

function drawMonthChart(){
  const c=document.getElementById('month-chart'); if(!c) return;
  const W=c.offsetWidth||349, H=130;
  c.width=W*2; c.height=H*2; c.style.width=W+'px'; c.style.height=H+'px';
  const ctx=c.getContext('2d'); ctx.scale(2,2);
  const weeks=[]; const labels=[];
  for(let i=3;i>=0;i--){
    const d=new Date(); d.setDate(d.getDate()-i*7);
    labels.push(d.toLocaleDateString([],{month:'short',day:'numeric'}));
    const start=new Date(d); start.setDate(d.getDate()-7);
    weeks.push(history.filter(h=>{ const hd=new Date(h.date); return hd>=start && hd<=d; }).length);
  }
  const maxV=Math.max(...weeks,1);
  const padL=12, padR=12, padT=18, padB=26;
  const iW=W-padL-padR, iH=H-padT-padB;
  const pts=weeks.map((v,i)=>({
    x:padL+i*(iW/(weeks.length-1)),
    y:padT+iH*(1-v/maxV)
  }));
  ctx.clearRect(0,0,W,H);

  // Subtle horizontal grid lines
  ctx.strokeStyle='rgba(255,255,255,0.04)';
  ctx.lineWidth=1;
  for(let g=0;g<=3;g++){
    const gy=padT+iH*(g/3);
    ctx.beginPath(); ctx.moveTo(padL,gy); ctx.lineTo(W-padR,gy); ctx.stroke();
  }

  // Area gradient fill using bezier
  ctx.beginPath();
  pts.forEach((p,i)=>{
    if(i===0){ ctx.moveTo(p.x,p.y); return; }
    const prev=pts[i-1];
    const cpx=(prev.x+p.x)/2;
    ctx.bezierCurveTo(cpx,prev.y,cpx,p.y,p.x,p.y);
  });
  ctx.lineTo(pts[pts.length-1].x,H-padB);
  ctx.lineTo(pts[0].x,H-padB);
  ctx.closePath();
  const areaGrad=ctx.createLinearGradient(0,padT,0,H-padB);
  areaGrad.addColorStop(0,'rgba(196,77,255,0.28)');
  areaGrad.addColorStop(0.7,'rgba(196,77,255,0.06)');
  areaGrad.addColorStop(1,'transparent');
  ctx.fillStyle=areaGrad; ctx.fill();

  // Bezier line with glow
  ctx.save();
  ctx.shadowColor='rgba(196,77,255,0.6)'; ctx.shadowBlur=8;
  ctx.beginPath();
  pts.forEach((p,i)=>{
    if(i===0){ ctx.moveTo(p.x,p.y); return; }
    const prev=pts[i-1];
    const cpx=(prev.x+p.x)/2;
    ctx.bezierCurveTo(cpx,prev.y,cpx,p.y,p.x,p.y);
  });
  ctx.strokeStyle='#c44dff'; ctx.lineWidth=2.5; ctx.lineJoin='round'; ctx.stroke();
  ctx.restore();

  // Dots + value labels
  pts.forEach((p,i)=>{
    // Outer ring
    ctx.beginPath(); ctx.arc(p.x,p.y,5,0,Math.PI*2);
    ctx.fillStyle='rgba(196,77,255,0.2)'; ctx.fill();
    // Inner dot
    ctx.beginPath(); ctx.arc(p.x,p.y,3,0,Math.PI*2);
    ctx.fillStyle='#c44dff'; ctx.fill();
    ctx.beginPath(); ctx.arc(p.x,p.y,1.5,0,Math.PI*2);
    ctx.fillStyle='#fff'; ctx.fill();
    // Value above dot
    if(weeks[i]>0){
      ctx.fillStyle='rgba(196,77,255,0.9)';
      ctx.font='bold 8px "DM Mono",monospace';
      ctx.textAlign='center';
      ctx.fillText(weeks[i], p.x, p.y-9);
    }
    // Date label below
    ctx.fillStyle='rgba(255,255,255,0.35)';
    ctx.font='8px "Space Grotesk",sans-serif';
    ctx.textAlign='center';
    ctx.fillText(labels[i], p.x, H-8);
  });
}

// ═══════════════════════════════════════════════════════════
// SOUND ENGINE
// ═══════════════════════════════════════════════════════════
let _ac = null;
function getAC(){
  if(!_ac) _ac = new (window.AudioContext || window.webkitAudioContext)();
  if(_ac.state === 'suspended') _ac.resume();
  return _ac;
}
document.addEventListener('touchstart', ()=>{ try{ getAC(); }catch(e){} }, { once:true });
document.addEventListener('click',      ()=>{ try{ getAC(); }catch(e){} }, { once:true });

function playTone(freq, dur, type='sine', vol=0.25, delay=0){
  try{
    const ac=getAC();
    const osc=ac.createOscillator();
    const gain=ac.createGain();
    osc.connect(gain); gain.connect(ac.destination);
    osc.type=type; osc.frequency.value=freq;
    const t=ac.currentTime+delay;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t+0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t+dur);
    osc.start(t); osc.stop(t+dur+0.05);
  }catch(e){}
}
function playChord(notes, dur, type='sine', vol=0.18, delay=0){
  notes.forEach(f => playTone(f, dur, type, vol, delay));
}

// Soft tick every second
function soundTick(){ playTone(880, 0.06, 'sine', 0.07); }

// Urgent 3-2-1 countdown beeps
function soundCountdown(s){
  if(s===3) playTone(660, 0.12, 'square', 0.18);
  if(s===2) playTone(660, 0.14, 'square', 0.22);
  if(s===1) playTone(880, 0.18, 'square', 0.28);
}

// Triumphant ascending arpeggio when exercise timer ends
function soundTimerDone(){
  [523,659,784,1047].forEach((f,i) => playTone(f, 0.22, 'triangle', 0.22, i*0.1));
  setTimeout(()=> playChord([523,659,784], 0.4, 'triangle', 0.15), 450);
}

// Short positive chirp when a set is marked done
function soundSetDone(){
  playTone(784,  0.08, 'sine', 0.2);
  playTone(1047, 0.12, 'sine', 0.18, 0.09);
}

// Quiet tick during rest
function soundRestTick(){ playTone(440, 0.05, 'sine', 0.05); }

// Rest 3-2-1 countdown
function soundRestCountdown(s){
  if(s===3) playTone(523, 0.10, 'sine', 0.14);
  if(s===2) playTone(523, 0.10, 'sine', 0.18);
  if(s===1) playTone(659, 0.15, 'sine', 0.22);
}

// Bright double-ping when rest ends
function soundRestDone(){
  playTone(880,  0.12, 'sine', 0.22);
  playTone(1174, 0.18, 'sine', 0.20, 0.13);
}

// Full celebration fanfare when workout is complete
function soundWorkoutDone(){
  [261,329,392,523,659,784,1047].forEach((f,i)=>
    playTone(f, 0.18, 'triangle', 0.2, i*0.08)
  );
  setTimeout(()=>{
    playChord([523,659,784,1047], 0.7, 'triangle', 0.18);
    playTone(1568, 0.5, 'sine', 0.12, 0.05);
  }, 620);
}

// Ready tone when a new exercise loads
function soundExerciseStart(){
  playTone(659, 0.08, 'sine', 0.15);
  playTone(523, 0.12, 'sine', 0.12, 0.09);
}

// ═══════════════════════════════════════════════════════════
// ACTIVE WORKOUT
// ═══════════════════════════════════════════════════════════
let AW = {
  workout:null, exIdx:0, setData:[],
  timerInterval:null, timerSecs:0, timerMax:0, timerRunning:false,
  restInterval:null, restSecs:0,
  startTime:null
};

function startWorkout(id){
  closeSheet();
  const w=[...WORKOUTS,...customWorkouts].find(x=>x.id===id);
  if(!w) return;
  AW.workout=w;
  AW.exIdx=0;
  AW.startTime=Date.now();
  AW.timerInterval=null; AW.timerRunning=false;
  document.getElementById('aw-title').textContent=w.name.toUpperCase();
  document.getElementById('active-screen').classList.add('open');
  loadExercise(0);
}

function loadExercise(idx){
  const w=AW.workout;
  const ex=w.exercises[idx];
  if(!ex) return;
  AW.exIdx=idx;
  // Progress
  const pct=idx/w.exercises.length*100;
  document.getElementById('aw-prog-fill').style.width=pct+'%';
  document.getElementById('aw-progress-text').textContent=`Exercise ${idx+1} of ${w.exercises.length}`;
  // Icon / name
  const iconEl = document.getElementById('aw-ex-icon');
  if(ex.image){
    iconEl.innerHTML=`<img src="${ex.image}" alt="${ex.name}" style="width:64px;height:64px;object-fit:cover;border-radius:14px;">`;
  } else {
    iconEl.textContent=ex.icon||'💪';
  }
  document.getElementById('aw-ex-name').textContent=ex.name.toUpperCase();
  document.getElementById('aw-ex-muscle').textContent='🎯 '+ex.muscle;
  // Next btn label
  const isLast=idx===w.exercises.length-1;
  document.getElementById('next-btn').textContent=isLast?'Finish Workout ✓':'Next Exercise →';

  // Play ready sound for new exercise
  soundExerciseStart();

  // Notify exercise start (after a short delay so UI is rendered)
  setTimeout(()=>{
    const info = ex.type==='timed' ? ex.duration : ex.sets+'×'+ex.reps;
    notifExerciseStart(ex.name, ex.muscle, ex.type, info);
  }, 500);

  // Timed vs reps
  if(ex.type==='timed'){
    document.getElementById('aw-timer-wrap').style.display='block';
    document.getElementById('aw-sets-wrap').style.display='none';
    setupTimer(ex.duration);
  } else {
    document.getElementById('aw-timer-wrap').style.display='none';
    document.getElementById('aw-sets-wrap').style.display='block';
    renderSets(ex);
  }
  // Queue
  renderQueue(idx);
}

function renderSets(ex){
  const c=document.getElementById('sets-container');
  AW.setData=Array.from({length:ex.sets},(_,i)=>({reps:ex.reps,weight:ex.weight||0,done:false}));
  c.innerHTML=AW.setData.map((s,i)=>`
    <div class="aw-set-row" id="set-row-${i}">
      <div class="set-num">${i+1}</div>
      <input class="set-input" id="set-r-${i}" type="number" value="${s.reps}" placeholder="reps" min="0" onchange="updateSet(${i},'reps',this.value)">
      <button class="set-done-btn" id="set-done-${i}" onclick="toggleSetDone(${i})">✓</button>
    </div>`).join('');
}

function updateSet(i,field,val){
  if(AW.setData[i]) AW.setData[i][field]=parseFloat(val)||0;
}
function toggleSetDone(i){
  AW.setData[i].done=!AW.setData[i].done;
  const btn=document.getElementById('set-done-'+i);
  btn.classList.toggle('done',AW.setData[i].done);
  if(AW.setData[i].done){ soundSetDone(); startRestTimer(60); }
}

function renderQueue(curIdx){
  const rem=AW.workout.exercises.slice(curIdx+1,curIdx+4);
  document.getElementById('aw-ex-list').innerHTML=rem.length?rem.map((e,i)=>`
    <div class="aw-ex-li">
      ${e.image
        ? `<img src="${e.image}" alt="${e.name}" style="width:32px;height:32px;object-fit:cover;border-radius:8px;flex-shrink:0;">`
        : `<span>${e.icon}</span>`}
      <span>${e.name}</span>
      <span style="margin-left:auto;font-size:0.68rem;font-family:'DM Mono',monospace;">${e.type==='timed'?e.duration+'s':e.sets+'×'+e.reps}</span>
    </div>`).join(''):'<div style="font-size:0.78rem;color:var(--muted);padding:10px 0;text-align:center">Last exercise!</div>';
}

// Timer
function setupTimer(secs){
  clearInterval(AW.timerInterval);
  AW.timerSecs=secs; AW.timerMax=secs; AW.timerRunning=false;
  updateTimerUI();
  // Auto-start timed exercises
  AW.timerRunning=true;
  AW.timerInterval=setInterval(tickTimer,1000);
}
function tickTimer(){
  if(!AW.timerRunning) return;
  AW.timerSecs--;
  updateTimerUI();
  if(AW.timerSecs<=0){
    clearInterval(AW.timerInterval);
    AW.timerRunning=false;
    soundTimerDone();
    const exName = AW.workout?.exercises[AW.exIdx]?.name||'Exercise';
    toast('Exercise done! 🔥','orange');
    notifExerciseDone(exName);
    setTimeout(()=>nextExercise(),900);
  } else {
    // Countdown beeps at 3, 2, 1
    if(AW.timerSecs<=3) soundCountdown(AW.timerSecs);
    // Soft tick every second otherwise
    else soundTick();
  }
}
function updateTimerUI(){
  const m=Math.floor(AW.timerSecs/60), s=AW.timerSecs%60;
  document.getElementById('timer-display').textContent=`${m}:${s.toString().padStart(2,'0')}`;
  const CIRC=427;
  const offset=CIRC-(AW.timerSecs/AW.timerMax)*CIRC;
  document.getElementById('timer-circle').style.strokeDashoffset=offset;
}
function toggleTimer(){
  AW.timerRunning=!AW.timerRunning;
  const btn=document.querySelector('#aw-timer-wrap .ctrl-btn:first-child');
  if(btn) btn.textContent=AW.timerRunning?'⏸ Pause':'▶ Resume';
}
function resetTimer(){
  clearInterval(AW.timerInterval);
  AW.timerSecs=AW.timerMax; AW.timerRunning=true;
  updateTimerUI();
  AW.timerInterval=setInterval(tickTimer,1000);
}

function updateRestUI(){
  const m=Math.floor(AW.restSecs/60), s=AW.restSecs%60;
  document.getElementById('rest-display').textContent=`${m}:${s.toString().padStart(2,'0')}`;
}

function startRestTimer(secs){
  const overlay=document.getElementById('rest-overlay');
  const nextEx=AW.workout?.exercises[AW.exIdx+1];
  document.getElementById('rest-next').textContent=nextEx?nextEx.name:'Workout Complete';
  AW.restSecs=secs;
  updateRestUI();
  overlay.classList.add('show');
  clearInterval(AW.restInterval);
  notifRestStart(secs, nextEx?.name);
  AW.restInterval=setInterval(()=>{
    AW.restSecs--;
    updateRestUI();
    if(AW.restSecs<=0){
      clearInterval(AW.restInterval);
      overlay.classList.remove('show');
      soundRestDone();
      notifRestDone();
      toast("Rest done! Let's go! 💪",'orange');
    } else if(AW.restSecs<=3){
      soundRestCountdown(AW.restSecs);
    } else {
      soundRestTick();
    }
  },1000);
}

function skipRest(){
  clearInterval(AW.restInterval);
  document.getElementById('rest-overlay').classList.remove('show');
  dismissNotif();
}

function nextExercise(){
  const w=AW.workout;
  const isLast=AW.exIdx===w.exercises.length-1;
  if(isLast){ finishWorkout(); return; }
  clearInterval(AW.timerInterval);
  loadExercise(AW.exIdx+1);
}
function prevExercise(){
  if(AW.exIdx===0) return;
  clearInterval(AW.timerInterval);
  loadExercise(AW.exIdx-1);
}

function confirmEndWorkout(){
  const sh=document.getElementById('sheet');
  document.getElementById('sheet-content').innerHTML=`
    <div class="sheet-handle"></div>
    <div class="sheet-title">End Workout?</div>
    <div style="font-size:0.85rem;color:var(--muted2);margin-bottom:20px;line-height:1.6">Your progress will be saved. Are you sure you want to end this workout early?</div>
    <button class="sheet-btn primary" onclick="finishWorkout();closeSheet();">✓ Save & Finish</button>
    <button class="sheet-btn ghost" style="background:var(--red-dim);color:var(--red);" onclick="discardWorkout()">✕ Discard Workout</button>
    <button class="sheet-btn ghost" onclick="closeSheet()">Keep Going 💪</button>`;
  sh.classList.add('open');
}
function discardWorkout(){
  clearInterval(AW.timerInterval); clearInterval(AW.restInterval);
  document.getElementById('active-screen').classList.remove('open');
  closeSheet();
  toast('Workout discarded','orange');
}

// ═══════════════════════════════════════════════════════════
// NUTRITION
// ═══════════════════════════════════════════════════════════
const FOOD_DB = [
  {name:'Chicken Manok',  icon:'🍗', cal:165, protein:31, carbs:0,  fat:3.6,  serving:'100g'},
  {name:'Brown Rice',      icon:'🍚', cal:216, protein:5,  carbs:45, fat:1.8,  serving:'1 cup'},
  {name:'Whole Egg',       icon:'🥚', cal:78,  protein:6,  carbs:0.6,fat:5,    serving:'1 egg'},
  {name:'Oatmeal',         icon:'🥣', cal:154, protein:5,  carbs:27, fat:2.6,  serving:'1 cup'},
  {name:'Saging',          icon:'🍌', cal:89,  protein:1.1,carbs:23, fat:0.3,  serving:'1 medium'},
  {name:'Greek Yogurt',    icon:'🥛', cal:100, protein:17, carbs:6,  fat:0.7,  serving:'170g'},
  {name:'Isda',          icon:'🐟', cal:208, protein:20, carbs:0,  fat:13,   serving:'100g'},
  {name:'Sweet kamoti',    icon:'🍠', cal:86,  protein:1.6,carbs:20, fat:0.1,  serving:'100g'},
  {name:'Broccoli',        icon:'🥦', cal:34,  protein:2.8,carbs:7,  fat:0.4,  serving:'1 cup'},
  {name:'Mani',         icon:'🥜', cal:164, protein:6,  carbs:6,  fat:14,   serving:'28g'},
  {name:'Protein Shake',   icon:'💪', cal:120, protein:25, carbs:3,  fat:1.5,  serving:'1 scoop'},
  {name:'White Rice',      icon:'🍚', cal:206, protein:4.3,carbs:45, fat:0.4,  serving:'1 cup'},
  {name:'Tuna',            icon:'🐟', cal:109, protein:25, carbs:0,  fat:1,    serving:'100g'},
  {name:'Apple',           icon:'🍎', cal:52,  protein:0.3,carbs:14, fat:0.2,  serving:'1 medium'},
  {name:'Avocado',         icon:'🥑', cal:160, protein:2,  carbs:9,  fat:15,   serving:'100g'},
  {name:'Cottage Cheese',  icon:'🧀', cal:98,  protein:11, carbs:3.4,fat:4.3,  serving:'100g'},
  {name:'Bread (Whole)',   icon:'🍞', cal:69,  protein:3.6,carbs:12, fat:1,    serving:'1 slice'},
  {name:'Milk (Low Fat)',  icon:'🥛', cal:102, protein:8,  carbs:12, fat:2.4,  serving:'1 cup'},
  {name:'Peanut Butter',   icon:'🥜', cal:188, protein:8,  carbs:6,  fat:16,   serving:'2 tbsp'},
  {name:'Orange',          icon:'🍊', cal:62,  protein:1.2,carbs:15, fat:0.2,  serving:'1 medium'},
  {name:'Baka',     icon:'🥩', cal:215, protein:26, carbs:0,  fat:12,   serving:'100g'},
  {name:'Spinach',         icon:'🥬', cal:7,   protein:0.9,carbs:1.1,fat:0.1,  serving:'1 cup'},
  {name:'Pasta',           icon:'🍝', cal:220, protein:8,  carbs:43, fat:1.3,  serving:'1 cup'},
  {name:'Blueberries',     icon:'🫐', cal:84,  protein:1.1,carbs:21, fat:0.5,  serving:'1 cup'},
  {name:'Whey Protein',    icon:'💊', cal:113, protein:25, carbs:2,  fat:1,    serving:'1 scoop'},
  {name:'Pizza Slice',     icon:'🍕', cal:285, protein:12, carbs:36, fat:10,   serving:'1 slice'},
  {name:'Burger',          icon:'🍔', cal:354, protein:17, carbs:29, fat:17,   serving:'1 piece'},
  {name:'Coffee (Black)',  icon:'☕', cal:2,   protein:0.3,carbs:0,  fat:0,    serving:'1 cup'},
];

const MEALS = ['Breakfast','Lunch','Dinner','Snacks'];
let nutGoals  = {};
let nutLogs   = {};  // { 'YYYY-MM-DD': { Breakfast:[...], Lunch:[...], ... } }
let waterData = {};  // { 'YYYY-MM-DD': count }
let nutMealTarget = ''; // which meal we're adding food to

function todayKey(){ return new Date().toISOString().split('T')[0]; }

// ── Prune logs older than 90 days to prevent localStorage bloat ──
function pruneOldLogs(){
  const cutoff=new Date(); cutoff.setDate(cutoff.getDate()-90);
  const cutoffStr=cutoff.toISOString().split('T')[0];
  [nutLogs,waterData].forEach(store=>{
    Object.keys(store).forEach(k=>{ if(k<cutoffStr) delete store[k]; });
  });
  uss('fg_nutlogs',nutLogs); uss('fg_water',waterData);
}
// pruneOldLogs is called inside loadUserData

function getTodayLog(){
  const k=todayKey();
  if(!nutLogs[k]) nutLogs[k]={Breakfast:[],Lunch:[],Dinner:[],Snacks:[]};
  return nutLogs[k];
}

function renderNutrition(){
  renderDietTips();
  const log=getTodayLog();
  const todayWorkoutCal=history.filter(h=>h.date===todayKey()).reduce((s,h)=>s+h.calories,0);
  document.getElementById('nut-date-label').textContent=new Date().toLocaleDateString([],{weekday:'long',month:'short',day:'numeric'});

  // Totals
  let totCal=0,totP=0,totC=0,totF=0;
  MEALS.forEach(m=>{ (log[m]||[]).forEach(f=>{ totCal+=f.cal; totP+=f.protein; totC+=f.carbs; totF+=f.fat; }); });

  const goalCal=nutGoals.calories||2000, goalP=nutGoals.protein||150, goalC=nutGoals.carbs||250, goalF=nutGoals.fat||65;
  const remaining=Math.max(goalCal-totCal+todayWorkoutCal,0);
  const net=totCal-todayWorkoutCal;

  document.getElementById('nut-cal-eaten').textContent=Math.round(totCal);
  document.getElementById('nut-cal-goal').textContent=goalCal;
  document.getElementById('nut-remaining').textContent=remaining;
  document.getElementById('nut-burned').textContent=todayWorkoutCal;
  document.getElementById('nut-net').textContent=Math.round(net);

  const calPct=Math.min(totCal/goalCal*100,100);
  document.getElementById('nut-cal-bar').style.width=calPct+'%';
  document.getElementById('nut-cal-bar').style.background=calPct>100?'var(--red)':calPct>85?'var(--yellow)':'var(--green)';

  // Macro rings (stroke-dasharray=163 for r=26)
  const CIRC=163;
  function setRing(id,val,goal){ const off=CIRC-(Math.min(val/goal,1)*CIRC); document.getElementById(id).style.strokeDashoffset=off; }
  setRing('mr-protein',totP,goalP); document.getElementById('mr-p-val').textContent=Math.round(totP)+'g'; document.getElementById('mr-p-goal').textContent='/ '+goalP+'g';
  setRing('mr-carbs',totC,goalC);   document.getElementById('mr-c-val').textContent=Math.round(totC)+'g'; document.getElementById('mr-c-goal').textContent='/ '+goalC+'g';
  setRing('mr-fat',totF,goalF);     document.getElementById('mr-f-val').textContent=Math.round(totF)+'g'; document.getElementById('mr-f-goal').textContent='/ '+goalF+'g';

  // Meal groups
  document.getElementById('meal-groups-list').innerHTML=MEALS.map(m=>{
    const items=log[m]||[];
    const mCal=items.reduce((s,f)=>s+f.cal,0);
    return `<div class="meal-group">
      <div class="meal-group-header">
        <div class="meal-group-name">${esc(mealIcon(m))} ${esc(m)}</div>
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="meal-group-cal">${Math.round(mCal)} kcal</div>
          <div class="add-food-btn" onclick="openFoodSheet('${esc(m)}')">＋</div>
        </div>
      </div>
      ${items.length?items.map((f,i)=>`
        <div class="food-item">
          <div class="food-icon">${esc(f.icon)}</div>
          <div class="food-info">
            <div class="food-name">${esc(f.name)}</div>
            <div class="food-macros">P:${esc(f.protein)}g  C:${esc(f.carbs)}g  F:${esc(f.fat)}g · ${esc(f.serving)}</div>
          </div>
          <div class="food-cal-val">${esc(f.cal)}</div>
          <button class="food-del" onclick="removeFood('${esc(m)}',${i})">✕</button>
        </div>`).join(''):`<div style="padding:14px 16px;font-size:0.78rem;color:var(--muted);text-align:center;">Tap ＋ to log ${esc(m.toLowerCase())}</div>`}
    </div>`;
  }).join('');

  // Water
  const w=waterData[todayKey()]||0;
  document.getElementById('water-label').textContent=`${w} / 8 glasses`;
  document.getElementById('water-cups').innerHTML=Array.from({length:8},(_,i)=>`
    <div class="water-cup ${i<w?'filled':''}" onclick="toggleWater(${i})">💧</div>`).join('');
}

function mealIcon(m){ return {Breakfast:'🌅',Lunch:'☀️',Dinner:'🌙',Snacks:'🍎'}[m]||'🍽'; }

function toggleWater(i){
  const k=todayKey();
  const cur=waterData[k]||0;
  waterData[k]= i < cur ? i : i+1;
  uss('fg_water',waterData);
  renderNutrition();
}
function resetWater(){ waterData[todayKey()]=0; uss('fg_water',waterData); renderNutrition(); }

function removeFood(meal,idx){
  const log=getTodayLog();
  log[meal].splice(idx,1);
  uss('fg_nutlogs',nutLogs);
  renderNutrition();
  toast('Food removed');
}

function addFoodToMeal(food){
  const log=getTodayLog();
  log[nutMealTarget].push({...food});
  uss('fg_nutlogs',nutLogs);
  closeSheet();
  renderNutrition();
  toast(`${food.name} added to ${nutMealTarget} 🥗`,'success');
}

let foodSearchQ='';
function openFoodSheet(meal){
  nutMealTarget=meal;
  foodSearchQ='';
  const sh=document.getElementById('sheet');
  document.getElementById('sheet-content').innerHTML=`
    <div class="sheet-handle"></div>
    <div class="sheet-title">${mealIcon(meal)} Add to ${meal}</div>
    <div class="food-search-wrap">
      <input class="food-search" id="food-search-input" type="text" placeholder="Search food…" oninput="filterFoodResults()" autofocus>
    </div>
    <div class="food-results" id="food-results-list"></div>`;
  sh.classList.add('open');
  setTimeout(()=>{ filterFoodResults(); document.getElementById('food-search-input')?.focus(); },100);
}

function filterFoodResults(){
  const q=(document.getElementById('food-search-input')?.value||'').toLowerCase();
  const list=q?FOOD_DB.filter(f=>f.name.toLowerCase().includes(q)):FOOD_DB;
  const slice=list.slice(0,12);
  slice.forEach(f=>storeData('food-'+f.name, f));
  document.getElementById('food-results-list').innerHTML=slice.map(f=>`
    <div class="food-result-item" onclick="addFoodByKey('food-${esc(f.name)}')">
      <div class="fri-icon">${esc(f.icon)}</div>
      <div>
        <div class="fri-name">${esc(f.name)}</div>
        <div style="font-size:0.68rem;color:var(--muted2);font-family:'DM Mono',monospace;">P:${esc(f.protein)}g C:${esc(f.carbs)}g F:${esc(f.fat)}g · ${esc(f.serving)}</div>
      </div>
      <div class="fri-cal">${esc(f.cal)} kcal</div>
    </div>`).join('');
}

function addFoodByKey(key){ const f=getData(key); if(f) addFoodToMeal(f); }

function openNutGoalsSheet(){
  const sh=document.getElementById('sheet');
  document.getElementById('sheet-content').innerHTML=`
    <div class="sheet-handle"></div>
    <div class="sheet-title">⚙️ Nutrition Goals</div>
    <label class="blabel">Daily Calories</label>
    <input class="binput" id="ng-cal" type="number" value="${nutGoals.calories}" placeholder="2000">
    <label class="blabel">Protein (g)</label>
    <input class="binput" id="ng-p" type="number" value="${nutGoals.protein}" placeholder="150">
    <label class="blabel">Carbs (g)</label>
    <input class="binput" id="ng-c" type="number" value="${nutGoals.carbs}" placeholder="250">
    <label class="blabel">Fat (g)</label>
    <input class="binput" id="ng-f" type="number" value="${nutGoals.fat}" placeholder="65">
    <button class="sheet-btn primary" onclick="saveNutGoals()" style="margin-top:8px;">Save Goals</button>
    <button class="sheet-btn ghost" onclick="closeSheet()">Cancel</button>`;
  sh.classList.add('open');
}

function saveNutGoals(){
  nutGoals={
    calories:parseInt(document.getElementById('ng-cal').value)||2000,
    protein: parseInt(document.getElementById('ng-p').value)||150,
    carbs:   parseInt(document.getElementById('ng-c').value)||250,
    fat:     parseInt(document.getElementById('ng-f').value)||65,
  };
  uss('fg_nutgoals',nutGoals);
  closeSheet();
  renderNutrition();
  toast('Nutrition goals updated ✅');
}

// ═══════════════════════════════════════════════════════════
// CUSTOM WORKOUT BUILDER
// ═══════════════════════════════════════════════════════════
const BUILDER_EMOJIS=['💪','🔥','⚡','🏋️','🦵','🎯','🏃','🧘','🤸','🥊','🏊','🚴'];
const BUILDER_COLORS=['#ff6b2b','#00d4ff','#39d353','#ff4757','#c44dff','#ffd32a','#ff6eb4','#74b9ff'];
let bStep=1, bExercises=[], bSelectedEmoji='💪', bSelectedColor='#ff6b2b', bEditId=null;
let customWorkouts = [];

function openBuilder(prefill=null){
  bStep=1; bExercises=[]; bSelectedEmoji='💪'; bSelectedColor='#ff6b2b'; bEditId=null;
  document.getElementById('b-name').value=prefill?.name||'';
  document.getElementById('b-category').value=prefill?.category||'Strength';
  document.getElementById('b-difficulty').value=prefill?.difficulty||'Beginner';
  document.getElementById('b-duration').value=prefill?.duration||'';
  document.getElementById('b-calories').value=prefill?.calories||'';
  if(prefill){ bExercises=[...prefill.exercises]; bSelectedEmoji=prefill.emoji; bSelectedColor=prefill.color; bEditId=prefill.id; }

  // Emoji picker
  document.getElementById('emoji-picker').innerHTML=BUILDER_EMOJIS.map(e=>`
    <div class="emoji-opt ${e===bSelectedEmoji?'selected':''}" onclick="selectEmoji('${e}')">${e}</div>`).join('');
  // Color picker
  document.getElementById('color-picker').innerHTML=BUILDER_COLORS.map(c=>`
    <div class="color-opt ${c===bSelectedColor?'selected':''}" style="background:${c}" onclick="selectColor('${c}')"></div>`).join('');

  document.getElementById('builder-step1').style.display='block';
  document.getElementById('builder-step2').style.display='none';
  document.getElementById('builder-next-btn').textContent='Next: Add Exercises →';
  document.getElementById('builder-back-btn').textContent='Cancel';
  document.getElementById('builder-screen').classList.add('open');
}

function closeBuilder(){
  document.getElementById('builder-screen').classList.remove('open');
}

function selectEmoji(e){
  bSelectedEmoji=e;
  document.querySelectorAll('.emoji-opt').forEach(el=>el.classList.toggle('selected',el.textContent===e));
}
function selectColor(c){
  bSelectedColor=c;
  document.querySelectorAll('.color-opt').forEach(el=>el.classList.toggle('selected',el.style.background===c||el.style.background==='rgb('+hexToRgb(c)+')'));
}
function hexToRgb(hex){ const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16); return `${r}, ${g}, ${b}`; }

function builderNext(){
  if(bStep===1){
    if(!document.getElementById('b-name').value.trim()){ toast('Please enter a workout name','orange'); return; }
    bStep=2;
    document.getElementById('builder-step1').style.display='none';
    document.getElementById('builder-step2').style.display='block';
    document.getElementById('builder-next-btn').textContent='Save Workout ✓';
    document.getElementById('builder-back-btn').textContent='← Back';
    document.getElementById('builder-subtitle').textContent='Add exercises to your workout';
    renderBuilderExList();
  } else {
    if(!bExercises.length){ toast('Add at least 1 exercise','orange'); return; }
    saveCustomWorkout();
  }
}
function builderBack(){
  if(bStep===1){ closeBuilder(); return; }
  bStep=1;
  document.getElementById('builder-step1').style.display='block';
  document.getElementById('builder-step2').style.display='none';
  document.getElementById('builder-next-btn').textContent='Next: Add Exercises →';
  document.getElementById('builder-back-btn').textContent='Cancel';
  document.getElementById('builder-subtitle').textContent='Design your own program';
}

function renderBuilderExList(){
  const el=document.getElementById('builder-ex-list');
  if(!bExercises.length){
    el.innerHTML='<div style="text-align:center;padding:24px;color:var(--muted);font-size:0.82rem;" id="builder-ex-empty">No exercises yet. Tap + to add.</div>';
    return;
  }
  el.innerHTML=bExercises.map((e,i)=>`
    <div class="builder-ex-item">
      <div class="builder-ex-icon" style="overflow:hidden;border-radius:8px;">${e.image?`<img src="${esc(e.image)}" alt="${esc(e.name)}" style="width:100%;height:100%;object-fit:cover;">`:esc(e.icon)}</div>
      <div class="builder-ex-info">
        <div class="builder-ex-name">${esc(e.name)}</div>
        <div class="builder-ex-cfg">${e.type==='timed'?esc(e.duration)+'s hold/work':esc(e.sets)+' sets × '+esc(e.reps)+' reps'} · ${esc(e.muscle)}</div>
      </div>
      <button class="builder-ex-del" onclick="removeBuilderEx(${i})">🗑</button>
    </div>`).join('');
}

function removeBuilderEx(i){ bExercises.splice(i,1); renderBuilderExList(); toast('Exercise removed'); }

function openExPickerSheet(){
  const sh=document.getElementById('sheet');
  document.getElementById('sheet-content').innerHTML=`
    <div class="sheet-handle"></div>
    <div class="sheet-title">Add Exercise</div>
    <input class="food-search" id="ex-picker-search" type="text" placeholder="Search exercises…" oninput="filterExPicker()" style="margin-bottom:12px;">
    <div class="ex-pick-grid" id="ex-pick-list"></div>
    <div style="margin-top:12px;">
      <div class="blabel">Type</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
        <button class="add-type-btn active" id="pick-type-reps" onclick="setPickType('reps')">🔢 Reps</button>
        <button class="add-type-btn" id="pick-type-timed" onclick="setPickType('timed')">⏱ Timed</button>
      </div>
      <div id="pick-reps-cfg">
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:12px;">
          <div><div class="blabel">Sets</div><input class="binput" id="pick-sets" type="number" value="3" min="1" max="10" style="margin-bottom:0;text-align:center;"></div>
          <div><div class="blabel">Reps</div><input class="binput" id="pick-reps" type="number" value="10" min="1" max="100" style="margin-bottom:0;text-align:center;"></div>
          <div><div class="blabel">Weight(kg)</div><input class="binput" id="pick-weight" type="number" value="0" min="0" style="margin-bottom:0;text-align:center;"></div>
        </div>
      </div>
      <div id="pick-timed-cfg" style="display:none;">
        <div class="blabel">Duration (seconds)</div>
        <input class="binput" id="pick-duration" type="number" value="30" min="5" max="600">
      </div>
    </div>
    <button class="sheet-btn primary" onclick="confirmAddExercise()" style="margin-top:4px;">Add to Workout</button>
    <button class="sheet-btn ghost" onclick="closeSheet()">Cancel</button>`;
  sh.classList.add('open');
  filterExPicker();
}

let pickType='reps', pickSelectedEx=null;
function setPickType(t){
  pickType=t;
  document.getElementById('pick-reps-cfg').style.display=t==='reps'?'block':'none';
  document.getElementById('pick-timed-cfg').style.display=t==='timed'?'block':'none';
  document.getElementById('pick-type-reps').classList.toggle('active',t==='reps');
  document.getElementById('pick-type-timed').classList.toggle('active',t==='timed');
}

function filterExPicker(){
  const q=(document.getElementById('ex-picker-search')?.value||'').toLowerCase();
  const list=q?ALL_EXERCISES.filter(e=>e.name.toLowerCase().includes(q)||e.muscle.toLowerCase().includes(q)):ALL_EXERCISES;
  list.forEach(e=>storeData('expick-'+e.name, e));
  document.getElementById('ex-pick-list').innerHTML=list.map(e=>`
    <div class="ex-pick-item ${pickSelectedEx?.name===e.name?'selected':''}" onclick="selectPickEx('expick-${esc(e.name)}')">
      ${e.image
        ? `<img src="${esc(e.image)}" alt="${esc(e.name)}" style="width:36px;height:36px;object-fit:cover;border-radius:8px;flex-shrink:0;">`
        : `<span style="font-size:1.1rem">${esc(e.icon)}</span>`}
      <div style="flex:1"><div style="font-size:0.85rem;font-weight:700;color:var(--text)">${esc(e.name)}</div><div style="font-size:0.68rem;color:var(--muted2)">${esc(e.muscle)}</div></div>
    </div>`).join('');
}

function selectPickEx(storeKey){
  pickSelectedEx=getData(storeKey);
  if(!pickSelectedEx) return;
  document.querySelectorAll('.ex-pick-item').forEach(el=>{
    el.classList.toggle('selected', el.querySelector('div div')?.textContent===pickSelectedEx.name);
  });
}

function confirmAddExercise(){
  if(!pickSelectedEx){ toast('Select an exercise first','orange'); return; }
  const ex={...pickSelectedEx};
  if(pickType==='reps'){
    ex.type='reps';
    ex.sets=parseInt(document.getElementById('pick-sets')?.value)||3;
    ex.reps=parseInt(document.getElementById('pick-reps')?.value)||10;
    ex.weight=parseFloat(document.getElementById('pick-weight')?.value)||0;
  } else {
    ex.type='timed';
    ex.duration=parseInt(document.getElementById('pick-duration')?.value)||30;
  }
  ex.id='cx-'+Date.now()+'-'+Math.random().toString(36).slice(2,6);
  bExercises.push(ex);
  pickSelectedEx=null;
  closeSheet();
  renderBuilderExList();
  toast(`${ex.name} added 💪`,'orange');
}

function saveCustomWorkout(){
  const name=document.getElementById('b-name').value.trim();
  const workout={
    id: bEditId || 'cw-'+Date.now(),
    name, emoji:bSelectedEmoji, color:bSelectedColor,
    category:document.getElementById('b-category').value,
    difficulty:document.getElementById('b-difficulty').value,
    duration:parseInt(document.getElementById('b-duration').value)||30,
    calories:parseInt(document.getElementById('b-calories').value)||200,
    exercises:bExercises,
    custom:true,
  };
  if(bEditId){
    const idx=customWorkouts.findIndex(w=>w.id===bEditId);
    if(idx!==-1) customWorkouts[idx]=workout; else customWorkouts.unshift(workout);
  } else {
    customWorkouts.unshift(workout);
  }
  uss('fg_custom',customWorkouts);
  closeBuilder();
  renderWorkouts();
  toast(`"${name}" saved! 🎉`,'orange');
  goTo('workouts');
}

function deleteCustomWorkout(id){
  customWorkouts=customWorkouts.filter(w=>w.id!==id);
  uss('fg_custom',customWorkouts);
  closeSheet();
  renderWorkouts();
  toast('Workout deleted');
}

// ═══════════════════════════════════════════════════════════
// NOTIFICATION SYSTEM  — full rebuild
// ═══════════════════════════════════════════════════════════
let notifLog              = [];
let notifUnread           = 0;
let notifActionFn         = null;
let notifAutoClose        = null;
let notifSweepAnim        = null;
let waterNextIn           = 40 * 60; // seconds until next water reminder
let waterCountdownInterval= null;
let notifPermission       = ('Notification' in window) ? Notification.permission : 'denied';

// ── Permission ────────────────────────────────────────────
function requestNotifPermission(cb){
  if(!('Notification' in window)){ cb&&cb(false); return; }
  if(Notification.permission==='granted'){ notifPermission='granted'; cb&&cb(true); return; }
  Notification.requestPermission().then(p=>{ notifPermission=p; cb&&cb(p==='granted'); });
}

// ── Browser push (fires even when tab is in background) ──
function pushBrowserNotif(title, body){
  if(notifPermission!=='granted') return;
  try{
    new Notification('🏋️ BATAK Fitness', {
      body,
      tag:'batak-'+Date.now(),
      icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🏋️</text></svg>',
      requireInteraction: false,
      silent: false
    });
  }catch(e){}
}

// ── Core show-banner ──────────────────────────────────────
function showNotif({ type='exercise', icon, title, body, actionLabel='View', actionFn=null, autoDismiss=6000 }){
  // Log
  const entry = {
    id: Date.now(), type,
    icon: icon || typeIcon(type),
    title, body,
    time: new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),
    read: false
  };
  notifLog.unshift(entry);
  if(notifLog.length>60) notifLog.pop();
  notifUnread++;
  updateBellBadge();
  refreshNotifCenter();

  // Banner elements
  const banner = document.getElementById('notif-banner');
  const sweep  = document.getElementById('notif-sweep-fill');
  const ic     = document.getElementById('notif-icon');
  const ttl    = document.getElementById('notif-title');
  const bdy    = document.getElementById('notif-body');
  const tme    = document.getElementById('notif-time');
  const actBtn = document.getElementById('notif-action-btn');

  ic.textContent   = entry.icon;
  ttl.textContent  = title;
  bdy.textContent  = body;
  tme.textContent  = entry.time;
  actBtn.textContent = actionLabel;

  banner.className  = 'notif-banner ' + type;
  ic.className      = 'notif-app-icon ' + type;
  notifActionFn     = actionFn;

  // Sweep countdown bar
  sweep.style.transition = 'none';
  sweep.style.width = '100%';
  clearTimeout(notifAutoClose);
  clearTimeout(notifSweepAnim);
  notifSweepAnim = setTimeout(()=>{
    sweep.style.transition = `width ${autoDismiss}ms linear`;
    sweep.style.width = '0%';
  }, 60);
  notifAutoClose = setTimeout(dismissNotif, autoDismiss);

  // Show banner
  banner.classList.add('show');

  // Push browser notification
  pushBrowserNotif(title, body);

  // Vibrate (mobile)
  if(navigator.vibrate) navigator.vibrate([100,50,100]);
}

function typeIcon(type){
  return {exercise:'🔥',rest:'😮‍💨',water:'💧',hydrate:'💧',workout:'🏆'}[type]||'🔔';
}
function typeColor(type){
  return {exercise:'#ff6b2b',rest:'#39d353',water:'#00d4ff',hydrate:'#00b4d8',workout:'#c44dff'}[type]||'#ff6b2b';
}

function dismissNotif(){
  clearTimeout(notifAutoClose);
  document.getElementById('notif-banner').classList.remove('show');
}
function notifAction(){
  dismissNotif();
  if(typeof notifActionFn==='function') notifActionFn();
}
function updateBellBadge(){
  const b=document.getElementById('bell-badge');
  if(b) b.style.display = notifUnread>0?'block':'none';
}

// ── Notification Center ───────────────────────────────────
function openNotifCenter(){
  notifUnread=0; updateBellBadge();
  notifLog.forEach(n=>n.read=true);
  refreshNotifCenter();
  document.getElementById('notif-center').classList.add('open');
}
function closeNotifCenter(){ document.getElementById('notif-center').classList.remove('open'); }
function clearAllNotifs(){ notifLog=[]; notifUnread=0; updateBellBadge(); refreshNotifCenter(); }

function refreshNotifCenter(){
  const el=document.getElementById('notif-center-body'); if(!el) return;
  const permCard = notifPermission!=='granted' ? `
    <div class="notif-perm-card">
      <div style="font-size:1.8rem;">🔔</div>
      <div style="flex:1;">
        <div style="font-size:0.82rem;font-weight:800;color:var(--text);margin-bottom:4px;">Enable Push Notifications</div>
        <div style="font-size:0.72rem;color:var(--muted2);line-height:1.5;">Get real-time alerts for exercises, rest timers &amp; hydration reminders — even when the app is in the background.</div>
      </div>
      <button onclick="requestNotifPermission(ok=>{ if(ok){ notifPermission='granted'; toast('Notifications enabled! 🔔'); refreshNotifCenter(); } else { toast('Permission denied','orange'); } })" style="background:var(--orange);border:none;border-radius:10px;padding:9px 14px;color:#0a0a0f;font-family:'Space Grotesk',sans-serif;font-size:0.75rem;font-weight:800;cursor:pointer;white-space:nowrap;flex-shrink:0;">Enable</button>
    </div>` : `
    <div style="background:rgba(57,211,83,0.08);border:1px solid rgba(57,211,83,0.2);border-radius:12px;padding:12px 16px;margin-bottom:12px;display:flex;align-items:center;gap:10px;">
      <span style="font-size:1.2rem;">✅</span>
      <div style="font-size:0.78rem;color:var(--green);font-weight:700;">Push notifications are enabled</div>
    </div>`;

  // Water countdown pill
  const wMins = Math.floor(waterNextIn/60), wSecs = waterNextIn%60;
  const waterCountPill = `
    <div style="background:rgba(0,212,255,0.08);border:1px solid rgba(0,212,255,0.2);border-radius:12px;padding:12px 16px;margin-bottom:12px;display:flex;align-items:center;gap:12px;">
      <span style="font-size:1.4rem;">💧</span>
      <div style="flex:1;">
        <div style="font-size:0.78rem;font-weight:800;color:var(--cyan);">Next Water Reminder</div>
        <div style="font-size:0.68rem;color:var(--muted2);margin-top:2px;">Every 40 minutes · Goal: 8 glasses/day</div>
      </div>
      <div style="font-family:'DM Mono',monospace;font-size:1rem;font-weight:500;color:var(--cyan);background:rgba(0,212,255,0.12);padding:6px 12px;border-radius:8px;" id="nc-water-countdown">${wMins}:${String(wSecs).padStart(2,'0')}</div>
    </div>`;

  if(!notifLog.length){
    el.innerHTML = permCard + waterCountPill + `<div class="nc-empty"><div class="nc-empty-icon">🔕</div><div style="font-size:0.88rem;">No notifications yet</div><div style="font-size:0.72rem;margin-top:6px;">Start a workout to receive live alerts</div></div>`;
    return;
  }
  el.innerHTML = permCard + waterCountPill + notifLog.map((n,i)=>`
    <div class="nc-item ${n.read?'':'unread-'+n.type}" style="animation-delay:${i*0.03}s;">
      <div class="nc-icon" style="background:${typeColor(n.type)}22;">${n.icon}</div>
      <div class="nc-content">
        <div class="nc-title">${n.title}</div>
        <div class="nc-body">${n.body}</div>
        <div class="nc-time">${n.time}</div>
      </div>
      ${!n.read?`<div class="nc-unread-dot" style="background:${typeColor(n.type)};"></div>`:''}
    </div>`).join('');
}

// ═══════════════════════════════════════════════════════════
// WORKOUT LIVE NOTIFICATIONS
// ═══════════════════════════════════════════════════════════
function notifExerciseStart(exName, muscle, type, info){
  showNotif({
    type:'exercise', icon:'🔥',
    title:'Exercise Started 💪',
    body:`${exName} — ${muscle} · ${type==='timed'? info+'s timer starting now' : 'Complete your '+info+' sets'}`,
    actionLabel:'Got it!',
    actionFn: null,
    autoDismiss: 4000
  });
}

function notifExerciseDone(exName){
  showNotif({
    type:'exercise', icon:'✅',
    title:'Exercise Complete! 🎉',
    body:`Great job on ${exName}! Take a breath and get ready for the next one 🔥`,
    actionLabel:'Next →',
    actionFn: ()=> nextExercise(),
    autoDismiss: 4500
  });
}

function notifRestStart(secs, nextExName){
  const m=Math.floor(secs/60), s=secs%60;
  const timeStr = m>0 ? `${m}m ${s>0?s+'s':''}` : `${s}s`;
  showNotif({
    type:'rest', icon:'😮‍💨',
    title:`Rest Time — ${timeStr} ⏱`,
    body:`Recover & breathe. Next up: ${nextExName||'Last exercise — almost done!'}`,
    actionLabel:'Skip Rest',
    actionFn: ()=> skipRest(),
    autoDismiss: Math.min(secs*1000, 8000)
  });
}

function notifRestDone(){
  showNotif({
    type:'rest', icon:'💪',
    title:"Rest Over — Time to GO! ⚡",
    body:"You're recovered. Crush the next set! You got this 💪",
    actionLabel:"Let's GO!",
    actionFn: null,
    autoDismiss: 3500
  });
}

function notifWorkoutDone(name, cal, mins){
  showNotif({
    type:'workout', icon:'🏆',
    title:'Workout Complete! 🏆',
    body:`${name} — ${cal} kcal burned in ~${mins} min. Incredible effort! Rest up 💪`,
    actionLabel:'View Log',
    actionFn: ()=> goTo('history'),
    autoDismiss: 8000
  });
}

// ═══════════════════════════════════════════════════════════
// WATER REMINDER — every 40 minutes with live countdown
// ═══════════════════════════════════════════════════════════
const WATER_INTERVAL_SECS = 40 * 60; // 40 minutes

const WATER_MESSAGES = [
  { title:'💧 Hydration Check!',
    body: g => `You've had ${g} glasses today. ${8-g} more to hit your goal!` },
  { title:'💧 Time to Drink Water!',
    body: g => `Stay hydrated! ${8-g} glass${8-g>1?'es':''} left for your daily goal.` },
  { title:'💧 Water Break!',
    body: g => `Don't forget to drink water — ${g} down, ${8-g} to go today.` },
  { title:'💧 Keep It Up!',
    body: g => `Proper hydration boosts performance! ${8-g} glass${8-g>1?'es':''} left.` },
  { title:'💧 Drink Up!',
    body: g => `Your body needs water! ${8-g} more glass${8-g>1?'es':''} to crush your goal.` },
];

function fireWaterReminder(){
  const k=todayKey();
  const glasses=waterData[k]||0;

  if(glasses>=8){
    // Already hit goal — celebrate!
    showNotif({
      type:'water', icon:'🎉',
      title:'Hydration Goal Complete! 🌊',
      body:"You've hit all 8 glasses today! Amazing. Your body thanks you 💧",
      actionLabel:'Awesome!',
      actionFn: null,
      autoDismiss: 6000
    });
    return;
  }

  const pick = WATER_MESSAGES[Math.floor(Math.random()*WATER_MESSAGES.length)];
  showNotif({
    type:'hydrate', icon:'💧',
    title: pick.title,
    body:  pick.body(glasses),
    actionLabel:'Log a Glass +1',
    actionFn: ()=>{
      const kk=todayKey();
      waterData[kk]=Math.min((waterData[kk]||0)+1, 8);
      uss('fg_water', waterData);
      if(curPage==='nutrition') renderNutrition();
      const now=waterData[kk];
      if(now>=8){
        showNotif({
          type:'water', icon:'🎉',
          title:'Hydration Goal Reached! 🌊',
          body:"All 8 glasses done! Your body is fully fuelled 💧🏆",
          actionLabel:'Awesome!',
          actionFn: null,
          autoDismiss: 6000
        });
      } else {
        toast(`💧 Glass logged! ${8-now} more to go.`,'success');
      }
    },
    autoDismiss: 12000
  });
}

function startWaterCountdown(){
  // Reset countdown
  waterNextIn = WATER_INTERVAL_SECS;

  // Clear any existing intervals
  clearInterval(waterCountdownInterval);

  // Tick every second — decrement countdown
  waterCountdownInterval = setInterval(()=>{
    waterNextIn--;

    // Update the live countdown inside notification center if open
    const el = document.getElementById('nc-water-countdown');
    if(el){
      const m=Math.floor(waterNextIn/60), s=waterNextIn%60;
      el.textContent=`${m}:${String(s).padStart(2,'0')}`;
    }

    if(waterNextIn<=0){
      fireWaterReminder();
      waterNextIn = WATER_INTERVAL_SECS; // reset
    }
  }, 1000);
}

function scheduleFirstWaterReminder(){
  const k=todayKey();
  const glasses=waterData[k]||0;

  // Show welcome hydration nudge 4 sec after load if glasses < 8
  if(glasses<8){
    setTimeout(()=>{
      showNotif({
        type:'hydrate', icon:'💧',
        title: glasses===0 ? '💧 Start Your Hydration!' : `💧 ${glasses} Glasses Done!`,
        body: glasses===0
          ? "Welcome! Don't forget to drink water today. Tap to log your first glass!"
          : `You've had ${glasses} glasses. ${8-glasses} more to hit your daily goal — keep it up!`,
        actionLabel: 'Log a Glass +1',
        actionFn: ()=>{
          const kk=todayKey();
          waterData[kk]=Math.min((waterData[kk]||0)+1,8);
          uss('fg_water',waterData);
          if(curPage==='nutrition') renderNutrition();
          toast(`💧 Glass logged! ${8-(waterData[kk])} more to go.`,'success');
        },
        autoDismiss: 9000
      });
    }, 4000);
  }

  // Start the 40-min countdown
  startWaterCountdown();
}

// ── finishWorkout — notify completion ────────────────────
function finishWorkout(){
  clearInterval(AW.timerInterval); clearInterval(AW.restInterval);
  const w=AW.workout;
  const elapsed=Math.round((Date.now()-AW.startTime)/60000);
  const entry={
    id:Date.now().toString(),
    workoutName:w.name, emoji:w.emoji,
    date:new Date().toISOString().split('T')[0],
    duration:elapsed||w.duration,
    calories:w.calories,
    exercises:w.exercises.length,
  };
  history.unshift(entry);
  uss('fg_hist',history);
  const s=getStreak();
  if(s>=(userData.bestStreak||0)){ userData.bestStreak=s; uss('fg_user',userData); }
  document.getElementById('active-screen').classList.remove('open');
  soundWorkoutDone();
  notifWorkoutDone(w.name, w.calories, entry.duration);
  renderHome();
}

// ═══════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════
// loadUserData is called inside initAuth (at bottom of file)
// Render happens AFTER auth so we defer to initAuth flow
scheduleFirstWaterReminder();

// Resize
let rsz; window.addEventListener('resize',()=>{clearTimeout(rsz);rsz=setTimeout(()=>{
  if(curPage==='home') renderHome();
  if(curPage==='profile') renderProfile();
  if(curPage==='nutrition') renderNutrition();
},200);});

// ═══════════════════════════════════════════════════════════
// AUTH SYSTEM
// ── Avatar helpers ──────────────────────────────────────────
function avatarKey(){ return currentUser ? 'fg_avatar_' + currentUser.email : 'fg_avatar_guest'; }

function loadAvatar(){
  const el = document.getElementById('prof-avatar-display');
  if(!el) return;
  const saved = localStorage.getItem(avatarKey());
  if(saved){
    el.innerHTML = `<img src="${saved}" alt="Profile photo" style="width:100%;height:100%;object-fit:cover;border-radius:20px;">`;
  } else {
    el.innerHTML = '🏋️';
  }
}

function handleAvatarUpload(e){
  const file = e.target.files[0];
  if(!file) return;
  if(!file.type.startsWith('image/')){ toast('Please select an image file.','error'); return; }
  if(file.size > 5 * 1024 * 1024){ toast('Image too large. Please use under 5MB.','error'); return; }
  const reader = new FileReader();
  reader.onload = function(ev){
    const dataUrl = ev.target.result;
    try {
      localStorage.setItem(avatarKey(), dataUrl);
      loadAvatar();
      toast('Profile photo updated! 📸','success');
    } catch(err){
      toast('Could not save image (storage full).','error');
    }
  };
  reader.readAsDataURL(file);
  // Reset input so same file can be re-selected
  e.target.value = '';
}
// ═══════════════════════════════════════════════════════════
let currentUser = ls('fg_auth_user', null);

function initAuth(){
  if(currentUser){
    loadUserData();
    showApp();
  } else {
    loadUserData(); // load guest data
    showAuthOverlay();
  }
}

function showAuthOverlay(){
  const el = document.getElementById('auth-overlay');
  if(el) el.classList.remove('hidden');
}

function showApp(){
  const el = document.getElementById('auth-overlay');
  if(el) el.classList.add('hidden');
  // Update profile name
  if(currentUser && currentUser.name){
    const pn = document.getElementById('prof-name');
    if(pn) pn.textContent = currentUser.name.toUpperCase();
    const pg = document.getElementById('home-greeting');
    if(pg) {
      const h = new Date().getHours();
      const g = h<12?'GOOD MORNING':h<17?'GOOD AFTERNOON':'GOOD EVENING';
      pg.textContent = g + ', ' + currentUser.name.split(' ')[0].toUpperCase() + '!';
    }
  }
  // Always re-render main screens with fresh user data
  loadSavedImages(); // ✅ Load persisted images from localStorage first
  renderHome();
  renderWorkouts();
  renderExercises();
  loadAvatar();
}

function switchAuthTab(tab){
  document.getElementById('tab-login').classList.toggle('active', tab==='login');
  document.getElementById('tab-signup').classList.toggle('active', tab==='signup');
  document.getElementById('form-login').style.display = tab==='login' ? '' : 'none';
  document.getElementById('form-signup').style.display = tab==='signup' ? '' : 'none';
  document.getElementById('login-error').textContent='';
  document.getElementById('signup-error').textContent='';
}

function togglePass(inputId, btn){
  const inp = document.getElementById(inputId);
  if(inp.type==='password'){ inp.type='text'; btn.textContent='🙈'; }
  else { inp.type='password'; btn.textContent='👀'; }
}

function hashPassword(str){
  // Simple djb2 hash — not cryptographic but far better than plaintext
  let hash = 5381;
  for(let i = 0; i < str.length; i++){
    hash = ((hash << 5) + hash) ^ str.charCodeAt(i);
  }
  return (hash >>> 0).toString(16);
}

function validateEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function handleLogin(){
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const errEl = document.getElementById('login-error');
  errEl.textContent='';

  if(!email || !password){ errEl.textContent='Please fill in all fields.'; return; }
  if(!validateEmail(email)){ errEl.textContent='Please enter a valid email.'; return; }

  // Check stored accounts
  const accounts = ls('fg_accounts', []);
  const found = accounts.find(a => a.email.toLowerCase()===email.toLowerCase());
  if(!found){ errEl.textContent='No account found with this email.'; return; }
  if(found.password !== hashPassword(password)){ errEl.textContent='Incorrect password. Try again.'; return; }

  currentUser = {name:found.name, email:found.email};
  ss('fg_auth_user', currentUser);
  loadUserData();
  toast('Welcome back, ' + found.name.split(' ')[0] + '! 💪','success');
  showApp();
  renderHome(); renderWorkouts(); renderExercises();
}

function handleSignup(){
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value;
  const confirm = document.getElementById('signup-confirm').value;
  const errEl = document.getElementById('signup-error');
  errEl.textContent='';

  if(!name||!email||!password||!confirm){ errEl.textContent='Please fill in all fields.'; return; }
  if(!validateEmail(email)){ errEl.textContent='Please enter a valid email.'; return; }
  if(password.length<6){ errEl.textContent='Password must be at least 6 characters.'; return; }
  if(password!==confirm){ errEl.textContent='Passwords do not match.'; return; }

  const accounts = ls('fg_accounts', []);
  if(accounts.find(a=>a.email.toLowerCase()===email.toLowerCase())){
    errEl.textContent='An account with this email already exists.'; return;
  }

  accounts.push({name, email, password: hashPassword(password)});
  ss('fg_accounts', accounts);

  currentUser = {name,email};
  ss('fg_auth_user', currentUser);
  // Load fresh data scoped to new user (all empty)
  loadUserData();
  // Set join date for fresh account
  userData.joinDate = new Date().toISOString().split('T')[0];
  uss('fg_user', userData);

  toast('Account created! Welcome, ' + name.split(' ')[0] + '! 🔥','success');
  showApp();
  renderHome(); renderWorkouts(); renderExercises();
}

function handleSocialLogin(provider){
  // Simulate social auth
  const name = provider   === 'Anonymous' ? 'Anonymous Athlete' : 'Guest Athlete';
  currentUser = {name, email: name.toLowerCase().replace(' ','.')+Math.random().toString(36).slice(2,6)+'@'+provider.toLowerCase()+'.com'};
  ss('fg_auth_user', currentUser);
  loadUserData();
  toast('Signed in as ' + name + '! 💪','success');
  showApp();
  renderHome(); renderWorkouts(); renderExercises();
}

function handleLogout(){
  // Clear avatar display before wiping currentUser (need key while still set)
  const el = document.getElementById('prof-avatar-display');
  if(el) el.innerHTML = '🏋️';
  currentUser = null;
  localStorage.removeItem('fg_auth_user');
  // Clear in-memory data so next user starts fresh
  history = []; userData = {}; weekGoal = {workouts:5,calories:2000};
  nutGoals = {calories:2000,protein:150,carbs:250,fat:65};
  nutLogs = {}; waterData = {}; customWorkouts = [];
  // Reset active workout if any
  try { document.getElementById('active-screen').classList.remove('open'); } catch(e){}
  // Go back to home screen
  curPage = 'home';
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active','exit'));
  const homeScreen = document.getElementById('s-home');
  if(homeScreen) homeScreen.classList.add('active');
  document.querySelectorAll('.nb').forEach(b=>b.classList.remove('active'));
  const nbHome = document.getElementById('nb-home');
  if(nbHome) nbHome.classList.add('active');
  showAuthOverlay();
  toast('Logged out. See you tomorrow! 👋','success');
}

// ═══════════════════════════════════════════════════════════
// LIGHT / DARK MODE TOGGLE
// ═══════════════════════════════════════════════════════════
let isLightMode = ls('fg_theme','dark') === 'light';

function applyTheme(light){
  if(light){
    document.body.classList.add('light-mode');
  } else {
    document.body.classList.remove('light-mode');
  }
}

function toggleTheme(){
  isLightMode = !isLightMode;
  ss('fg_theme', isLightMode ? 'light' : 'dark');
  applyTheme(isLightMode);
  // Redraw charts after theme switch
  setTimeout(()=>{
    if(curPage==='home') renderHome();
    if(curPage==='profile') renderProfile();
  }, 50);
}

// ── FORGOT PASSWORD FLOW ────────────────────────────────────
let fpResetEmail = '';

// Security questions pool
const FP_QUESTIONS = [
  "What city were you born in?",
  "What was the name of your first pet?",
  "What is your mother's maiden name?",
  "What was your childhood nickname?",
  "What street did you grow up on?"
];

function showForgotPassword(){
  document.getElementById('fp-email').value = '';
  document.getElementById('fp-error1').textContent = '';
  fpGoStep(1);
  document.getElementById('fp-overlay').style.display = 'flex';
  setTimeout(()=>document.getElementById('fp-email').focus(), 120);
}

function closeForgotPassword(){
  const overlay = document.getElementById('fp-overlay');
  overlay.style.animation = 'none';
  overlay.style.opacity = '0';
  overlay.style.transition = 'opacity 0.18s';
  setTimeout(()=>{ overlay.style.display='none'; overlay.style.opacity=''; overlay.style.transition=''; overlay.style.animation=''; }, 180);
  // Pre-fill login email if user entered one
  if(fpResetEmail){
    const loginEmail = document.getElementById('login-email');
    if(loginEmail && !loginEmail.value) loginEmail.value = fpResetEmail;
  }
}

function fpGoStep(n){
  [1,2,3,4].forEach(i=>{
    const el = document.getElementById('fp-step'+i);
    if(el) el.style.display = (i===n)?'':'none';
  });
}

function handleForgotEmail(){
  const email = document.getElementById('fp-email').value.trim();
  const errEl = document.getElementById('fp-error1');
  errEl.textContent = '';
  if(!email){ errEl.textContent='Please enter your email address.'; return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ errEl.textContent='Please enter a valid email address.'; return; }
  const accounts = ls('fg_accounts', []);
  const found = accounts.find(a=>a.email.toLowerCase()===email.toLowerCase());
  if(!found){ errEl.textContent='No account found with this email. Please sign up first.'; return; }
  fpResetEmail = found.email;
  // Assign a deterministic security question based on email hash
  const qIdx = Math.abs(fpResetEmail.split('').reduce((h,c)=>((h<<5)-h+c.charCodeAt(0))|0,0)) % FP_QUESTIONS.length;
  // Store question idx on account if not already set
  if(!found.secQ){ found.secQ = qIdx; found.secA = ''; accounts.forEach((a,i)=>{ if(a.email.toLowerCase()===fpResetEmail.toLowerCase()) accounts[i]=found; }); ss('fg_accounts', accounts); }
  document.getElementById('fp-sec-prompt').textContent = FP_QUESTIONS[found.secQ !== undefined ? found.secQ : qIdx];
  document.getElementById('fp-sec-answer').value = '';
  document.getElementById('fp-error2').textContent = '';
  // If account has a saved answer, require it; otherwise first-time setup
  fpGoStep(2);
  setTimeout(()=>document.getElementById('fp-sec-answer').focus(), 80);
}

function handleSecurityCheck(){
  const answer = document.getElementById('fp-sec-answer').value.trim();
  const errEl = document.getElementById('fp-error2');
  errEl.textContent='';
  if(!answer){ errEl.textContent='Please provide an answer.'; return; }
  const accounts = ls('fg_accounts', []);
  const found = accounts.find(a=>a.email.toLowerCase()===fpResetEmail.toLowerCase());
  if(!found){ errEl.textContent='Account not found. Please restart.'; return; }
  // If they haven't set a security answer yet, this is their first setup — accept and save
  if(!found.secA){
    found.secA = answer.toLowerCase().trim();
    accounts.forEach((a,i)=>{ if(a.email.toLowerCase()===fpResetEmail.toLowerCase()) accounts[i]=found; });
    ss('fg_accounts', accounts);
    fpGoStep(3);
    setTimeout(()=>{ document.getElementById('fp-newpass').focus(); initStrengthMeter(); }, 80);
    return;
  }
  // Compare stored answer
  if(found.secA !== answer.toLowerCase().trim()){ errEl.textContent='Incorrect answer. Please try again.'; return; }
  document.getElementById('fp-error3').textContent='';
  fpGoStep(3);
  setTimeout(()=>{ document.getElementById('fp-newpass').focus(); initStrengthMeter(); }, 80);
}

function initStrengthMeter(){
  const inp = document.getElementById('fp-newpass');
  if(inp._fp_bound) return;
  inp._fp_bound = true;
  inp.addEventListener('input', ()=>{
    const v = inp.value;
    let score = 0;
    if(v.length>=6) score++;
    if(v.length>=10) score++;
    if(/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
    if(/[0-9]/.test(v)) score++;
    if(/[^A-Za-z0-9]/.test(v)) score++;
    const pct = Math.min(100, score*20);
    const fill = document.getElementById('fp-strength-fill');
    const label = document.getElementById('fp-strength-label');
    const colors = ['#ef4444','#f97316','#eab308','#22c55e','#10b981'];
    const labels = ['Too short','Weak','Fair','Strong','Very strong'];
    fill.style.width = pct+'%';
    fill.style.background = colors[score-1] || '#ef4444';
    label.textContent = v.length ? (labels[score-1] || 'Too short') : '';
    label.style.color = colors[score-1] || 'var(--muted)';
  });
}

function handleNewPassword(){
  const newPass = document.getElementById('fp-newpass').value;
  const confirm = document.getElementById('fp-confirmpass').value;
  const errEl = document.getElementById('fp-error3');
  errEl.textContent='';
  if(!newPass || !confirm){ errEl.textContent='Please fill in both fields.'; return; }
  if(newPass.length<6){ errEl.textContent='Password must be at least 6 characters.'; return; }
  if(newPass !== confirm){ errEl.textContent='Passwords do not match.'; return; }
  const accounts = ls('fg_accounts', []);
  let updated = false;
  accounts.forEach((a,i)=>{
    if(a.email.toLowerCase()===fpResetEmail.toLowerCase()){
      accounts[i].password = hashPassword(newPass);
      updated = true;
    }
  });
  if(!updated){ errEl.textContent='Could not update password. Please try again.'; return; }
  ss('fg_accounts', accounts);
  fpGoStep(4);
}

// Apply saved theme on load
applyTheme(isLightMode);

// Init auth gate on load
initAuth();

// ═══════════════════════════════════════════════════════════
// DIET TIPS (matched to Y-Shape / V-Shape routine)
// ═══════════════════════════════════════════════════════════
const DIET_TIPS = {
  shoulder: {
    label: '🔺 Shoulder Day Fuel',
    color: '#ff6b2b',
    timing: 'Pre: 1–2 hrs before · Post: within 45 min',
    tips: [
      { icon:'🍗', title:'High Protein Pre-Workout', body:'Eat 30–40g protein 1–2 hrs before: chicken, eggs, or a protein shake. Muscles need amino acids ready for shoulder pressing volume.' },
      { icon:'🍌', title:'Fast Carbs Post-Workout', body:'Within 30 min after, eat a banana + protein shake. Fast carbs spike insulin, driving nutrients into worked shoulder muscles for rapid repair.' },
      { icon:'🐟', title:'Omega-3 for Joint Health', body:'Shoulders are complex joints. Eat salmon, tuna or sardines 3×/week. Omega-3s reduce joint inflammation from heavy pressing movements.' },
      { icon:'💧', title:'Hydrate Heavily', body:'Drink 500ml water 1 hr before training. Shoulder pressing drops performance fast when dehydrated — even 2% fluid loss cuts strength.' },
      { icon:'🥚', title:'Leucine-Rich Foods', body:'Eggs and Greek yogurt are packed with leucine, the amino acid that directly triggers muscle protein synthesis in deltoid tissue.' },
    ]
  },
  back: {
    label: '🏹 Back Day Fuel',
    color: '#2ee8c4',
    timing: 'Pre: 90 min before · Post: 30–60 min after',
    tips: [
      { icon:'🥩', title:'Creatine + Protein Combo', body:'Back pulls require maximal force output. Pair creatine (5g/day) with 35g protein pre-workout. Creatine boosts pulling strength by 10–20%.' },
      { icon:'🍠', title:'Complex Carbs for Endurance', body:'Back workouts are high-volume. Eat sweet potato or brown rice 90 min before — complex carbs sustain energy across all sets of pull-ups and rows.' },
      { icon:'🥬', title:'Magnesium-Rich Greens', body:'Spinach and broccoli are rich in magnesium, which prevents muscle cramps and improves recovery in the lats and rhomboids after pulling sessions.' },
      { icon:'🍌', title:'Potassium for Muscle Contractions', body:'Bananas pre-workout improve neuromuscular efficiency — better mind-muscle connection during pull-ups and rows means better lat activation.' },
      { icon:'💊', title:'Post-Workout Anti-Inflammatory', body:'Eat berries (blueberries, cherries) after back day. Their antioxidants combat the oxidative stress from high-rep pulling and speed up recovery.' },
    ]
  },
  core: {
    label: '🔥 Core Day Fuel',
    color: '#a78bfa',
    timing: 'Pre: light meal · Post: protein-focused',
    tips: [
      { icon:'🥣', title:'Light Pre-Core Meal', body:'Core training on a full stomach is uncomfortable. Eat a small meal 2 hrs before: oatmeal + egg whites. Avoid heavy fats or fiber right before.' },
      { icon:'☕', title:'Caffeine Enhances Endurance', body:'A black coffee 30 min before core work increases endurance output during planks, mountain climbers, and hollow holds by up to 15%.' },
      { icon:'🫐', title:'Antioxidants for Ab Recovery', body:'Core muscles are trained frequently. Blueberries and spinach help reduce soreness so you can train abs consistently 4–5× per week.' },
      { icon:'🐟', title:'Protein for Visible Abs', body:'Visible abs require low body fat. Lean proteins (tuna, chicken, Greek yogurt) keep you full while maintaining a calorie deficit to reduce belly fat.' },
      { icon:'💧', title:'Cut Sodium Day Before', body:'Water retention hides core definition. The day before core training, reduce sodium intake and drink extra water to flush retained fluid from the midsection.' },
    ]
  },
  rest: {
    label: '😴 Rest Day Fuel',
    color: '#fbbf24',
    timing: 'Focus: recovery nutrition all day',
    tips: [
      { icon:'🥩', title:'Keep Protein High', body:'Rest days still need 1.6–2g protein per kg of bodyweight. Muscles repair on rest days — protein is the raw material. Don\'t drop intake.' },
      { icon:'🥑', title:'Healthy Fats for Hormones', body:'Eat avocado, peanut butter, and eggs on rest days. Dietary fats support testosterone and growth hormone production, key for muscle repair.' },
      { icon:'🍇', title:'Lower Carbs on Rest Days', body:'Reduce carb intake by 20–30% on rest days since you\'re not burning glycogen. Focus on vegetables and fibrous carbs instead of rice or pasta.' },
      { icon:'🫖', title:'Anti-Inflammatory Foods', body:'Turmeric tea, ginger, and tart cherry juice on rest days significantly reduce delayed muscle soreness (DOMS) and improve next-day readiness.' },
      { icon:'🧀', title:'Slow-Release Protein Before Bed', body:'Cottage cheese or casein shake before sleep delivers amino acids overnight — the body\'s prime muscle-repair window is during deep sleep.' },
    ]
  }
};

let activeDietTab = 'shoulder';
function switchDietTab(tab, evt){
  activeDietTab = tab;
  document.querySelectorAll('.diet-tab').forEach(b=>b.classList.remove('active'));
  if(evt && evt.target) evt.target.classList.add('active');
  renderDietTips();
}

function renderDietTips(){
  const data = DIET_TIPS[activeDietTab];
  const el = document.getElementById('diet-tip-content');
  if(!el) return;
  el.innerHTML = `
    <div class="diet-timing" style="border-left:3px solid ${data.color};">⏱ ${data.timing}</div>
    ${data.tips.map(t=>`
      <div class="diet-tip-card">
        <div class="diet-tip-icon">${t.icon}</div>
        <div class="diet-tip-text">
          <div class="diet-tip-title">${t.title}</div>
          <div class="diet-tip-body">${t.body}</div>
        </div>
      </div>
    `).join('')}
  `;
}

// ═══════════════════════════════════════════════════════════
// WORKOUT CALENDAR
// ═══════════════════════════════════════════════════════════
const CAL_PLAN = {
  0: { label:'Rest Day',          color:'rgba(255,255,255,0.15)', emoji:'😴', workout:null },
  1: { label:'Shoulders + Back',  color:'#ff6b2b', emoji:'🔺', workout:'w1' },
  2: { label:'Chest + Core',      color:'#4f9eff', emoji:'🔱', workout:'w5' },
  3: { label:'V-Shape Grind',     color:'#2ee8c4', emoji:'⚡', workout:'w5' },
  4: { label:'Shoulders + Back',  color:'#ff6b2b', emoji:'🔺', workout:'w1' },
  5: { label:'Chest + Core',      color:'#4f9eff', emoji:'💪', workout:'w4' },
  6: { label:'Cardio / Active Rest', color:'#a78bfa', emoji:'🏃', workout:'w6' },
};

const REST_TIPS = [
  'Prioritize 7–9 hrs of sleep tonight — muscles rebuild during deep sleep.',
  'Do 10 min of light stretching to flush out lactic acid from yesterday.',
  'Eat your protein even on rest days — muscles repair on days OFF.',
  'Foam roll your lats and shoulders for 5 min to reduce next-day soreness.',
  'Hydrate extra today — rest days are great for flushing out toxins.',
  'Active recovery: a 20-min walk boosts circulation without taxing muscles.',
];

const CHAMP_TIPS = [
  { name:'Jeff Seid', icon:'🏆', trait:'Y-Frame King', tip:'Train rear delts and upper back 2× more than chest. Wide lats + capped shoulders = the ultimate Y-frame illusion.' },
  { name:'Frank Zane', icon:'⚡', trait:'Aesthetic Legend', tip:'Vacuum pose daily. Sucking in the stomach and holding for 60s shrinks the waist over months, amplifying the V-taper dramatically.' },
  { name:'Steve Cook', icon:'🔥', trait:'Modern Classic', tip:'Never skip shoulder warm-up. Rotator cuff work for 10 min before pressing prevents injury and improves shoulder roundness.' },
  { name:'Arnold S.', icon:'💎', trait:'Mass + Shape', tip:'Train with full range of motion. Partial reps build bulk; full ROM sculpts the caps and striations that define elite physiques.' },
  { name:'Ryan Terry', icon:'🌟', trait:'Men\'s Physique Pro', tip:'Oblique training is just as important as ab training. A tapered waist from the side is built by side planks and wood chops — not crunches.' },
  { name:'Chloe Ting', icon:'👑', trait:'Core & Cardio Queen', tip:'Consistency over intensity. 30-min daily movement beats 2-hour gym sessions 3× a week for body recomposition and sustainable fat loss.' },
];

// ── Timezone-safe local date string: YYYY-MM-DD ──────────
function localDateStr(dateObj){
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth()+1).padStart(2,'0');
  const d = String(dateObj.getDate()).padStart(2,'0');
  return `${y}-${m}-${d}`;
}

let calViewDate   = new Date();
let calSelectedDate = localDateStr(new Date()); // default: today selected

function calPrevMonth(){ calViewDate.setMonth(calViewDate.getMonth()-1); renderCalendar(); }
function calNextMonth(){ calViewDate.setMonth(calViewDate.getMonth()+1); renderCalendar(); }
function calToday(){ calViewDate = new Date(); calSelectedDate = localDateStr(new Date()); renderCalendar(); }

function renderCalendar(){
  const today    = new Date();
  const todayStr = localDateStr(today);
  const y = calViewDate.getFullYear();
  const m = calViewDate.getMonth();

  document.getElementById('cal-month-label').textContent =
    calViewDate.toLocaleDateString([],{month:'long',year:'numeric'}).toUpperCase();

  const firstDay    = new Date(y,m,1).getDay();
  const daysInMonth = new Date(y,m+1,0).getDate();

  // Build a map: dateStr → array of history entries
  const histMap = {};
  history.forEach(h=>{ if(!histMap[h.date]) histMap[h.date]=[]; histMap[h.date].push(h); });

  // Monthly stats
  const monthEntries = history.filter(h=>{
    const [hy,hm] = h.date.split('-').map(Number);
    return hy===y && hm===(m+1);
  });
  const monthDone  = new Set(monthEntries.map(h=>h.date)).size;
  const monthCal   = monthEntries.reduce((s,h)=>s+h.calories,0);
  const monthMins  = monthEntries.reduce((s,h)=>s+h.duration,0);
  const workDays   = [1,2,3,4,5,6]; // Mon–Sat are workout days
  let scheduledCount = 0;
  for(let d=1;d<=daysInMonth;d++){
    const dow = new Date(y,m,d).getDay();
    if(workDays.includes(dow)) scheduledCount++;
  }

  // Render monthly stats strip
  document.getElementById('cal-month-stats').innerHTML = `
    <div class="cal-mstat"><div class="cal-mstat-val" style="color:var(--neon)">${monthDone}</div><div class="cal-mstat-lbl">Done</div></div>
    <div class="cal-mstat-div"></div>
    <div class="cal-mstat"><div class="cal-mstat-val" style="color:var(--orange)">${scheduledCount}</div><div class="cal-mstat-lbl">Scheduled</div></div>
    <div class="cal-mstat-div"></div>
    <div class="cal-mstat"><div class="cal-mstat-val" style="color:var(--cyan)">${monthMins}</div><div class="cal-mstat-lbl">Mins</div></div>
    <div class="cal-mstat-div"></div>
    <div class="cal-mstat"><div class="cal-mstat-val" style="color:var(--yellow)">${monthCal}</div><div class="cal-mstat-lbl">Kcal</div></div>
  `;

  // Render grid
  let html = '';
  for(let i=0;i<firstDay;i++) html += '<div class="cal-cell empty"></div>';

  for(let d=1;d<=daysInMonth;d++){
    const dateObj  = new Date(y,m,d);
    const dow      = dateObj.getDay();
    const plan     = CAL_PLAN[dow];
    const ds       = localDateStr(dateObj); // ← timezone-safe

    const isToday    = ds === todayStr;
    const isSelected = ds === calSelectedDate;
    const entries    = histMap[ds] || [];
    const isDone     = entries.length > 0;

    // isPast: compare date-only, no time component confusion
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const isPast = dateObj < todayMidnight;

    const countBadge = isDone && entries.length > 1
      ? `<div class="cal-count-badge">×${entries.length}</div>` : '';

    html += `<div class="cal-cell ${isToday?'today':''} ${isDone?'done':''} ${isSelected?'selected':''} ${isPast&&!isDone?'past':''}"
      data-date="${ds}"
      onclick="calCellClick('${ds}',${dow})">
      <div class="cal-day-num">${d}</div>
      <div class="cal-day-dot" style="background:${plan.color};"></div>
      <div class="cal-day-emoji">${isDone?'✅':plan.emoji}</div>
      ${countBadge}
    </div>`;
  }
  document.getElementById('cal-grid').innerHTML = html;

  // Champion cards
  document.getElementById('champ-cards').innerHTML = CHAMP_TIPS.map(c=>`
    <div class="champ-card">
      <div class="champ-card-top">
        <div class="champ-icon">${c.icon}</div>
        <div>
          <div class="champ-name">${c.name}</div>
          <div class="champ-trait">${c.trait}</div>
        </div>
      </div>
      <div class="champ-tip-text">"${c.tip}"</div>
    </div>
  `).join('');

  // If a date is selected, re-render its detail panel
  if(calSelectedDate) renderCalDayDetail(calSelectedDate);
}

// ── Day detail panel ──────────────────────────────────────
function renderCalDayDetail(ds){
  const el = document.getElementById('cal-day-detail');
  if(!el) return;

  const dateObj = new Date(ds + 'T12:00:00'); // noon keeps timezone safe
  const dow     = dateObj.getDay();
  const plan    = CAL_PLAN[dow];
  const entries = history.filter(h=>h.date===ds);
  const isDone  = entries.length > 0;
  const todayStr = localDateStr(new Date());
  const isFuture = ds > todayStr;
  const isToday  = ds === todayStr;

  const dateLabel = dateObj.toLocaleDateString([],{weekday:'long',month:'long',day:'numeric',year:'numeric'});
  const workout = plan.workout ? [...WORKOUTS,...customWorkouts].find(x=>x.id===plan.workout) : null;

  let html = `
    <div class="cal-detail-header">
      <div>
        <div class="cal-detail-date">${dateLabel}</div>
        <div class="cal-detail-plan" style="color:${plan.color}">${plan.emoji} ${plan.label}</div>
      </div>
      <div class="cal-detail-close" onclick="closeCalDetail()">✕</div>
    </div>`;

  if(isDone){
    // Show logged sessions
    html += `<div class="cal-detail-badge done-badge">✅ ${entries.length} Workout${entries.length>1?'s':''} Logged</div>`;
    entries.forEach(e=>{
      html += `<div class="cal-detail-session">
        <span class="cal-detail-emoji">${e.emoji||'💪'}</span>
        <div class="cal-detail-session-info">
          <div class="cal-detail-session-name">${esc(e.workoutName)}</div>
          <div class="cal-detail-session-meta">⏱ ${e.duration} min · 🔥 ${e.calories} kcal · 💪 ${e.exercises} exercises</div>
        </div>
      </div>`;
    });
    if(!isFuture && workout){
      html += `<button class="cal-detail-btn secondary" onclick="closeCalDetail();showWorkoutSheet('${esc(plan.workout)}')">➕ Log Another</button>`;
    }
  } else if(plan.workout === null){
    // Rest day
    const tip = REST_TIPS[dateObj.getDate() % REST_TIPS.length];
    html += `
      <div class="cal-detail-badge rest-badge">😴 Rest & Recovery</div>
      <div class="cal-rest-tip">
        <div class="cal-rest-tip-icon">💡</div>
        <div class="cal-rest-tip-text">${tip}</div>
      </div>`;
  } else if(workout){
    // Scheduled workout not yet done
    html += `<div class="cal-detail-badge ${isFuture?'future-badge':'missed-badge'}">${isFuture?'📅 Scheduled':'⚠️ Missed'}</div>
      <div class="cal-detail-workout-preview">
        <div class="cal-detail-wname">${esc(workout.emoji)} ${esc(workout.name)}</div>
        <div class="cal-detail-wmeta">${workout.exercises.length} exercises · ${workout.duration} min · ~${workout.calories} kcal</div>
        <div class="cal-detail-tags">
          <span class="tag" style="background:${esc(workout.color)}20;color:${esc(workout.color)}">${esc(workout.category)}</span>
          <span class="tag" style="background:rgba(255,255,255,0.06);color:var(--muted2)">${esc(workout.difficulty)}</span>
        </div>
        <div class="cal-detail-exercises">
          ${workout.exercises.slice(0,4).map(e=>`
            <div class="cal-detail-ex-row">
              <span>${e.icon}</span>
              <span>${esc(e.name)}</span>
              <span style="margin-left:auto;font-size:0.65rem;font-family:'DM Mono',monospace;color:var(--muted2)">${e.type==='timed'?e.duration+'s':e.sets+'×'+e.reps}</span>
            </div>`).join('')}
          ${workout.exercises.length>4?`<div style="font-size:0.7rem;color:var(--muted);padding:6px 0;">+${workout.exercises.length-4} more exercises</div>`:''}
        </div>
      </div>
      ${!isFuture || isToday ? `<button class="cal-detail-btn primary" onclick="closeCalDetail();showWorkoutSheet('${esc(plan.workout)}')">▶ Start Workout</button>` : ''}`;
  }

  el.innerHTML = html;
  el.classList.add('open');
}

function closeCalDetail(){
  const el = document.getElementById('cal-day-detail');
  if(el) el.classList.remove('open');
  calSelectedDate = null;
  // Remove selected highlight from all cells
  document.querySelectorAll('.cal-cell.selected').forEach(c=>c.classList.remove('selected'));
}

function calCellClick(ds, dow){
  if(calSelectedDate === ds){ closeCalDetail(); return; }
  calSelectedDate = ds;
  // Highlight selected cell
  document.querySelectorAll('.cal-cell.selected').forEach(c=>c.classList.remove('selected'));
  // Find the clicked cell by date attribute
  const cell = document.querySelector(`.cal-cell[data-date="${ds}"]`);
  if(cell) cell.classList.add('selected');
  renderCalDayDetail(ds);
}
