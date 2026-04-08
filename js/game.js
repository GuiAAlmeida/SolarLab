const LEVELS = [
  {
    id: 0,
    name: "O Sol Nasce!",
    emoji: "🌅",
    sunPos: "morning",
    intro: "Bom dia! O sol está nascendo no leste. A placa solar precisa se virar para pegar a luz!",
    challenges: [
      { type: "quiz", q: "De onde o sol nasce todo dia?", options: ["☀️ Leste (manhã)", "🌙 Oeste (noite)", "⬆️ De cima", "❄️ Do norte"], correct: 0, explain: "O sol sempre nasce no leste e se põe no oeste!" },
      { type: "angle", q: "Ajuste a placa para a manhã! O sol está à esquerda.", targetAngle: -40, tolerance: 20, hint: "Vire a placa para a esquerda!" },
      { type: "quiz", q: "Por que a placa solar deve apontar para o sol?", options: ["Para ficar bonita", "Para captar mais luz", "Para não quebrar", "Para girar rápido"], correct: 1, explain: "Quanto mais a placa aponta para o sol, mais energia ela gera!" },
    ],
    fact: "Uma placa solar bem posicionada pode gerar até 30% mais energia do que uma placa fixa!",
    coinsReward: 15,
  },
  {
    id: 1,
    name: "O Meio-Dia!",
    emoji: "☀️",
    sunPos: "noon",
    intro: "O sol está bem no alto! Ao meio-dia, o sol fica quase em cima de nós.",
    challenges: [
      { type: "quiz", q: "Quando o sol está mais forte durante o dia?", options: ["Às 7h da manhã", "Ao meio-dia", "Às 6h da tarde", "À meia-noite"], correct: 1, explain: "O sol é mais forte ao meio-dia, quando está mais alto no céu!" },
      { type: "angle", q: "Ao meio-dia o sol está no alto. Deixe a placa reta!", targetAngle: 0, tolerance: 15, hint: "Deixe a placa na posição central!" },
      { type: "quiz", q: "O que é energia solar?", options: ["Energia do vento", "Energia da água", "Energia da luz do sol", "Energia do fogo"], correct: 2, explain: "A energia solar vem da luz do sol transformada em eletricidade!" },
    ],
    fact: "O sol libera mais energia em 1 hora do que toda a humanidade consome em 1 ano!",
    coinsReward: 20,
  },
  {
    id: 2,
    name: "Sensores LDR!",
    emoji: "👁️",
    sunPos: "afternoon",
    intro: "Oi! Sou o SolarBot! Hoje vamos aprender sobre os sensores de luz, chamados LDR. Eles são os 'olhos' do rastreador solar!",
    challenges: [
      { type: "quiz", q: "O que um sensor LDR faz?", options: ["Mede temperatura", "Detecta luz", "Mede velocidade", "Conta estrelas"], correct: 1, explain: "LDR significa 'Light Dependent Resistor' — ele muda conforme a luz!" },
      { type: "ldr", q: "O LDR direito está recebendo mais luz. Para onde a placa deve se mover?", targetDir: "right", explain: "Quando o LDR direito capta mais luz, a placa deve ir para a direita!" },
      { type: "angle", q: "É tarde! O sol foi para a direita. Ajuste a placa!", targetAngle: 40, tolerance: 20, hint: "Vire a placa para a direita!" },
    ],
    fact: "Os sensores LDR custam menos de R$1 e são fundamentais para os rastreadores solares!",
    coinsReward: 25,
  },
  {
    id: 3,
    name: "Robô Conserteiro",
    emoji: "🔧",
    sunPos: "noon",
    intro: "Ops! A placa solar parou de funcionar. Vamos descobrir o problema e consertar!",
    challenges: [
      { type: "quiz", q: "A placa não gera energia. O que pode estar errado?", options: ["Está suja de poeira", "Está virada para o sol", "É nova", "Tem muita luz"], correct: 0, explain: "A poeira bloqueia a luz solar! Limpar a placa aumenta muito a eficiência!" },
      { type: "quiz", q: "Uma nuvem cobre o sol. O que acontece com a energia?", options: ["Aumenta muito", "Diminui um pouco", "Fica igual", "Para totalmente"], correct: 1, explain: "Nuvens reduzem um pouco a energia, mas as placas continuam funcionando!" },
      { type: "angle", q: "A placa estava virada para o lado errado! Corrija para o meio-dia.", targetAngle: 0, tolerance: 20, hint: "Deixe a placa apontando para cima!" },
    ],
    fact: "Limpar as placas solares regularmente pode aumentar a eficiência em até 15%!",
    coinsReward: 30,
  },
  {
    id: 4,
    name: "Pôr do Sol!",
    emoji: "🌇",
    sunPos: "sunset",
    intro: "O sol está se pondo no oeste. O rastreador acompanhou o sol durante todo o dia!",
    challenges: [
      { type: "quiz", q: "Onde o sol se põe (some) todo dia?", options: ["No leste", "No norte", "No oeste", "No sul"], correct: 2, explain: "O sol sempre nasce no leste e se põe no oeste!" },
      { type: "angle", q: "É fim de tarde! O sol foi para a direita. Ajuste a placa!", targetAngle: 50, tolerance: 15, hint: "Incline bem a placa para a direita!" },
      { type: "quiz", q: "O que é um rastreador solar?", options: ["Um painel fixo", "Uma placa que segue o sol", "Um robô fotográfico", "Uma antena de TV"], correct: 1, explain: "O rastreador solar acompanha o movimento do sol para captar mais energia!" },
    ],
    fact: "Um rastreador solar pode gerar até 40% mais energia do que uma placa fixal ao longo do dia!",
    coinsReward: 35,
  },
  {
    id: 5,
    name: "Mestre Solar!",
    emoji: "🏆",
    sunPos: "noon",
    intro: "Parabéns! Você chegou ao desafio final! Mostre tudo que aprendeu sobre energia solar!",
    challenges: [
      { type: "quiz", q: "Por que usar energia solar é bom para o planeta?", options: ["É mais baratal", "Não polui o ar", "Esquenta mais", "Funciona à noite"], correct: 1, explain: "A energia solar é limpa e renovável — não polui e nunca acaba!" },
      { type: "quiz", q: "O motor do rastreador move a placa. Quem diz para onde mover?", options: ["O vento", "O sensor LDR", "A bateria", "A chuva"], correct: 1, explain: "O sensor LDR detecta a luz e manda o sinal para o motor girar a placa!" },
      { type: "angle", q: "Desafio final! Posicione a placa para máxima energia!", targetAngle: 0, tolerance: 10, hint: "Alinhe perfeitamente com o sol!" },
    ],
    fact: "O projeto de rastreador solar pode ser feito por alunos usando Arduino, LDR e um motor servo!",
    coinsReward: 50,
  },
];

const FACTS_EXTRA = [
  "O Brasil recebe energia solar suficiente para abastecer o mundo por 3 anos!",
  "Uma célula solar transforma luz em eletricidade usando o 'efeito fotovoltaico'.",
  "Satélites no espaço usam painéis solares para funcionar!",
];

let state = {
  currentLevel: 0,
  currentChallenge: 0,
  score: 0,
  coins: 0,
  panelAngle: 0,
  energy: 10,
  completedLevels: [],
  levelStars: {},
  correctAnswers: 0,
  totalAnswers: 0,
  challengeStarted: false,
};

function $(id){ return document.getElementById(id); }

function showScreen(name){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  $('screen-'+name).classList.add('active');
  if(name==='map') renderMap();
  if(name==='title') $('title-coins').textContent = state.coins;
}

function renderMap(){
  const grid = $('levels-grid');
  grid.innerHTML = '';
  LEVELS.forEach((lv,i)=>{
    const completed = state.completedLevels.includes(i);
    const unlocked = i===0 || state.completedLevels.includes(i-1);
    const stars = state.levelStars[i] || 0;
    const btn = document.createElement('div');
    btn.className = 'level-btn ' + (completed?'completed':unlocked?'unlocked':'locked');
    btn.innerHTML = `<div class="level-emoji">${lv.emoji}</div><div class="level-num">Fase ${i+1}</div><div class="level-stars-small">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>`;
    if(unlocked) btn.onclick = ()=>{ playSound('click'); startLevel(i); };
    grid.appendChild(btn);
  });
}

function startLevel(idx){
  state.currentLevel = idx;
  state.currentChallenge = 0;
  state.score = 0;
  state.correctAnswers = 0;
  state.totalAnswers = 0;
  state.energy = 10;
  state.panelAngle = 0;
  state.challengeStarted = false;
  showScreen('game');
  setupScene();
  setTimeout(()=>startTutorialIfNeeded(), 300);
}

const sunPositions = {
  morning:   { left:'8%',  top:'30%' },
  noon:      { left:'44%', top:'8%'  },
  afternoon: { left:'72%', top:'30%' },
  sunset:    { left:'88%', top:'40%' },
};

const skyColors = {
  morning:   'linear-gradient(to bottom, #FF6F00 0%, #FFA726 30%, #87CEEB 100%)',
  noon:      'linear-gradient(to bottom, #1565C0 0%, #42A5F5 60%, #87CEEB 100%)',
  afternoon: 'linear-gradient(to bottom, #0D47A1 0%, #42A5F5 70%, #B3E5FC 100%)',
  sunset:    'linear-gradient(to bottom, #B71C1C 0%, #FF6F00 30%, #FFA726 60%, #B3E5FC 100%)',
};

function setupScene(){
  const lv = LEVELS[state.currentLevel];
  const pos = sunPositions[lv.sunPos];
  const sun = $('sun-ball');
  sun.style.left = pos.left;
  sun.style.top = pos.top;
  $('sky-bg').style.background = skyColors[lv.sunPos];
  setPanelAngle(0);
  updateEnergyBar();
  $('score-display').textContent = '0';
  $('game-coins').textContent = state.coins;
  $('challenge-panel').style.display = 'none';
  showDialog(lv.intro);
  setTimeout(()=>nextChallenge(), 2800);
}

function showDialog(text){
  $('dialog-text').textContent = text;
  $('dialog-bubble').style.display = 'flex';
  $('dialog-bubble').style.animation = 'none';
  requestAnimationFrame(()=>{ $('dialog-bubble').style.animation = 'slide-up 0.4s ease'; });
}

function setPanelAngle(deg){
  state.panelAngle = Math.max(-70, Math.min(70, deg));
  $('panel-wrapper').style.transform = `rotate(${state.panelAngle}deg)`;
  updateLDR();
  updatePanelCells();
}

function updateLDR(){
  const lv = LEVELS[state.currentLevel];
  const sunLeft = parseFloat(sunPositions[lv.sunPos].left);
  const panelFacing = 50 + state.panelAngle * 0.8;
  const diff = sunLeft - panelFacing;
  const ldrL = $('ldr-left');
  const ldrR = $('ldr-right');
  if(Math.abs(diff) < 5){
    ldrL.style.background = '#FFD700';
    ldrR.style.background = '#FFD700';
    ldrL.style.boxShadow = '0 0 8px #FFD700';
    ldrR.style.boxShadow = '0 0 8px #FFD700';
  } else if(diff < 0){
    ldrL.style.background = '#FFD700';
    ldrR.style.background = '#555';
    ldrL.style.boxShadow = '0 0 8px #FFD700';
    ldrR.style.boxShadow = 'none';
  } else {
    ldrL.style.background = '#555';
    ldrR.style.background = '#FFD700';
    ldrL.style.boxShadow = 'none';
    ldrR.style.boxShadow = '0 0 8px #FFD700';
  }
}

function updatePanelCells(){
  const lv = LEVELS[state.currentLevel];
  const sunLeft = parseFloat(sunPositions[lv.sunPos].left);
  const panelFacing = 50 + state.panelAngle * 0.8;
  const alignment = Math.max(0, 1 - Math.abs(sunLeft - panelFacing) / 50);
  for(let i=0;i<12;i++){
    const c = $('cell'+i);
    const intensity = Math.round(25 + alignment * 180);
    c.style.background = `rgb(${Math.max(15, 25-intensity/8)}, ${Math.round(85+intensity*0.4)}, ${Math.round(180+intensity*0.3)})`;
  }
  const energy = Math.round(10 + alignment * 90);
  state.energy = energy;
  updateEnergyBar();
}

function updateEnergyBar(){
  $('energy-bar').style.width = state.energy + '%';
  $('energy-bar').style.background = state.energy > 70
    ? 'linear-gradient(90deg,#4CAF50,#8BC34A)'
    : state.energy > 40
    ? 'linear-gradient(90deg,#FF9800,#FFC107)'
    : 'linear-gradient(90deg,#F44336,#FF5722)';
}

function nextChallenge(){
  const lv = LEVELS[state.currentLevel];
  if(state.currentChallenge >= lv.challenges.length){
    endLevel();
    return;
  }
  const ch = lv.challenges[state.currentChallenge];
  $('challenge-panel').style.display = 'block';
  $('challenge-panel').style.animation = 'none';
  requestAnimationFrame(()=>{ $('challenge-panel').style.animation = 'slide-up 0.5s ease'; });
  renderChallenge(ch);
}

function renderChallenge(ch){
  const panel = $('challenge-panel');
  const title = $('challenge-title');
  const content = $('challenge-content');
  const icons = { quiz:'❓', angle:'🎯', ldr:'👁️' };
  title.textContent = (icons[ch.type]||'🎯') + ' ' + ch.q;

  if(ch.type === 'quiz'){
    showDialog('Pense bem e escolha a resposta correta!');
    content.innerHTML = `<div class="options-grid">${ch.options.map((o,i)=>`<button class="option-btn" onclick="answerQuiz(${i})">${o}</button>`).join('')}</div>`;
  }
  else if(ch.type === 'angle'){
    const current = state.panelAngle;
    showDialog(ch.hint || 'Use o controle para girar a placa solar!');
    content.innerHTML = `
      <div class="angle-control">
        <div class="angle-label">Ângulo da placa: <span id="angle-val">${current}°</span></div>
        <input type="range" class="angle-slider" min="-70" max="70" value="${current}" id="angle-inp" oninput="onAngleInput(this.value)">
        <button class="confirm-btn" onclick="confirmAngle()">✓ Confirmar!</button>
      </div>`;
  }
  else if(ch.type === 'ldr'){
    showDialog('Observe os sensores LDR e escolha!');
    const lv = LEVELS[state.currentLevel];
    content.innerHTML = `
      <div class="options-grid">
        <button class="option-btn" onclick="answerLDR('left')">⬅️ Mover para a esquerda</button>
        <button class="option-btn" onclick="answerLDR('right')">➡️ Mover para a direita</button>
        <button class="option-btn" onclick="answerLDR('up')">⬆️ Mover para cima</button>
        <button class="option-btn" onclick="answerLDR('stay')">⏸️ Ficar parada</button>
      </div>`;
  }
}

function onAngleInput(val){
  setPanelAngle(parseInt(val));
  $('angle-val').textContent = val + '°';
}

function answerQuiz(idx){
  const ch = LEVELS[state.currentLevel].challenges[state.currentChallenge];
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach(b=>b.onclick=null);
  const correct = idx === ch.correct;
  btns[idx].classList.add(correct?'correct':'wrong');
  if(correct) btns[ch.correct].classList.add('correct');
  state.totalAnswers++;
  if(correct){ state.correctAnswers++; addScore(50); playSound('correct'); showFeedback(true, ch.explain); }
  else { playSound('wrong'); showFeedback(false, '💡 ' + ch.explain); }
  setTimeout(()=>{ hideFeedback(); state.currentChallenge++; nextChallenge(); }, 2500);
}

function answerLDR(dir){
  const ch = LEVELS[state.currentLevel].challenges[state.currentChallenge];
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach(b=>b.onclick=null);
  const correct = dir === ch.targetDir;
  state.totalAnswers++;
  if(correct){ state.correctAnswers++; addScore(50); playSound('correct'); showFeedback(true, ch.explain); }
  else { playSound('wrong'); showFeedback(false, '💡 ' + ch.explain); }
  setTimeout(()=>{ hideFeedback(); state.currentChallenge++; nextChallenge(); }, 2500);
}

function confirmAngle(){
  const ch = LEVELS[state.currentLevel].challenges[state.currentChallenge];
  const diff = Math.abs(state.panelAngle - ch.targetAngle);
  const correct = diff <= ch.tolerance;
  state.totalAnswers++;
  if(correct){
    state.correctAnswers++;
    addScore(Math.max(20, 70 - diff));
    playSound('correct');
    showFeedback(true, 'Perfeito! A placa está bem posicionada!');
  } else {
    playSound('wrong');
    showFeedback(false, `Quase! A diferença foi de ${diff.toFixed(0)}°. Tente mais perto!`);
  }
  setTimeout(()=>{ hideFeedback(); state.currentChallenge++; nextChallenge(); }, 2500);
}

function addScore(pts){
  state.score += pts;
  $('score-display').textContent = state.score;
  const el = $('score-display');
  el.style.transform = 'scale(1.5)';
  el.style.color = '#FFD700';
  setTimeout(()=>{ el.style.transform='scale(1)'; el.style.color='#FFD700'; }, 300);
}

function showFeedback(correct, msg){
  const overlay = $('feedback-overlay');
  overlay.className = 'feedback-overlay show ' + (correct?'correct-fb':'wrong-fb');
  $('feedback-emoji').textContent = correct ? ['🎉','⭐','🌟','🎊','🔥'][Math.floor(Math.random()*5)] : ['😅','🤔','💪','😮'][Math.floor(Math.random()*4)];
  $('feedback-msg').textContent = correct ? ['Incrível!','Muito bem!','Show!','Ótimo!','Brilhante!'][Math.floor(Math.random()*5)] : msg || 'Quase lá!';
  if(!correct) setTimeout(()=>showDialog(msg), 400);
}

function hideFeedback(){
  $('feedback-overlay').className = 'feedback-overlay';
}

function endLevel(){
  $('challenge-panel').style.display = 'none';
  const lv = LEVELS[state.currentLevel];
  const accuracy = state.totalAnswers > 0 ? state.correctAnswers / state.totalAnswers : 0;
  const stars = accuracy >= 1 ? 3 : accuracy >= 0.67 ? 2 : 1;
  const coins = Math.round(lv.coinsReward * accuracy);
  state.coins += coins;
  state.levelStars[state.currentLevel] = Math.max(state.levelStars[state.currentLevel]||0, stars);
  if(!state.completedLevels.includes(state.currentLevel)) state.completedLevels.push(state.currentLevel);
  playSound('levelup');
  showDialog('🎉 Fase completa! Você ganhou ' + coins + ' moedas!');
  setTimeout(()=>showResultScreen(stars, coins), 1200);
}

function showResultScreen(stars, coins){
  $('result-robot').textContent = stars===3?'🤖':'🤖';
  $('result-title').textContent = stars===3?'Perfeito!':stars===2?'Muito Bem!':'Continue Assim!';
  $('result-level-name').textContent = 'Missão ' + (state.currentLevel+1) + ' — ' + LEVELS[state.currentLevel].name;
  $('result-score').textContent = state.score;
  $('game-coins').textContent = state.coins;
  [0,1,2].forEach(i=>{
    const el = $('rs'+i);
    el.classList.remove('earned');
    if(i < stars) setTimeout(()=>{ el.classList.add('earned'); playSound('star'); }, 300+i*200);
  });
  const pct = Math.round((stars/3)*100);
  setTimeout(()=>{ $('result-progress').style.width = pct+'%'; }, 500);
  $('fact-text').textContent = LEVELS[state.currentLevel].fact;
  showScreen('result');
}

function replayLevel(){ startLevel(state.currentLevel); }

function nextLevel(){
  const next = state.currentLevel + 1;
  if(next < LEVELS.length && (state.completedLevels.includes(state.currentLevel))){
    startLevel(next);
  } else {
    showScreen('map');
  }
}

function exitToMap(){
  if(!state.completedLevels.includes(state.currentLevel)) state.completedLevels.push(state.currentLevel);
  showScreen('map');
}

let tutStep = 0;
const tutSteps = [
  { icon:'🤖', h:'Olá! Sou o SolarBot!', p:'Vou te ensinar tudo sobre energia solar e rastreadores! Cada fase tem desafios divertidos.' },
  { icon:'☀️', h:'O Sol se move!', p:'O sol nasce no leste de manhã e se põe no oeste à tarde. A placa solar precisa seguir ele!' },
  { icon:'👁️', h:'Sensores LDR', p:'Os sensores de luz (LDR) percebem onde está o sol e dizem para o motor girar a placa!' },
  { icon:'⚡', h:'Gere Energia!', p:'Quanto mais a placa aponta para o sol, mais energia ela gera. Veja a barra de energia!' },
];

function showTutorial(){
  tutStep = 0;
  renderTutorial();
}

function startTutorialIfNeeded(){
  if(state.currentLevel === 0 && state.completedLevels.length === 0){
    showTutorial();
  } else {
    nextChallenge();
  }
}

function renderTutorial(){
  const s = tutSteps[tutStep];
  const container = $('tutorial-container');
  const overlay = document.getElementById('screen-title') === document.querySelector('.screen.active')
    ? null : $('screen-game');

  let el = document.getElementById('tut-overlay');
  if(!el){
    el = document.createElement('div');
    el.id = 'tut-overlay';
    el.className = 'tutorial-overlay';
    (overlay||document.getElementById('screen-title')).appendChild(el);
  }

  const dots = tutSteps.map((_,i)=>`<div class="dot ${i===tutStep?'active':''}"></div>`).join('');
  el.innerHTML = `
    <div class="tutorial-card">
      <div class="tutorial-icon">${s.icon}</div>
      <div class="tutorial-h">${s.h}</div>
      <div class="tutorial-p">${s.p}</div>
      <div class="dot-row">${dots}</div>
      ${tutStep < tutSteps.length-1
        ? `<button class="btn-primary" style="font-size:15px;padding:10px 24px" onclick="tutNext()">Próximo ➤</button>`
        : `<button class="btn-primary" style="font-size:15px;padding:10px 24px" onclick="closeTutorial()">Vamos lá! 🚀</button>`}
    </div>`;
}

function tutNext(){ tutStep++; renderTutorial(); }

function closeTutorial(){
  const el = document.getElementById('tut-overlay');
  if(el) el.remove();
  const active = document.querySelector('.screen.active');
  if(active && active.id === 'screen-game') nextChallenge();
}

const audioCtx = typeof AudioContext !== 'undefined' ? new AudioContext() : null;
function playSound(type){
  if(!audioCtx) return;
  try {
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.connect(g); g.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    if(type==='correct'){
      o.frequency.setValueAtTime(523, now);
      o.frequency.setValueAtTime(659, now+0.1);
      o.frequency.setValueAtTime(784, now+0.2);
      g.gain.setValueAtTime(0.15, now);
      g.gain.exponentialRampToValueAtTime(0.001, now+0.5);
      o.start(now); o.stop(now+0.5);
    } else if(type==='wrong'){
      o.frequency.setValueAtTime(200, now);
      o.frequency.setValueAtTime(150, now+0.15);
      g.gain.setValueAtTime(0.1, now);
      g.gain.exponentialRampToValueAtTime(0.001, now+0.4);
      o.start(now); o.stop(now+0.4);
    } else if(type==='click'){
      o.frequency.setValueAtTime(800, now);
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now+0.15);
      o.start(now); o.stop(now+0.15);
    } else if(type==='levelup'){
      const notes = [523,659,784,1047];
      notes.forEach((f,i)=>{
        const o2 = audioCtx.createOscillator();
        const g2 = audioCtx.createGain();
        o2.connect(g2); g2.connect(audioCtx.destination);
        o2.frequency.value = f;
        g2.gain.setValueAtTime(0.12, now+i*0.12);
        g2.gain.exponentialRampToValueAtTime(0.001, now+i*0.12+0.4);
        o2.start(now+i*0.12); o2.stop(now+i*0.12+0.4);
      });
    } else if(type==='star'){
      o.frequency.setValueAtTime(1200, now);
      o.frequency.exponentialRampToValueAtTime(2400, now+0.2);
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now+0.3);
      o.start(now); o.stop(now+0.3);
    }
  } catch(e){}
}

renderMap();
