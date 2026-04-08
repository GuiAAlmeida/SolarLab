// ══════════════════════════════════════════════
//  SOLAR QUEST 4.0
// ══════════════════════════════════════════════
const CV = document.getElementById('canvas');
const cx = CV.getContext('2d');
let W=0,H=0,HH=0;

// ── ESTADO ──
const G = {
  din:500, bat:0, capBat:100, enTotal:0, co2:0,
  nivel:1, xp:0, desc:0,
  paineis:[{sujo:0,quebrado:false,protegido:false,ang:0}],
  numP:1, maxP:2,   // máximo 2 painéis
  solT:0.18,
  solX:0, solY:0,
  ciclo:60,
  clima:'sol', climaTimer:28,
  efic:0,
  inversores:false, protecao:false, contrato:false, renda:0,
  vel:2,
  rodando:false, pausado:false, completo:false,
  nomePl:'Jogador',
};

// Efeitos
let gotas=[],granizos=[],parts=[],faiscas=[];
const nuvens=Array.from({length:6},(_,i)=>({
  x:Math.random()*2, y:0.05+i*0.07, esc:0.6+i*0.08,
  vel:0.000045+i*0.000012
}));

const NIVEIS=[
  {n:1,nome:'Aprendiz Solar',    xpMax:120,  desc:0},
  {n:2,nome:'Pioneiro Solar',    xpMax:280,  desc:2},
  {n:3,nome:'Técnico Solar',     xpMax:500,  desc:4},
  {n:4,nome:'Engenheiro Solar',  xpMax:800,  desc:7},
  {n:5,nome:'Mestre da Energia', xpMax:1200, desc:11},
  {n:6,nome:'Guardião do Sol',   xpMax:9999, desc:15},
];
const FATOS=[
  "🌱 O Brasil recebe mais de 2.500 horas de sol por ano — entre os maiores índices do mundo. Mesmo em dias nublados, painéis modernos continuam gerando energia!",
  "💡 Um sistema de 5 kW economiza R$200–400/mês na conta de luz. Em apenas 4 a 6 anos o investimento se paga — e os painéis garantem geração por 25 anos!",
  "🌍 Cada kWh solar evita ~0,5 kg de poluição (CO₂). Uma casa com painéis equivale a plantar centenas de árvores por ano — e ainda reduz sua conta de luz!",
  "🔋 Com baterias de armazenamento, você usa energia solar até de noite. A tecnologia fica mais acessível a cada ano e permite independência energética total!",
  "⚡ A energia solar é hoje a mais barata da história humana. Em 10 anos o custo caiu mais de 90% — e continua caindo. É a revolução energética do século!",
  "🏆 Com net metering (compensação de energia), você vende o excedente de volta à rede elétrica — e pode zerar completamente sua conta de luz. Sua casa vira uma usina!",
];
const CLIMA_NM={sol:'☀️ Ensolarado',nublado:'☁️ Nublado',chuva:'🌧️ Chuva',granizo:'🌨️ Granizo',tempestade:'⛈️ Tempestade'};
const CLIMA_EF={sol:1,nublado:0.45,chuva:0.22,granizo:0.08,tempestade:0.05};

const K={esqAD:false,dirAD:false,esqArr:false,dirArr:false};
let ultimoT=0,fID=null;

// ── LOJA config por categoria ──
const LOJA_INFRA=[
  {ico:'🔆',nom:'PAINEL SOLAR',    cu:280,ds:'Novo painel no telhado. Geração +9 kWh/ciclo.',  fn:()=>cPainel()},
  {ico:'🔋',nom:'BATERIA EXTRA',   cu:380,ds:'Amplia bateria em +100 kWh.',                    fn:()=>cBateria()},
  {ico:'⚡',nom:'INVERSOR TURBO',  cu:580,ds:'Eficiência de conversão +50% (único).',          fn:()=>cInversor()},
];
const LOJA_MANUT=[
  {ico:'🧽',nom:'LIMPAR PAINÉIS',  cu:55, ds:'Remove sujeira. Painéis sujos perdem até 65%!', fn:()=>cLimpar()},
  {ico:'🔧',nom:'CONSERTAR PAINEL',cu:140,ds:'Repara painel quebrado pelo granizo.',           fn:()=>cConsertar()},
  {ico:'🛡️',nom:'VIDRO TEMPERADO', cu:480,ds:'Protege todos os painéis contra granizo.',       fn:()=>cProtecao()},
];
const LOJA_NEG=[
  {ico:'💱',nom:'VENDER ENERGIA',  cu:0,  ds:'Vende energia da bateria por R$0,85/kWh.',       fn:()=>vEnde(), gratis:true},
  {ico:'📋',nom:'CONTRATO VERDE',  cu:650,ds:'Renda passiva: +R$8/segundo de empresa parceira.',fn:()=>cContrato()},
];

// ── RANKING local ──
function getRanking(){try{return JSON.parse(localStorage.getItem('sqRank')||'[]');}catch{return[];}}
function salvarRanking(entry){
  let r=getRanking();
  r.push(entry);
  r.sort((a,b)=>b.xp-a.xp);
  r=r.slice(0,10);
  try{localStorage.setItem('sqRank',JSON.stringify(r));}catch{}
  return r;
}

// ── TUTORIAL ──
let tutPag=0;const tutTotal=7;
function buildTutDots(){
  const d=document.getElementById('tutDots');d.innerHTML='';
  for(let i=0;i<tutTotal;i++){
    const s=document.createElement('div');s.className='tutDot'+(i===tutPag?' on':'');
    s.onclick=()=>tutIrPara(i);d.appendChild(s);
  }
}
function tutIrPara(p){
  document.getElementById('ts'+tutPag).classList.remove('on');
  tutPag=Math.max(0,Math.min(tutTotal-1,p));
  document.getElementById('ts'+tutPag).classList.add('on');
  document.getElementById('tutPrev').style.visibility=tutPag>0?'visible':'hidden';
  document.getElementById('tutNext').textContent=tutPag===tutTotal-1?'Fechar ✓':'Próximo ▶';
  document.getElementById('tutNext').className='tutBt prim';
  buildTutDots();
}
function tutNav(d){
  if(tutPag===tutTotal-1&&d>0){fecharTutorial();return;}
  tutIrPara(tutPag+d);
}
function abrirTutorial(){
  tutPag=0;
  document.querySelectorAll('.tutStep').forEach((e,i)=>e.classList.toggle('on',i===0));
  buildTutDots();
  document.getElementById('tutPrev').style.visibility='hidden';
  document.getElementById('tutNext').textContent='Próximo ▶';
  document.getElementById('tutorial').classList.add('on');
  G.pausado=true;
}
function fecharTutorial(){document.getElementById('tutorial').classList.remove('on');G.pausado=false;}
buildTutDots();



// ══════════════════════════════════════════════════════════════
// 🏆 CONQUISTAS SILENCIOSAS
// ══════════════════════════════════════════════════════════════
const CONQUISTAS_DEF = [
  { id:'c01', icon:'⚡', txt:'Primeira coleta!',        cond: g => g.enTotal >= 1 },
  { id:'c02', icon:'🌞', txt:'Sol alinhado!',           cond: g => g.efic >= 95 },
  { id:'c03', icon:'🌧️', txt:'Gerou na chuva!',        cond: g => g.clima==='chuva' && g.efic > 5 },
  { id:'c04', icon:'🔋', txt:'Bateria cheia!',          cond: g => g.bat >= g.capBat },
  { id:'c05', icon:'💰', txt:'R$1.000 acumulados!',     cond: g => g.din >= 1000 },
  { id:'c06', icon:'☀️', txt:'10 kWh gerados!',         cond: g => g.enTotal >= 10 },
  { id:'c07', icon:'🌿', txt:'5 kg de CO₂ evitados!',  cond: g => g.co2 >= 5 },
  { id:'c08', icon:'⛈️', txt:'Sobreviveu à tempestade!',cond: g => g.clima==='tempestade' && g.rodando },
  { id:'c09', icon:'🔆', txt:'Dois painéis instalados!',cond: g => g.numP >= 2 },
  { id:'c10', icon:'🏆', txt:'50 kWh gerados!',         cond: g => g.enTotal >= 50 },
];
const conquistasObtidas = new Set();

function verificarConquistas() {
  if (!G.rodando) return;
  for (const c of CONQUISTAS_DEF) {
    if (!conquistasObtidas.has(c.id) && c.cond(G)) {
      conquistasObtidas.add(c.id);
      mostrarConquista(c.icon, c.txt);
    }
  }
}

function mostrarConquista(icon, txt) {
  const box = document.getElementById('conquistas');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'conquista-toast';
  el.innerHTML = icon + ' CONQUISTA: ' + txt;
  box.appendChild(el);
  setTimeout(() => { el.style.transition='opacity .6s'; el.style.opacity='0'; setTimeout(()=>el.remove(), 700); }, 3500);
}

// ══════════════════════════════════════════════════════════════
// 📊 COMPARADOR DE ENERGIA
// ══════════════════════════════════════════════════════════════
let _compTimer = 0;
function atualizarComparador(dt) {
  if (!G.rodando || G.enTotal <= 0) return;
  _compTimer -= dt;
  if (_compTimer > 0) return;
  _compTimer = 18;

  const kwh = G.enTotal.toFixed(1);
  const tv = (G.enTotal / 0.1).toFixed(0);      // TV LED ~100W
  const cel = (G.enTotal / 0.012).toFixed(0);    // Celular ~12Wh por carga
  const lamp = (G.enTotal / 0.01).toFixed(0);    // Lâmpada LED 10W por hora

  const opcoes = [
    `⚡ ${kwh} kWh = ${tv}h de TV LED`,
    `⚡ ${kwh} kWh = ${cel} cargas de celular`,
    `⚡ ${kwh} kWh = ${lamp}h de lâmpada LED`,
    `🌿 Equivale a ${G.co2.toFixed(1)} kg de CO₂ evitados`,
  ];
  const el = document.getElementById('comparador');
  if (!el) return;
  el.textContent = opcoes[Math.floor(Math.random() * opcoes.length)];
  el.style.opacity = '1';
  setTimeout(() => { el.style.opacity = '0'; }, 6000);
}

// ══════════════════════════════════════════════════════════════
// 💡 CURIOSIDADE DO DIA
// ══════════════════════════════════════════════════════════════
const CURIOSIDADES = [
  '💡 Painéis solares funcionam mesmo em dias nublados — produzem até 25% da capacidade máxima.',
  '🌍 O Brasil tem o 7º maior potencial solar do mundo, com média de 5,5 kWh/m² por dia.',
  '🔋 Uma bateria residencial de 10 kWh abastece uma casa média por cerca de 24 horas.',
  '📉 O custo dos painéis fotovoltaicos caiu mais de 90% nos últimos 10 anos.',
  '🌱 Um sistema de 5 kWp evita cerca de 2 toneladas de CO₂ por ano.',
  '⚡ A energia solar é hoje a fonte elétrica mais barata da história humana.',
  '🏠 Mais de 1 milhão de residências brasileiras já possuem geração solar instalada.',
  '🌡️ Curiosamente, painéis solares perdem eficiência com calor excessivo — o ideal é em torno de 25°C.',
  '💧 A limpeza dos painéis pode aumentar a eficiência em até 20% em regiões com poeira.',
  '🔆 A luz difusa em dias nublados ainda contém fótons suficientes para gerar eletricidade.',
];
let _curiosIdx = 0;
let _curiosTimer = 0;

function atualizarCuriosidade(dt) {
  if (!G.rodando) return;
  _curiosTimer -= dt;
  if (_curiosTimer > 0) return;
  _curiosTimer = 120; // a cada 2 minutos de jogo

  const el = document.getElementById('curiosidade');
  if (!el) return;
  el.textContent = CURIOSIDADES[_curiosIdx % CURIOSIDADES.length];
  _curiosIdx++;
  el.style.opacity = '1';
  setTimeout(() => { el.style.opacity = '0'; }, 9000);
}

// ══════════════════════════════════════════════════════════════
// 🛰️ ESTAÇÃO METEOROLÓGICA REAL — Open-Meteo API (sem chave)
// ══════════════════════════════════════════════════════════════
let estacaoAtiva = false;
let dadosClima = null;
let climaSincronizado = false;
let estacaoPainelAberto = false;

// Mapeamento WMO → clima do jogo
function wmoParaClima(wmo, isDay) {
  if (wmo === 0 || wmo === 1) return isDay ? 'sol' : 'sol';
  if (wmo === 2 || wmo === 3) return 'nublado';
  if ([45,48].includes(wmo)) return 'nublado';
  if ([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(wmo)) return 'chuva';
  if ([71,73,75,77,85,86].includes(wmo)) return 'chuva';
  if ([95,96,99].includes(wmo)) return 'tempestade';
  return 'sol';
}

// Mapeamento WMO → descrição em português
function wmoDescricao(wmo) {
  const desc = {
    0:'Céu limpo',1:'Principalmente limpo',2:'Parcialmente nublado',3:'Nublado',
    45:'Nevoeiro',48:'Nevoeiro com gelo',
    51:'Garoa leve',53:'Garoa moderada',55:'Garoa densa',
    56:'Garoa com gelo leve',57:'Garoa com gelo',
    61:'Chuva leve',63:'Chuva moderada',65:'Chuva forte',
    66:'Chuva com gelo leve',67:'Chuva com gelo',
    71:'Neve leve',73:'Neve moderada',75:'Neve forte',77:'Granizo',
    80:'Chuva passageira leve',81:'Chuva passageira moderada',82:'Chuva torrencial',
    85:'Neve passageira leve',86:'Neve passageira forte',
    95:'Trovoada',96:'Trovoada com granizo',99:'Trovoada com granizo forte',
  };
  return desc[wmo] || 'Desconhecido';
}

async function buscarClimaTempo() {
  const el = document.getElementById('estacaoConteudo');
  if (el) el.innerHTML = '<div style="color:#4af0ff;text-align:center;padding:10px;">⏳ Obtendo localização...</div>';

  if (!navigator.geolocation) {
    mostrarErroEstacao('Geolocalização não disponível no navegador.');
    return;
  }

  const hEstadoEl = document.getElementById('hEstado');
  if (hEstadoEl) { hEstadoEl.textContent = 'Buscando...'; hEstadoEl.classList.add('loading'); }

  navigator.geolocation.getCurrentPosition(async (pos) => {
    const {latitude: lat, longitude: lon} = pos.coords;
    if (el) el.innerHTML = '<div style="color:#4af0ff;text-align:center;padding:10px;">🌐 Consultando estação...</div>';

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,wind_direction_10m,uv_index&wind_speed_unit=kmh&timezone=auto`;
      const resp = await fetch(url);
      if (!resp.ok) throw new Error('Erro HTTP ' + resp.status);
      const data = await resp.json();
      const c = data.current;

      dadosClima = {
        temperatura: c.temperature_2m,
        sensacao: c.apparent_temperature,
        umidade: c.relative_humidity_2m,
        wmo: c.weather_code,
        vento: c.wind_speed_10m,
        direcaoVento: c.wind_direction_10m,
        uv: c.uv_index ?? '--',
        isDay: c.is_day,
        descricao: wmoDescricao(c.weather_code),
        climaJogo: wmoParaClima(c.weather_code, c.is_day),
        lat: lat.toFixed(2),
        lon: lon.toFixed(2),
        hora: new Date().toLocaleTimeString('pt-BR', {hour:'2-digit',minute:'2-digit'}),
      };

      renderizarEstacao();
      const hEl = document.getElementById('hEstado');
      if (hEl) { hEl.classList.remove('loading'); hEl.textContent = dadosClima.descricao.substring(0,12) + (dadosClima.descricao.length > 12 ? '…' : ''); }

      if (climaSincronizado) aplicarClimaReal();

    } catch(err) {
      mostrarErroEstacao('Falha ao conectar à API. Verifique sua internet.');
      document.getElementById('hEstado').textContent = 'Erro API';
    }
  }, (err) => {
    const msgs = {1:'Permissão negada.',2:'Posição indisponível.',3:'Tempo esgotado.'};
    mostrarErroEstacao(msgs[err.code] || 'Erro de geolocalização.');
    document.getElementById('hEstado').textContent = 'Sem GPS';
  }, {timeout:10000, maximumAge:300000});
}

function renderizarEstacao() {
  if (!dadosClima) return;
  const d = dadosClima;
  const efJogo = {'sol':'100%','nublado':'45%','chuva':'22%','granizo':'8%','tempestade':'5%'}[d.climaJogo] || '?';
  const corClima = {'sol':'#FFD700','nublado':'#87CEEB','chuva':'#4af0ff','granizo':'#a0d8ef','tempestade':'#ff6b6b'}[d.climaJogo] || '#fff';

  const direcoes = ['N','NE','L','SE','S','SO','O','NO'];
  const direcaoStr = direcoes[Math.round(d.direcaoVento / 45) % 8];

  document.getElementById('estacaoConteudo').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;margin-bottom:8px;">
      <div>🌡️ Temperatura</div><div style="color:#FFD700;font-weight:bold;">${d.temperatura}°C</div>
      <div>🌡️ Sensação</div><div style="color:#ffa500;">${d.sensacao}°C</div>
      <div>💧 Umidade</div><div style="color:#4af0ff;">${d.umidade}%</div>
      <div>💨 Vento</div><div style="color:#87CEEB;">${d.vento} km/h ${direcaoStr}</div>
      <div>☀️ Índice UV</div><div style="color:${d.uv>7?'#ff4444':d.uv>3?'#ffa500':'#00ff88'}">${d.uv}</div>
      <div>🌤 Condição</div><div style="color:${corClima};font-size:10px;">${d.descricao}</div>
    </div>
    <div style="border-top:1px solid rgba(74,240,255,0.2);padding-top:8px;margin-top:4px;">
      <div style="font-size:10px;color:rgba(255,255,255,0.4);">→ Equivale no jogo:</div>
      <div style="font-size:13px;color:${corClima};font-weight:bold;margin-top:2px;">
        ${{'sol':'☀️ Ensolarado','nublado':'☁️ Nublado','chuva':'🌧️ Chuva','granizo':'🌨️ Granizo','tempestade':'⛈️ Tempestade'}[d.climaJogo]} 
        <span style="color:rgba(255,255,255,0.5);font-size:10px;">(${efJogo} eficiência)</span>
      </div>
    </div>
    <div style="font-size:9px;color:rgba(255,255,255,0.3);margin-top:8px;">📍 ${d.cidade || (d.lat+'°, '+d.lon+'°')} · Atualizado ${d.hora}</div>
  `;
}

function mostrarErroEstacao(msg) {
  const hEl = document.getElementById('hEstado');
  if (hEl) hEl.classList.remove('loading');
  const el = document.getElementById('estacaoConteudo');
  if (el) el.innerHTML = `<div style="color:#ff6b6b;font-size:11px;padding:8px 0;">⚠️ ${msg}<br><br><span style="color:rgba(255,255,255,0.4);font-size:10px;">Clique em ↺ ATUALIZAR para tentar novamente.</span></div>`;
}



// Pausa o jogo enquanto o jogador digita na busca de cidade
let _jogoPausadoParaBusca = false;
function pausarParaBusca() {
  if (G.rodando && !G.pausado) {
    G.pausado = true;
    _jogoPausadoParaBusca = true;
    addLog('⌨️ Jogo pausado para busca de cidade...', 'd');
  }
}
function retomarDepoisBusca() {
  if (_jogoPausadoParaBusca) {
    G.pausado = false;
    _jogoPausadoParaBusca = false;
    addLog('▶️ Jogo retomado!', 'v');
  }
}

async function buscarPorCidade() {
  const input = document.getElementById('inputCidade');
  const cidade = (input ? input.value : '').trim();
  if (!cidade) { mostrarErroEstacao('Digite o nome de uma cidade.'); return; }

  const el = document.getElementById('estacaoConteudo');
  if (el) el.innerHTML = '<div style="color:#4af0ff;text-align:center;padding:10px;">🌐 Buscando ' + cidade + '...</div>';
  const hEl = document.getElementById('hEstado');
  if (hEl) { hEl.textContent = 'Buscando...'; hEl.classList.add('loading'); }

  try {
    // Geocoding via Open-Meteo
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt&format=json`;
    const geoResp = await fetch(geoUrl);
    const geoData = await geoResp.json();
    if (!geoData.results || geoData.results.length === 0) {
      mostrarErroEstacao('Cidade "' + cidade + '" não encontrada. Tente com o país: Ex: Bauru, BR');
      if (hEl) { hEl.classList.remove('loading'); hEl.textContent = 'Não encontrada'; }
      return;
    }
    const { latitude: lat, longitude: lon, name, country } = geoData.results[0];

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,wind_direction_10m,uv_index&wind_speed_unit=kmh&timezone=auto`;
    const resp = await fetch(url);
    if (!resp.ok) throw new Error('Erro HTTP ' + resp.status);
    const data = await resp.json();
    const c = data.current;

    dadosClima = {
      temperatura: c.temperature_2m,
      sensacao: c.apparent_temperature,
      umidade: c.relative_humidity_2m,
      wmo: c.weather_code,
      vento: c.wind_speed_10m,
      direcaoVento: c.wind_direction_10m,
      uv: c.uv_index ?? '--',
      isDay: c.is_day,
      descricao: wmoDescricao(c.weather_code),
      climaJogo: wmoParaClima(c.weather_code, c.is_day),
      lat: lat.toFixed(2),
      lon: lon.toFixed(2),
      cidade: name + ', ' + country,
      hora: new Date().toLocaleTimeString('pt-BR', {hour:'2-digit',minute:'2-digit'}),
    };

    renderizarEstacao();
    if (hEl) { hEl.classList.remove('loading'); hEl.textContent = dadosClima.descricao.substring(0,12) + (dadosClima.descricao.length > 12 ? '…' : ''); }
    if (climaSincronizado) aplicarClimaReal();
    retomarDepoisBusca();

  } catch(err) {
    mostrarErroEstacao('Falha ao conectar à API. Verifique sua internet.');
    if (hEl) { hEl.classList.remove('loading'); hEl.textContent = 'Erro API'; }
    retomarDepoisBusca();
  }
}

function toggleEstacaoPanel() {
  estacaoPainelAberto = !estacaoPainelAberto;
  const panel = document.getElementById('estacaoPanel');
  if (panel) panel.style.display = estacaoPainelAberto ? 'block' : 'none';
  if (estacaoPainelAberto && !dadosClima) buscarClimaTempo();
}

function toggleSincronizacao() {
  climaSincronizado = document.getElementById('chkSincronizar').checked;
  const status = document.getElementById('sincStatus');
  if (status) status.style.display = climaSincronizado ? 'block' : 'none';
  if (climaSincronizado && dadosClima) {
    aplicarClimaReal();
    addLog('🛰️ Clima sincronizado com estação real!', 'v');
  } else if (!climaSincronizado) {
    addLog('🎲 Voltando ao clima aleatório do jogo.', 'd');
  }
}

function aplicarClimaReal() {
  if (!dadosClima || !G.rodando) return;
  const ant = G.clima;
  G.clima = dadosClima.climaJogo;
  G.climaTimer = 60; // manter por 60s antes de re-checar
  gotas = []; granizos = [];
  if (G.clima !== ant) {
    const nomes = {sol:'☀️ Ensolarado',nublado:'☁️ Nublado',chuva:'🌧️ Chuva',granizo:'🌨️ Granizo',tempestade:'⛈️ Tempestade'};
    addLog(`🛰️ Estação real: ${nomes[G.clima]}`, 'v');
  }
}

// mudarClima é interceptada no atualizarClima() para respeitar sincronização

// Iniciar busca automática ao carregar
setTimeout(() => {
  buscarClimaTempo();
  // Atualizar a cada 10 minutos
  setInterval(buscarClimaTempo, 10 * 60 * 1000);
}, 1500);

// ══════════════════════════════════════════════════════════════

// ── INICIAR ──
document.getElementById('btnStart').addEventListener('click',iniciar);
document.getElementById('inputNome').addEventListener('keydown',e=>{if(e.key==='Enter')iniciar();});

function iniciar(){
  const nome=(document.getElementById('inputNome').value||'').trim();
  G.nomePl=nome||'Jogador';
  document.getElementById('hudNomeTxt').textContent=G.nomePl;
  document.getElementById('telaInicio').style.display='none';
  resize(); window.addEventListener('resize',resize);

  window.addEventListener('keydown',e=>{
    if(e.key==='a'||e.key==='A') K.esqAD=true;
    if(e.key==='d'||e.key==='D') K.dirAD=true;
    if(e.key==='ArrowLeft'){e.preventDefault();K.esqArr=true;}
    if(e.key==='ArrowRight'){e.preventDefault();K.dirArr=true;}
    if(e.key===' '||e.key==='Enter'){e.preventDefault();coletar();}
    if(e.key==='l'||e.key==='L') abrirLoja();
    if(e.key==='Escape'){fecharLoja();fecharTutorial();}
  });
  window.addEventListener('keyup',e=>{
    if(e.key==='a'||e.key==='A') K.esqAD=false;
    if(e.key==='d'||e.key==='D') K.dirAD=false;
    if(e.key==='ArrowLeft') K.esqArr=false;
    if(e.key==='ArrowRight') K.dirArr=false;
  });

  // Mouse drag para girar
  let drag=false,lmx=0,dragIdx=0;
  CV.addEventListener('mousedown',e=>{
    drag=true;lmx=e.clientX;
    // determina qual painel está mais próximo horizontalmente
    dragIdx=painelMaisProximo(e.clientX);
  });
  window.addEventListener('mouseup',()=>drag=false);
  window.addEventListener('mousemove',e=>{
    if(drag){
      const delta=(e.clientX-lmx)*0.55;
      G.paineis[dragIdx].ang=cl(G.paineis[dragIdx].ang+delta,-82,82);
      lmx=e.clientX;
    }
  });

  // Touch
  let ltx=0,ltIdx=0;
  CV.addEventListener('touchstart',e=>{
    ltx=e.touches[0].clientX;
    ltIdx=painelMaisProximo(ltx);
  },{passive:true});
  CV.addEventListener('touchmove',e=>{
    const delta=(e.touches[0].clientX-ltx)*0.45;
    G.paineis[ltIdx].ang=cl(G.paineis[ltIdx].ang+delta,-82,82);
    ltx=e.touches[0].clientX;
  },{passive:true});

  // Botões mobile — mL gira painel 0 (A/D), mR gira painel 1 (setas)
  const mL=document.getElementById('mL'),mR=document.getElementById('mR');
  mL.addEventListener('touchstart',()=>K.esqAD=true,{passive:true});
  mL.addEventListener('touchend',()=>K.esqAD=false,{passive:true});
  mR.addEventListener('touchstart',()=>K.dirArr=true,{passive:true});
  mR.addEventListener('touchend',()=>K.dirArr=false,{passive:true});

  renderLoja();
  addLog('☀️ Gire o painel para apontar ao sol!','d');
  addLog('⌨️ A/D = Painel 1 · Setas ← → = Painel 2','d');

  G.rodando=true;
  ultimoT=performance.now();
  fID=requestAnimationFrame(loop);

  // Relógio
  setInterval(atualizarRelogio,1000);
  atualizarRelogio();
}

function atualizarRelogio(){
  const now=new Date();
  const h=now.getHours().toString().padStart(2,'0');
  const m=now.getMinutes().toString().padStart(2,'0');
  const s=now.getSeconds().toString().padStart(2,'0');
  document.getElementById('relogioTxt').textContent=`${h}:${m}:${s}`;
}

// retorna índice do painel mais próximo da posição X do mouse
function painelMaisProximo(mx){
  if(G.paineis.length<=1) return 0;
  let best=0,bestD=Infinity;
  for(let i=0;i<G.paineis.length;i++){
    const{x}=getPBaseIdx(i);
    const d=Math.abs(mx-x);
    if(d<bestD){bestD=d;best=i;}
  }
  return best;
}

function resize(){
  W=CV.width=window.innerWidth;
  H=CV.height=window.innerHeight;
  HH=document.getElementById('hud').offsetHeight||52;
}

// ── LOOP ──
function loop(agora){
  if(!G.rodando)return;
  const dt=Math.min((agora-ultimoT)/1000,0.1);
  ultimoT=agora;
  if(!G.pausado&&!G.completo) atualizar(dt*G.vel, dt);
  desenhar();
  hudSync();
  fID=requestAnimationFrame(loop);
}

// ── ATUALIZAR ──
function atualizar(dt,dtR){
  // Painel 0: A/D
  if(K.esqAD&&G.paineis[0]) G.paineis[0].ang=cl(G.paineis[0].ang-85*dt,-82,82);
  if(K.dirAD&&G.paineis[0]) G.paineis[0].ang=cl(G.paineis[0].ang+85*dt,-82,82);
  // Painel 1: setas
  if(K.esqArr&&G.paineis[1]) G.paineis[1].ang=cl(G.paineis[1].ang-85*dt,-82,82);
  if(K.dirArr&&G.paineis[1]) G.paineis[1].ang=cl(G.paineis[1].ang+85*dt,-82,82);

  // Sol atravessa o céu
  G.solT+=dt/G.ciclo;
  if(G.solT>1) G.solT-=1;
  const ang=G.solT*Math.PI;
  G.solX=W*0.1+W*0.8*G.solT;
  G.solY=HH+(H-HH)*0.68-Math.sin(ang)*(H-HH)*0.52;

  // Ângulo alvo do painel
  G.pAlvo=cl((G.solT-0.5)*140,-75,75);

  // Nuvens
  for(const n of nuvens){
    n.x+=n.vel*dt*(G.clima==='tempestade'?5:G.clima==='chuva'?2.5:1);
    if(n.x>1.3) n.x=-0.3;
  }

  atualizarClima(dt);
  calcEfic();
  verificarConquistas();
  atualizarComparador(dt);
  atualizarCuriosidade(dt);

  // Geração
  const gerBase=G.numP*5.5;
  const mult=G.inversores?1.5:1;
  const gerado=gerBase*G.efic*mult*dt;
  const espaco=G.capBat-G.bat;
  const real=Math.min(gerado,espaco);
  if(real>0){
    G.bat+=real; G.enTotal+=real; G.co2+=real*0.5; // poluição evitada em kg
    if(Math.random()<0.07*G.efic) spFaisca();
  }

  if(G.contrato) G.din+=G.renda*dt;

  // Sujeira
  if(Math.random()<0.004*dt){
    const idx=~~(Math.random()*G.paineis.length);
    if(G.paineis[idx]&&!G.paineis[idx].quebrado){
      G.paineis[idx].sujo=cl(G.paineis[idx].sujo+0.05,0,1);
      if(G.paineis[idx].sujo>0.55&&G.paineis[idx].sujo<0.62)
        addLog(`🧽 Painel ${idx+1} sujo! Limpe na loja.`,'d');
    }
  }

  atualizarEfeitos(dt);
  document.getElementById('btnCol').disabled=G.bat<3;
}

function atualizarClima(dt){
  G.climaTimer-=dt;
  if(G.climaTimer<=0){
    if(climaSincronizado && dadosClima && G.rodando) aplicarClimaReal();
    else mudarClima();
  }
  if(G.clima==='chuva'||G.clima==='tempestade'){
    const q=G.clima==='tempestade'?5:2;
    for(let i=0;i<q;i++) if(Math.random()<0.4) spGota();
  }
  if(G.clima==='granizo'&&Math.random()<0.07) spGranizo();
}

function mudarClima(){
  const ant=G.clima;
  const pool=G.nivel<2
    ?['sol','sol','sol','sol','nublado','nublado']
    :G.nivel<4
    ?['sol','sol','sol','nublado','nublado','chuva','chuva','granizo']
    :['sol','sol','nublado','nublado','chuva','chuva','granizo','granizo','tempestade'];
  G.clima=pool[~~(Math.random()*pool.length)];
  const dur={sol:28+Math.random()*20,nublado:12+Math.random()*14,chuva:9+Math.random()*10,granizo:6+Math.random()*7,tempestade:7+Math.random()*8};
  G.climaTimer=dur[G.clima]||18;
  gotas=[];granizos=[];
  if(G.clima==='granizo') mostrarAlerta('⚠️ GRANIZO SE APROXIMANDO! Proteja os painéis!',5);
  else if(G.clima==='tempestade') mostrarAlerta('⛈️ TEMPESTADE! Eficiência muito reduzida!',5);
  else if(G.clima==='chuva') addLog('🌧️ Chuva! Eficiência reduzida.','d');
  else if(G.clima==='sol'&&ant!=='sol') addLog('☀️ Sol voltou! Reposicione o painel.','d');
}

function calcEfic(){
  // Eficiência média de todos os painéis considerando seus ângulos individuais
  let totalEfic=0;
  const fClima=CLIMA_EF[G.clima]??1;
  const fHora=Math.max(0,Math.sin(G.solT*Math.PI));
  for(const p of G.paineis){
    if(p.quebrado){totalEfic+=0;continue;}
    const difAng=Math.abs(p.ang-G.pAlvo);
    const fAng=cl(1-difAng/85,0,1);
    const fP=1-p.sujo*0.65;
    totalEfic+=fAng*fClima*fP*fHora;
  }
  G.efic=cl(totalEfic/G.paineis.length,0,1);
}

// ── EFEITOS ──
function spGota(){
  gotas.push({x:Math.random()*W,y:HH,vy:220+Math.random()*280,
    vx:G.clima==='tempestade'?-80+Math.random()*30:-15+Math.random()*15,
    len:9+Math.random()*12,a:0.35+Math.random()*0.45});
}
function spGranizo(){
  granizos.push({x:Math.random()*W,y:HH,vy:270+Math.random()*180,
    vx:-25+Math.random()*50,r:3+Math.random()*3.5,vivo:true});
}
function spFaisca(){
  const b=getPBase();
  faiscas.push({x:b.x+(-20+Math.random()*40),y:b.y+(-10+Math.random()*20),
    vx:-25+Math.random()*50,vy:-70-Math.random()*60,vida:1,
    em:['⚡','✨','💫'][~~(Math.random()*3)],tam:13+Math.random()*9});
}
function spImpacto(x,y){
  for(let i=0;i<10;i++) parts.push({x,y,vx:-120+Math.random()*240,
    vy:-180+Math.random()*120,vida:1,r:3+Math.random()*3,cor:'#88aaff'});
}

function atualizarEfeitos(dt){
  for(let i=gotas.length-1;i>=0;i--){
    const g=gotas[i];g.x+=g.vx*dt;g.y+=g.vy*dt;if(g.y>H)gotas.splice(i,1);}
  for(let i=granizos.length-1;i>=0;i--){
    const g=granizos[i];g.x+=g.vx*dt;g.y+=g.vy*dt;
    if(!G.protecao&&g.vivo){
      for(let j=0;j<G.paineis.length;j++){
        const pb=getPBaseIdx(j),dx=g.x-pb.x,dy=g.y-pb.y;
        if(Math.sqrt(dx*dx+dy*dy)<38&&!G.paineis[j].quebrado){
          G.paineis[j].quebrado=true;g.vivo=false;
          spImpacto(pb.x,pb.y);
          mostrarAlerta(`💥 PAINEL ${j+1} QUEBRADO! Conserte na loja.`,5);
          addLog(`💥 Granizo destruiu o painel ${j+1}!`,'p');break;
        }
      }
    }
    if(g.y>H)granizos.splice(i,1);
  }
  for(let i=faiscas.length-1;i>=0;i--){
    const f=faiscas[i];f.x+=f.vx*dt;f.y+=f.vy*dt;f.vida-=dt*1.8;if(f.vida<=0)faiscas.splice(i,1);}
  for(let i=parts.length-1;i>=0;i--){
    const p=parts[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=220*dt;p.vida-=dt*1.6;if(p.vida<=0)parts.splice(i,1);}
}

// ── POSIÇÃO DOS PAINÉIS ──
function getCasaDim(){
  const cw=cl(W*0.42,220,380); // casa maior
  const ch=cw*0.85;
  const ySolo=H-(H-HH)*0.2;
  const cy=ySolo-ch;
  const cleft=W*0.5-cw*0.5;
  return{cw,ch,ySolo,cy,cleft};
}
function getPBase(){return getPBaseIdx(~~(G.paineis.length/2));}
function getPBaseIdx(i){
  const{cw,ch,cy,cleft}=getCasaDim();
  // painéis ficam sobre o telhado, espaçados
  const span=cw*0.38;
  const px=W*0.5-span*(G.paineis.length-1)*0.5+i*span;
  // posição Y = cume do telhado + descida proporcional
  const roofTop=cy;
  const roofMid=cy+ch*0.34;
  const t=Math.abs(px-(W*0.5))/(cw*0.55);
  const py=roofTop+(roofMid-roofTop)*cl(t,0,1);
  return{x:px,y:py};
}
function getPW(){return cl(W*0.09,55,80);}
function getPH(){return cl(W*0.055,32,50);}

// ══════════════════════════════════════════════
//  DESENHO
// ══════════════════════════════════════════════
function desenhar(){
  cx.clearRect(0,0,W,H);
  dCeu(); dSol(); dNuvens(); dMontanhas(); dSolo(); dArvores();
  dCasa(); dPaineis(); dGotas(); dGranizos();
  dFaiscas(); dParts(); dIndicador(); dNoite();
  const pct=cl(G.bat/G.capBat,0,1);
  const bf=document.getElementById('batF');
  bf.style.height=(pct*100)+'%';
  bf.style.background=pct>.6?'linear-gradient(0deg,#00c853,#00ff88)':
    pct>.3?'linear-gradient(0deg,#ffd700,#ffee58)':'linear-gradient(0deg,#ff3d3d,#ff7043)';
}

function dCeu(){
  const t=G.solT; // 0..1, sun position across sky
  // Sky colors shift based on time of day and weather
  let top,mid,bot,haze;
  if(G.clima==='tempestade'){top='#05080f';mid='#0c1220';bot='#121828';haze='rgba(30,20,50,0.0)';}
  else if(G.clima==='granizo'){top='#1a2030';mid='#28303e';bot='#363e4c';haze='rgba(80,90,110,0.0)';}
  else if(G.clima==='chuva'){top='#1c2a38';mid='#243442';bot='#2e3e50';haze='rgba(60,90,120,0.0)';}
  else if(G.clima==='nublado'){top='#4a5a6e';mid='#6a7a8e';bot='#8a9aaa';haze='rgba(180,195,210,0.0)';}
  else if(t<0.12||t>0.88){// dawn/dusk
    top='#0d1a2e';mid='#3a2a18';bot='#c8703a';haze='rgba(255,120,40,0.0)';
  } else {
    top='#0d3a6e';mid='#1a6aaa';bot='#5abce8';haze='rgba(180,220,255,0.0)';
  }
  const g=cx.createLinearGradient(0,HH,0,H*0.78);
  g.addColorStop(0,top);g.addColorStop(0.5,mid);g.addColorStop(1,bot);
  cx.fillStyle=g;cx.fillRect(0,HH,W,H-HH);

  // Horizon glow at dawn/dusk
  if(G.clima==='sol'&&(t<0.18||t>0.82)){
    const gx=t<0.18?W*t/0.18:W*(1-(t-0.82)/0.18);
    const hg=cx.createRadialGradient(gx,H*0.78,0,gx,H*0.78,W*0.4);
    const str=t<0.18?t/0.18:(1-(t-0.82)/0.18);
    hg.addColorStop(0,`rgba(255,140,30,${str*0.55})`);
    hg.addColorStop(0.5,`rgba(255,90,20,${str*0.22})`);
    hg.addColorStop(1,'rgba(255,60,0,0)');
    cx.fillStyle=hg;cx.fillRect(0,H*0.5,W,H*0.35);
  } else if(G.clima==='sol'){
    // midday subtle horizon brightness
    const hg=cx.createLinearGradient(0,H*0.7,0,H*0.82);
    hg.addColorStop(0,'rgba(200,230,255,0)');
    hg.addColorStop(1,'rgba(200,230,255,0.12)');
    cx.fillStyle=hg;cx.fillRect(0,H*0.7,W,H*0.15);
  }

  // Stars
  const showStars=G.clima==='tempestade'||t<0.1||t>0.9;
  if(showStars){
    const brightStars=[[.08,.04],[.18,.12],[.32,.06],[.47,.09],[.55,.03],[.68,.14],[.78,.07],[.85,.11],[.93,.05],[.22,.18],[.61,.16]];
    for(let i=0;i<brightStars.length;i++){
      const [sx,sy]=brightStars[i];
      const twinkle=0.5+0.5*Math.sin(performance.now()*0.001*(1+i*0.3)+i);
      const al=G.clima==='tempestade'?twinkle*0.25:twinkle*0.85;
      cx.fillStyle=`rgba(255,255,240,${al})`;
      cx.beginPath();cx.arc(sx*W,HH+(H-HH)*sy,1+Math.random()*0.5,0,Math.PI*2);cx.fill();
    }
  }
}

function dSol(){
  if(G.clima==='tempestade')return;
  const x=G.solX,y=G.solY;
  const r=cl((H-HH)*0.07,24,46);
  const t=G.solT;
  // Colour shifts orange at dawn/dusk
  const isDusk=t<0.18||t>0.82;
  const a=G.clima==='nublado'?0.22:G.clima==='chuva'?0.12:G.clima==='granizo'?0.08:0.95;

  // Atmospheric glow
  if(a>0.15){
    const glow=cx.createRadialGradient(x,y,r*.4,x,y,r*4.5);
    const gc=isDusk?`rgba(255,130,30,${a*0.18})`:`rgba(255,220,80,${a*0.14})`;
    glow.addColorStop(0,gc);glow.addColorStop(1,'rgba(255,200,0,0)');
    cx.fillStyle=glow;cx.beginPath();cx.arc(x,y,r*4.5,0,Math.PI*2);cx.fill();
  }

  // Rays (only when bright)
  if(a>0.5){
    cx.save();cx.translate(x,y);
    const rot=performance.now()*0.00025;
    for(let i=0;i<12;i++){
      const ang=i/12*Math.PI*2+rot;
      const len=r*(0.55+0.45*(i%3===0?1:0.6));
      const al=a*(i%2===0?0.35:0.2);
      cx.strokeStyle=isDusk?`rgba(255,160,60,${al})`:`rgba(255,235,100,${al})`;
      cx.lineWidth=i%3===0?2.5:1.2;
      cx.beginPath();cx.moveTo(Math.cos(ang)*(r+2),Math.sin(ang)*(r+2));
      cx.lineTo(Math.cos(ang)*(r+len),Math.sin(ang)*(r+len));cx.stroke();
    }
    cx.restore();
  }

  // Sun disc
  const sg=cx.createRadialGradient(x-r*.3,y-r*.3,0,x,y,r);
  if(isDusk){
    sg.addColorStop(0,`rgba(255,255,200,${a})`);
    sg.addColorStop(0.4,`rgba(255,180,60,${a})`);
    sg.addColorStop(1,`rgba(255,90,20,${a*0.85})`);
  } else {
    sg.addColorStop(0,`rgba(255,255,220,${a})`);
    sg.addColorStop(0.45,`rgba(255,230,50,${a})`);
    sg.addColorStop(1,`rgba(255,165,0,${a*0.85})`);
  }
  cx.fillStyle=sg;cx.beginPath();cx.arc(x,y,r,0,Math.PI*2);cx.fill();

  // Lens flare when fully sunny
  if(a>0.85&&!isDusk){
    cx.globalAlpha=0.08;cx.fillStyle='#fff';
    cx.beginPath();cx.ellipse(x+r*3,y-r*0.5,r*0.6,r*0.2,Math.PI/6,0,Math.PI*2);cx.fill();
    cx.beginPath();cx.ellipse(x+r*5,y-r*0.9,r*0.35,r*0.12,Math.PI/6,0,Math.PI*2);cx.fill();
    cx.globalAlpha=1;
  }
}

function dNuvens(){
  if(G.clima==='sol'&&G.solT>0.1&&G.solT<0.9)return;
  const cfgs={
    nublado:{top:'rgba(215,225,235,',mid:'rgba(185,198,210,',bot:'rgba(155,168,182,',a:0.82},
    chuva:  {top:'rgba(78,95,112,',  mid:'rgba(58,72,88,',   bot:'rgba(42,55,70,', a:0.92},
    granizo:{top:'rgba(98,108,125,', mid:'rgba(75,86,100,',  bot:'rgba(58,68,82,', a:0.88},
    tempestade:{top:'rgba(18,22,30,',mid:'rgba(12,16,24,',   bot:'rgba(8,10,18,',  a:0.97},
    sol:    {top:'rgba(230,238,248,',mid:'rgba(200,215,228,',bot:'rgba(170,188,205,',a:0.65},
  };
  const cfg=cfgs[G.clima]||cfgs.sol;
  for(const n of nuvens){
    const nx=n.x*W, ny=HH+(H-HH)*n.y;
    const r=(38+n.esc*30)*cl(W/900,0.55,1.7);
    cx.save();
    // Bottom shadow
    cx.fillStyle=cfg.bot+cfg.a+')';
    cx.beginPath();
    cx.ellipse(nx,ny+r*0.18,r*2.0,r*0.38,0,0,Math.PI*2);cx.fill();
    // Mid body
    cx.fillStyle=cfg.mid+cfg.a+')';
    cx.beginPath();
    cx.arc(nx,ny,r,Math.PI,0,false);
    cx.arc(nx+r*0.95,ny-r*0.3,r*0.72,Math.PI,0,false);
    cx.arc(nx-r*0.88,ny-r*0.2,r*0.65,Math.PI,0,false);
    cx.arc(nx+r*1.78,ny+r*0.05,r*0.48,Math.PI,0,false);
    cx.arc(nx-r*1.75,ny+r*0.05,r*0.45,Math.PI,0,false);
    cx.closePath();cx.fill();
    // Top bright puffs
    cx.fillStyle=cfg.top+cfg.a+')';
    cx.beginPath();cx.arc(nx-r*0.1,ny-r*0.28,r*0.62,0,Math.PI*2);cx.fill();
    cx.beginPath();cx.arc(nx+r*0.78,ny-r*0.42,r*0.44,0,Math.PI*2);cx.fill();
    cx.beginPath();cx.arc(nx-r*0.72,ny-r*0.32,r*0.38,0,Math.PI*2);cx.fill();
    // Highlight on sunny side
    if(G.clima==='nublado'){
      cx.fillStyle='rgba(255,255,255,0.12)';
      cx.beginPath();cx.arc(nx-r*0.25,ny-r*0.5,r*0.3,0,Math.PI*2);cx.fill();
    }
    cx.restore();
  }
}

function dMontanhas(){
  const ySolo=H-(H-HH)*0.2;
  const t=G.clima==='tempestade', rain=G.clima==='chuva'||t, snow=G.clima==='granizo';

  // Distant mountains — blue-grey haze
  const farCol=t?'rgba(28,35,52,0.72)':rain?'rgba(50,70,92,0.65)':'rgba(82,118,145,0.55)';
  cx.fillStyle=farCol;
  cx.beginPath(); cx.moveTo(0,ySolo);
  [[0,.55],[.08,.40],[.18,.22],[.30,.40],[.44,.16],[.55,.34],[.65,.18],[.76,.36],[.86,.20],[.95,.38],[1,.50],[1,1]]
    .forEach(([px,py])=>cx.lineTo(W*px,HH+(H-HH)*py));
  cx.closePath(); cx.fill();

  // Snow caps
  const peaks=[[.18,.22],[.44,.16],[.65,.18],[.86,.20]];
  const snowA=snow?0.90:rain?0.50:0.82;
  for(const[px,py] of peaks){
    const mx=W*px, my=HH+(H-HH)*py;
    cx.fillStyle=`rgba(240,248,255,${snowA})`;
    cx.beginPath(); cx.moveTo(mx,my-10); cx.lineTo(mx-30,my+16); cx.lineTo(mx+30,my+16); cx.closePath(); cx.fill();
    cx.fillStyle=`rgba(175,205,228,${snowA*0.55})`;
    cx.beginPath(); cx.moveTo(mx,my-10); cx.lineTo(mx+30,my+16); cx.lineTo(mx+10,my+16); cx.closePath(); cx.fill();
  }

  // Left green hill
  const hg1=cx.createLinearGradient(0,HH+(H-HH)*0.30,0,ySolo);
  if(t){hg1.addColorStop(0,'#1a2a1e'); hg1.addColorStop(1,'#0e1a12');}
  else if(rain){hg1.addColorStop(0,'#1e3c26'); hg1.addColorStop(1,'#162e1c');}
  else{hg1.addColorStop(0,'#3a7a3c'); hg1.addColorStop(1,'#2a5e2c');}
  cx.fillStyle=hg1;
  cx.beginPath(); cx.moveTo(0,ySolo);
  [[0,.76],[.06,.62],[.15,.46],[.24,.36],[.32,.50],[.40,.60],[.48,.68],[.55,.74],[.65,.80],[1,.84],[1,1]]
    .forEach(([px,py])=>cx.lineTo(W*px,HH+(H-HH)*py));
  cx.closePath(); cx.fill();

  // Right green hill
  const hg2=cx.createLinearGradient(0,HH+(H-HH)*0.34,0,ySolo);
  if(t){hg2.addColorStop(0,'#1e301e'); hg2.addColorStop(1,'#121e12');}
  else if(rain){hg2.addColorStop(0,'#22402a'); hg2.addColorStop(1,'#1a301e');}
  else{hg2.addColorStop(0,'#448848'); hg2.addColorStop(1,'#2e6432');}
  cx.fillStyle=hg2;
  cx.beginPath(); cx.moveTo(W,ySolo);
  [[1,.76],[.94,.62],[.85,.46],[.76,.36],[.68,.50],[.60,.60],[.52,.68],[.45,.74],[.35,.80],[0,.84],[0,1]]
    .forEach(([px,py])=>cx.lineTo(W*px,HH+(H-HH)*py));
  cx.closePath(); cx.fill();

  // Centre hill behind house
  const hg3=cx.createLinearGradient(0,HH+(H-HH)*0.40,0,ySolo);
  if(t){hg3.addColorStop(0,'#22321e'); hg3.addColorStop(1,'#16201a');}
  else if(rain){hg3.addColorStop(0,'#28462e'); hg3.addColorStop(1,'#1e3422');}
  else{hg3.addColorStop(0,'#4e9252'); hg3.addColorStop(1,'#386c3a');}
  cx.fillStyle=hg3;
  cx.beginPath(); cx.moveTo(W*0.20,ySolo);
  [[.20,.82],[.30,.68],[.38,.56],[.46,.50],[.50,.54],[.54,.50],[.62,.56],[.70,.68],[.80,.82],[.80,1],[.20,1]]
    .forEach(([px,py])=>cx.lineTo(W*px,HH+(H-HH)*py));
  cx.closePath(); cx.fill();

  // Pine silhouettes on hill edges
  const pineC=t?'rgba(10,20,12,0.88)':rain?'rgba(12,34,16,0.82)':'rgba(20,56,26,0.78)';
  cx.fillStyle=pineC;
  const pineRow=[
    [.04,.74],[.09,.67],[.13,.61],[.17,.56],[.21,.52],
    [.78,.52],[.82,.57],[.87,.62],[.91,.68],[.95,.74],
  ];
  for(const[px,py] of pineRow){
    const bx=W*px, by=HH+(H-HH)*py, ph=cl(H*0.075,24,55);
    for(let l=0;l<3;l++){
      const lw=ph*0.40*(1-l*0.26), ly=by-ph*0.28-ph*0.24*l;
      cx.beginPath(); cx.moveTo(bx,ly-ph*0.24); cx.lineTo(bx+lw,ly+ph*0.10); cx.lineTo(bx-lw,ly+ph*0.10); cx.closePath(); cx.fill();
    }
  }

  // Haze at hill base
  const hazeG=cx.createLinearGradient(0,ySolo-50,0,ySolo);
  hazeG.addColorStop(0,'rgba(255,255,255,0)');
  hazeG.addColorStop(1,t?'rgba(18,28,42,0.22)':rain?'rgba(55,88,118,0.16)':snow?'rgba(198,218,238,0.24)':'rgba(155,202,228,0.14)');
  cx.fillStyle=hazeG; cx.fillRect(0,ySolo-50,W,50);
}

function dSolo(){
  const ySolo=H-(H-HH)*0.2;
  const chuv=G.clima==='chuva'||G.clima==='tempestade';
  const t=G.clima==='tempestade', snow=G.clima==='granizo';

  // Bright cartoon grass
  const sg=cx.createLinearGradient(0,ySolo,0,H);
  if(snow){sg.addColorStop(0,'#ddeef5'); sg.addColorStop(0.3,'#c8e0ec'); sg.addColorStop(1,'#b0ccd8');}
  else if(t){sg.addColorStop(0,'#1c2e18'); sg.addColorStop(0.4,'#142210'); sg.addColorStop(1,'#0c180a');}
  else if(chuv){sg.addColorStop(0,'#2a4820'); sg.addColorStop(0.4,'#1e3416'); sg.addColorStop(1,'#14240e');}
  else{sg.addColorStop(0,'#50b22a'); sg.addColorStop(0.15,'#3e9020'); sg.addColorStop(0.5,'#2c6e16'); sg.addColorStop(1,'#1e5010');}
  cx.fillStyle=sg; cx.fillRect(0,ySolo,W,H-ySolo);

  // Grass rim highlight
  if(!snow&&!t){
    const rim=cx.createLinearGradient(0,ySolo,0,ySolo+20);
    rim.addColorStop(0,chuv?'rgba(48,100,36,0.55)':'rgba(110,210,58,0.52)');
    rim.addColorStop(1,'rgba(0,0,0,0)');
    cx.fillStyle=rim; cx.fillRect(0,ySolo,W,20);
  }

  // Stone path
  if(!snow){
    const cx0=W*0.5, pw1=28, pw2=74;
    const pathG=cx.createLinearGradient(0,ySolo,0,H);
    pathG.addColorStop(0,chuv?'#8a7050':'#c8aa6a');
    pathG.addColorStop(1,chuv?'#6a5438':'#a48442');
    cx.fillStyle=pathG;
    cx.beginPath();
    cx.moveTo(cx0-pw1,ySolo); cx.lineTo(cx0+pw1,ySolo);
    cx.lineTo(cx0+pw2,H); cx.lineTo(cx0-pw2,H);
    cx.closePath(); cx.fill();
    // Stone joints
    cx.strokeStyle=chuv?'rgba(78,58,28,0.55)':'rgba(148,106,42,0.45)'; cx.lineWidth=1.5;
    for(let i=1;i<=6;i++){
      const frac=i/6, py=ySolo+frac*(H-ySolo), hw=pw1+(pw2-pw1)*frac;
      cx.beginPath(); cx.moveTo(cx0-hw,py); cx.lineTo(cx0+hw,py); cx.stroke();
      if(i<6){ cx.beginPath(); cx.moveTo(cx0,py-4); cx.lineTo(cx0,py+(H-ySolo)/6-6); cx.stroke(); }
    }
    cx.strokeStyle='rgba(255,225,140,0.22)'; cx.lineWidth=2;
    cx.beginPath(); cx.moveTo(cx0-pw1,ySolo); cx.lineTo(cx0-pw2,H); cx.stroke();
  }

  // Puddles on rain
  if(chuv){
    const puddles=[[0.11,12,32,6],[0.26,17,40,7],[0.62,13,34,6],[0.76,20,42,7]];
    for(const[px,oy,rw,rh] of puddles){
      const pg=cx.createRadialGradient(W*px,ySolo+oy,0,W*px,ySolo+oy,rw);
      pg.addColorStop(0,'rgba(78,125,182,0.50)'); pg.addColorStop(1,'rgba(52,92,148,0.20)');
      cx.fillStyle=pg; cx.beginPath(); cx.ellipse(W*px,ySolo+oy,rw,rh,0,0,Math.PI*2); cx.fill();
    }
    const rt=(performance.now()*0.0022)%1;
    cx.strokeStyle='rgba(130,178,228,0.30)'; cx.lineWidth=1;
    for(const[px,oy,rw] of puddles.slice(0,3)){
      cx.beginPath(); cx.ellipse(W*px,ySolo+oy,4+rt*rw,1+rt*4,0,0,Math.PI*2);
      cx.globalAlpha=1-rt; cx.stroke(); cx.globalAlpha=1;
    }
  }

  // Snow blanket
  if(snow){
    const sw=cx.createLinearGradient(0,ySolo,0,ySolo+22);
    sw.addColorStop(0,'rgba(245,252,255,0.92)'); sw.addColorStop(1,'rgba(220,238,248,0)');
    cx.fillStyle=sw;
    cx.beginPath(); cx.moveTo(0,ySolo);
    for(let x=0;x<=W;x+=20) cx.lineTo(x,ySolo+2+Math.sin(x*0.07+1)*3);
    cx.lineTo(W,H); cx.lineTo(0,H); cx.closePath(); cx.fill();
  }

  // Grass blades at edge
  if(!snow){
    const gc=t?'#1e3416':chuv?'#243c18':'#38861e';
    const gc2=t?'#263c1c':chuv?'#2c4820':'#4ea228';
    cx.lineWidth=1.5;
    for(let x=4;x<W;x+=14){
      if(Math.abs(x-W*0.5)<80) continue;
      cx.strokeStyle=x%28===0?gc2:gc;
      const w=(chuv||t)?Math.sin(performance.now()*0.003+x*0.12)*3:0;
      cx.beginPath(); cx.moveTo(x,ySolo); cx.quadraticCurveTo(x+2+w,ySolo-9,x+4+w*1.4,ySolo-2); cx.stroke();
    }
  }
}

function dArvores(){
  const ySolo=H-(H-HH)*0.2;
  const t=G.clima==='tempestade', chuv=G.clima==='chuva', snow=G.clima==='granizo';
  const windStr=t?1.5:chuv?0.5:0;
  const sway=windStr*Math.sin(performance.now()*0.002)*5;

  const trees=[
    {x:W*.07,  h:H*.22, r:H*.078, type:'oak',  tr:0.15},
    {x:W*.145, h:H*.16, r:H*.054, type:'pine', tr:0.12},
    {x:W*.205, h:H*.13, r:H*.042, type:'pine', tr:0.10},
    {x:W*.79,  h:H*.12, r:H*.040, type:'pine', tr:0.10},
    {x:W*.86,  h:H*.18, r:H*.060, type:'oak',  tr:0.14},
    {x:W*.935, h:H*.14, r:H*.048, type:'pine', tr:0.11},
  ];

  for(const tr of trees){
    const sw=sway*(tr.h/H*3), tx=tr.x;
    const trW=tr.r*tr.tr, trH=tr.h*0.38;

    // Trunk
    const tg=cx.createLinearGradient(tx-trW,0,tx+trW,0);
    tg.addColorStop(0,'#5c3418'); tg.addColorStop(0.35,'#7c4a22'); tg.addColorStop(1,'#4a2810');
    cx.fillStyle=tg; cx.fillRect(tx-trW,ySolo-trH,trW*2,trH);
    // Root flare
    cx.fillStyle='#4a2810';
    cx.beginPath();
    cx.moveTo(tx-trW*2.2,ySolo); cx.lineTo(tx-trW,ySolo-trH*0.1);
    cx.lineTo(tx+trW,ySolo-trH*0.1); cx.lineTo(tx+trW*2.2,ySolo);
    cx.closePath(); cx.fill();

    if(tr.type==='pine'){
      const layers=3;
      for(let l=0;l<layers;l++){
        const ly=ySolo-trH*0.85-tr.h*(0.14+l*0.24)+sw*l*0.38;
        const lw=tr.r*(0.92-l*0.26);
        // Dark back
        cx.fillStyle=snow?'rgba(185,215,235,0.85)':t?'#0e2212':chuv?'#122a18':'#1a4c22';
        cx.beginPath(); cx.moveTo(tx+sw*l*0.28,ly-lw*0.88); cx.lineTo(tx+lw,ly+lw*0.44); cx.lineTo(tx-lw,ly+lw*0.44); cx.closePath(); cx.fill();
        // Lighter front face
        cx.fillStyle=snow?'rgba(218,240,252,0.60)':t?'#142e18':chuv?'#183a1c':'#286832';
        cx.beginPath(); cx.moveTo(tx+sw*l*0.28,ly-lw*0.88); cx.lineTo(tx,ly+lw*0.44); cx.lineTo(tx-lw,ly+lw*0.44); cx.closePath(); cx.fill();
        if(snow){
          cx.fillStyle='rgba(238,250,255,0.78)';
          cx.beginPath(); cx.ellipse(tx,ly+lw*0.28,lw*0.70,lw*0.16,0,0,Math.PI*2); cx.fill();
        }
      }
    } else {
      // Oak — cartoon round canopy
      const cy2=ySolo-trH-tr.r*0.28+sw*0.38;
      // Ground shadow
      cx.fillStyle='rgba(0,0,0,0.11)';
      cx.beginPath(); cx.ellipse(tx+sw*0.2,ySolo+2,tr.r*0.88,tr.r*0.16,0,0,Math.PI*2); cx.fill();
      // Back clusters
      const bkC=snow?'rgba(192,218,238,0.88)':t?'#0c2212':chuv?'#143218':'#1e6a28';
      cx.fillStyle=bkC;
      cx.beginPath(); cx.arc(tx-tr.r*0.44+sw*0.28,cy2+tr.r*0.10,tr.r*0.72,0,Math.PI*2); cx.fill();
      cx.beginPath(); cx.arc(tx+tr.r*0.42+sw*0.48,cy2+tr.r*0.06,tr.r*0.68,0,Math.PI*2); cx.fill();
      cx.beginPath(); cx.arc(tx+sw*0.10,cy2-tr.r*0.50,tr.r*0.58,0,Math.PI*2); cx.fill();
      // Main canopy radial gradient
      const cpG=cx.createRadialGradient(tx-tr.r*0.22+sw*0.18,cy2-tr.r*0.22,0,tx+sw*0.18,cy2,tr.r);
      if(snow){cpG.addColorStop(0,'rgba(230,248,255,0.95)'); cpG.addColorStop(0.65,'rgba(200,228,248,0.88)'); cpG.addColorStop(1,'rgba(165,205,228,0.72)');}
      else if(t){cpG.addColorStop(0,'#162e1a'); cpG.addColorStop(0.6,'#0e2212'); cpG.addColorStop(1,'#081608');}
      else if(chuv){cpG.addColorStop(0,'#1e4c24'); cpG.addColorStop(0.6,'#163a1a'); cpG.addColorStop(1,'#0e2812');}
      else{cpG.addColorStop(0,'#52c040'); cpG.addColorStop(0.52,'#34a020'); cpG.addColorStop(1,'#1e7010');}
      cx.fillStyle=cpG; cx.beginPath(); cx.arc(tx+sw*0.18,cy2,tr.r,0,Math.PI*2); cx.fill();
      // Sunlit highlight
      if(!t&&!chuv){
        cx.fillStyle=snow?'rgba(255,255,255,0.32)':'rgba(130,230,68,0.24)';
        cx.beginPath(); cx.ellipse(tx-tr.r*0.28+sw*0.10,cy2-tr.r*0.32,tr.r*0.46,tr.r*0.35,Math.PI*0.22,0,Math.PI*2); cx.fill();
      }
    }
  }
}

function dCasa(){
  const{cw,ch,ySolo,cy,cleft}=getCasaDim();
  cx.save();

  // Wall — warm sandy beige with brick grid
  cx.shadowColor='rgba(0,0,0,0.32)'; cx.shadowBlur=18; cx.shadowOffsetX=6; cx.shadowOffsetY=8;
  const wallG=cx.createLinearGradient(cleft,cy+ch*0.35,cleft+cw,cy+ch);
  wallG.addColorStop(0,'#ddb278'); wallG.addColorStop(0.5,'#e8c082'); wallG.addColorStop(1,'#c89858');
  cx.fillStyle=wallG; cx.fillRect(cleft,cy+ch*0.35,cw,ch*0.65);
  cx.shadowColor='transparent';

  // Brick grid
  const bW=cw*0.112, bH=ch*0.070;
  cx.strokeStyle='rgba(160,105,40,0.25)'; cx.lineWidth=1.1;
  for(let row=0;row<10;row++){
    const yt=cy+ch*0.35+row*bH, off=row%2?bW*0.5:0;
    for(let col=-1;col<cw/bW+1;col++) cx.strokeRect(cleft+col*bW+off,yt,bW,bH);
  }
  // Side shadow
  const sideS=cx.createLinearGradient(cleft+cw*0.55,0,cleft+cw,0);
  sideS.addColorStop(0,'rgba(0,0,0,0)'); sideS.addColorStop(1,'rgba(0,0,0,0.15)');
  cx.fillStyle=sideS; cx.fillRect(cleft+cw*0.55,cy+ch*0.35,cw*0.45,ch*0.65);

  // Roof — bright red like reference
  cx.shadowColor='rgba(0,0,0,0.28)'; cx.shadowBlur=14; cx.shadowOffsetX=4; cx.shadowOffsetY=6;
  const roofG=cx.createLinearGradient(cleft,cy,cleft+cw,cy+ch*0.38);
  roofG.addColorStop(0,'#c41e1e'); roofG.addColorStop(0.4,'#d82828'); roofG.addColorStop(1,'#9c1616');
  cx.fillStyle=roofG;
  cx.beginPath();
  cx.moveTo(cleft-cw*0.08,cy+ch*0.38);
  cx.lineTo(cleft+cw*0.5, cy);
  cx.lineTo(cleft+cw*1.08,cy+ch*0.38);
  cx.closePath(); cx.fill();
  cx.shadowColor='transparent';
  // Tile lines
  cx.strokeStyle='rgba(80,8,8,0.26)'; cx.lineWidth=1;
  for(let i=1;i<9;i++){
    const frac=i/9, yt=cy+frac*(ch*0.38), halfW=(cw*1.16)*frac*0.5;
    cx.beginPath(); cx.moveTo(cleft+cw*0.5-halfW,yt); cx.lineTo(cleft+cw*0.5+halfW,yt); cx.stroke();
  }
  // Roof right shadow
  const rs=cx.createLinearGradient(cleft+cw*0.5,0,cleft+cw*1.08,0);
  rs.addColorStop(0,'rgba(0,0,0,0)'); rs.addColorStop(1,'rgba(0,0,0,0.22)');
  cx.fillStyle=rs;
  cx.beginPath(); cx.moveTo(cleft+cw*0.5,cy); cx.lineTo(cleft+cw*1.08,cy+ch*0.38); cx.lineTo(cleft+cw*0.5,cy+ch*0.38); cx.closePath(); cx.fill();
  // Eave underside
  cx.fillStyle='rgba(80,18,10,0.32)'; cx.fillRect(cleft-cw*0.08,cy+ch*0.36,cw*1.16,ch*0.04);

  // Chimney
  const chx=cleft+cw*0.72, chy=cy-ch*0.06, chw=cw*0.08, chh=ch*0.24;
  const chimG=cx.createLinearGradient(chx,0,chx+chw,0);
  chimG.addColorStop(0,'#7a5040'); chimG.addColorStop(0.5,'#8e6252'); chimG.addColorStop(1,'#6a4030');
  cx.fillStyle=chimG; cx.fillRect(chx,chy,chw,chh);
  cx.fillStyle='#9a7062'; cx.fillRect(chx-chw*0.14,chy-chh*0.08,chw*1.28,chh*0.10);
  if(G.clima!=='tempestade'){
    for(let i=0;i<4;i++){
      const ft=(performance.now()*0.0006+i*0.6)%1;
      const sx=chx+chw*0.5+Math.sin(ft*6+i)*5, sy=chy-ft*42;
      cx.fillStyle=`rgba(210,208,218,${(1-ft)*0.30})`;
      cx.beginPath(); cx.arc(sx,sy,4+ft*13,0,Math.PI*2); cx.fill();
    }
  }

  // Door — arched, dark brown
  const dx=cleft+cw*0.38, dy=cy+ch*0.60, dw=cw*0.24, dh=ch*0.40;
  cx.fillStyle='#231008';
  cx.beginPath(); cx.roundRect(dx,dy,dw,dh,[dw*0.5,dw*0.5,0,0]); cx.fill();
  cx.strokeStyle='rgba(85,45,14,0.55)'; cx.lineWidth=1.5;
  cx.strokeRect(dx+dw*0.10,dy+dh*0.14,dw*0.35,dh*0.42);
  cx.strokeRect(dx+dw*0.55,dy+dh*0.14,dw*0.35,dh*0.42);
  // Gold knob
  cx.fillStyle='#ffd700';
  cx.beginPath(); cx.arc(dx+dw*0.72,dy+dh*0.58,dw*0.065,0,Math.PI*2); cx.fill();
  cx.fillStyle='rgba(180,130,0,0.55)';
  cx.beginPath(); cx.arc(dx+dw*0.68,dy+dh*0.55,dw*0.025,0,Math.PI*2); cx.fill();

  // Windows — 4-pane blue glass
  const jans=[
    {x:cleft+cw*0.04,y:cy+ch*0.42,w:cw*0.22,h:ch*0.24},
    {x:cleft+cw*0.74,y:cy+ch*0.42,w:cw*0.22,h:ch*0.24},
  ];
  const indoor=G.clima==='chuva'||G.clima==='tempestade';
  for(const j of jans){
    cx.fillStyle='#7a4e1c'; cx.fillRect(j.x-4,j.y-4,j.w+8,j.h+8);
    const jg=cx.createLinearGradient(j.x,j.y,j.x+j.w,j.y+j.h);
    jg.addColorStop(0,indoor?'rgba(255,232,118,0.64)':'rgba(138,198,238,0.74)');
    jg.addColorStop(1,indoor?'rgba(255,192,58,0.42)':'rgba(92,165,218,0.54)');
    cx.fillStyle=jg; cx.fillRect(j.x,j.y,j.w,j.h);
    cx.strokeStyle='#7a4e1c'; cx.lineWidth=2;
    cx.beginPath();
    cx.moveTo(j.x+j.w*0.5,j.y); cx.lineTo(j.x+j.w*0.5,j.y+j.h);
    cx.moveTo(j.x,j.y+j.h*0.5); cx.lineTo(j.x+j.w,j.y+j.h*0.5);
    cx.stroke();
    cx.fillStyle='rgba(255,255,255,0.20)';
    cx.fillRect(j.x+2,j.y+2,j.w*0.42,j.h*0.38);
  }

  cx.restore();
}

function dPaineis(){
  const PW=getPW()*1.6,PH=getPH()*1.6;
  for(let i=0;i<G.paineis.length;i++){
    const p=G.paineis[i],{x,y}=getPBaseIdx(i);
    const angR=p.ang*Math.PI/180;
    cx.save();cx.translate(x,y);cx.rotate(angR);

    if(p.quebrado){
      cx.fillStyle='#280606';cx.strokeStyle='#771111';cx.lineWidth=2;
      cx.fillRect(-PW/2,-PH/2,PW,PH);cx.strokeRect(-PW/2,-PH/2,PW,PH);
      cx.strokeStyle='#cc2222';cx.beginPath();
      cx.moveTo(-PW/2+3,-PH/2+3);cx.lineTo(PW/2-3,PH/2-3);
      cx.moveTo(PW/2-3,-PH/2+3);cx.lineTo(-PW/2+3,PH/2-3);cx.stroke();
      cx.font=`${~~(PH*.45)}px serif`;cx.fillStyle='#ff4444';cx.textAlign='center';cx.fillText('💥',0,PH*.15);
    }else{
      cx.shadowColor='rgba(0,0,0,.48)';cx.shadowBlur=8;cx.shadowOffsetX=2;cx.shadowOffsetY=2;
      const sv=p.sujo;
      const pg=cx.createLinearGradient(-PW/2,-PH/2,PW/2,PH/2);
      pg.addColorStop(0,`rgba(${~~(16+sv*80)},${~~(50+sv*48)},${~~(145-sv*92)},1)`);
      pg.addColorStop(1,`rgba(${~~(8+sv*55)},${~~(26+sv*38)},${~~(90-sv*62)},1)`);
      cx.fillStyle=pg;cx.fillRect(-PW/2,-PH/2,PW,PH);
      cx.shadowColor='transparent';
      cx.strokeStyle=sv>.5?'rgba(58,72,36,.35)':'rgba(64,162,240,.3)';cx.lineWidth=.8;
      for(let c=1;c<4;c++){cx.beginPath();cx.moveTo(-PW/2+(PW/4)*c,-PH/2);cx.lineTo(-PW/2+(PW/4)*c,PH/2);cx.stroke();}
      for(let r=1;r<3;r++){cx.beginPath();cx.moveTo(-PW/2,-PH/2+(PH/3)*r);cx.lineTo(PW/2,-PH/2+(PH/3)*r);cx.stroke();}
      cx.strokeStyle='#aaaaaa';cx.lineWidth=2;cx.strokeRect(-PW/2,-PH/2,PW,PH);
      if(G.efic>.1){cx.fillStyle=`rgba(255,255,180,${G.efic*.15})`;cx.fillRect(-PW/2+2,-PH/2+2,PW-4,PH/2);}
      if(sv>.15){cx.fillStyle=`rgba(68,52,22,${sv*.44})`;cx.fillRect(-PW/2,-PH/2,PW,PH);}
      if(p.protegido){cx.strokeStyle='rgba(78,195,255,.6)';cx.lineWidth=3;cx.strokeRect(-PW/2-2,-PH/2-2,PW+4,PH+4);}
    }
    cx.restore();

    // Label do painel com tecla de controle
    cx.save();
    const fontSize=cl(W*.013,10,14);
    cx.font=`bold ${fontSize}px Orbitron`;
    const cor0='#4af0ff'; // painel 1 — azul (A/D)
    const cor1='#ff7c7c'; // painel 2 — vermelho (setas)
    cx.fillStyle=i===0?cor0:cor1;
    cx.textAlign='center';
    cx.shadowColor=i===0?'rgba(74,240,255,.5)':'rgba(255,124,124,.5)';
    cx.shadowBlur=6;
    const labelY=y-Math.abs(Math.cos(angR))*(PH/2+10)-Math.abs(Math.sin(angR))*(PW/2+4)-6;
    const label=i===0?'P1 [A/D]':'P2 [← →]';
    cx.fillText(label,x,labelY);
    cx.restore();

    // Suporte
    cx.save();cx.strokeStyle='#888';cx.lineWidth=3;
    cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,y+20);cx.stroke();cx.restore();
  }
}

function dGotas(){
  for(const g of gotas){
    cx.strokeStyle=`rgba(140,178,218,${g.a})`;cx.lineWidth=1;
    cx.beginPath();cx.moveTo(g.x,g.y);cx.lineTo(g.x+g.vx*.04,g.y-g.len);cx.stroke();
  }
}
function dGranizos(){
  cx.save();
  for(const g of granizos){
    cx.fillStyle='rgba(210,228,255,.9)';cx.shadowColor='rgba(150,200,255,.5)';cx.shadowBlur=5;
    cx.beginPath();cx.arc(g.x,g.y,g.r,0,Math.PI*2);cx.fill();
  }
  cx.restore();
}
function dFaiscas(){
  for(const f of faiscas){
    cx.save();cx.globalAlpha=f.vida;cx.font=`${f.tam}px serif`;cx.textAlign='center';cx.fillText(f.em,f.x,f.y);cx.restore();
  }
}
function dParts(){
  for(const p of parts){
    cx.save();cx.globalAlpha=p.vida;cx.fillStyle=p.cor;cx.beginPath();cx.arc(p.x,p.y,p.r,0,Math.PI*2);cx.fill();cx.restore();
  }
}

function dIndicador(){
  // Um indicador por painel
  for(let i=0;i<G.paineis.length;i++){
    const{x,y}=getPBaseIdx(i);
    const cy2=y+26,raio=58;
    const pAngCur=G.paineis[i]?.ang||0;
    // eficiência individual do painel
    const p=G.paineis[i];
    let efP=0;
    if(!p.quebrado){
      const difAng=Math.abs(pAngCur-G.pAlvo);
      const fAng=cl(1-difAng/85,0,1);
      const fClima=CLIMA_EF[G.clima]??1;
      const fHora=Math.max(0,Math.sin(G.solT*Math.PI));
      const fP=1-p.sujo*0.65;
      efP=cl(fAng*fClima*fP*fHora,0,1);
    }
    const cor=efP>.65?'#00ff88':efP>.35?'#ffd700':'#ff4444';
    cx.save();
    cx.strokeStyle='rgba(255,255,255,.08)';cx.lineWidth=2.5;
    cx.beginPath();cx.arc(x,cy2,raio,-Math.PI*.88,Math.PI*.12);cx.stroke();
    const a0=-Math.PI*.88,a1=-Math.PI*.5+pAngCur*Math.PI/180;
    cx.strokeStyle=cor;cx.lineWidth=2.5;cx.globalAlpha=.7;
    if(a1>a0){cx.beginPath();cx.arc(x,cy2,raio,a0,a1);cx.stroke();}
    const at=-Math.PI*.5+G.pAlvo*Math.PI/180;
    cx.strokeStyle='rgba(255,255,255,.5)';cx.lineWidth=1.2;cx.setLineDash([4,4]);cx.globalAlpha=.55;
    cx.beginPath();cx.moveTo(x,cy2);cx.lineTo(x+Math.cos(at)*raio,cy2+Math.sin(at)*raio);cx.stroke();cx.setLineDash([]);
    cx.globalAlpha=.9;
    cx.font=`bold ${cl(W*.015,10,15)}px Orbitron`;cx.fillStyle=cor;cx.textAlign='center';
    cx.shadowColor=cor;cx.shadowBlur=4;
    cx.fillText(~~(efP*100)+'%',x,cy2+raio+20);
    cx.shadowBlur=0;
    if(efP<.14&&G.clima!=='tempestade'&&!p.quebrado){
      cx.font=`${cl(W*.011,8,11)}px Orbitron`;cx.fillStyle='rgba(255,100,100,.8)';
      cx.fillText('↑ Ajuste!',x,cy2+raio+34);
    }
    cx.restore();
  }
}

function dNoite(){
  const h=G.solT;
  if(h<0.08||h>0.92){
    const fad=h<0.08?(0.08-h)/0.08:(h-0.92)/0.08;
    cx.fillStyle=`rgba(0,0,18,${fad*.5})`;cx.fillRect(0,HH,W,H-HH);
    cx.font=`${cl(W*.014,10,14)}px Orbitron`;cx.fillStyle='rgba(178,198,255,.7)';
    cx.textAlign='center';cx.fillText(h<0.08?'🌅 Sol nascendo...':'🌇 Sol se pondo...',W/2,HH+(H-HH)*.89);
  }
}

// ── HUD ──
function hudSync(){
  document.getElementById('hS').textContent='R$'+~~G.din;
  const bp=cl(G.bat/G.capBat*100,0,100);
  const hb=document.getElementById('hB');hb.textContent=bp.toFixed(0)+'%';
  hb.className='hv '+(bp>60?'v':bp>30?'g':'r');
  const ep=~~(G.efic*100);
  const he=document.getElementById('hE');he.textContent=ep+'%';
  he.className='hv '+(ep>60?'v':ep>30?'g':'r');
  document.getElementById('hC').textContent=CLIMA_NM[G.clima]||G.clima;
  document.getElementById('hN').textContent=G.nivel;
  document.getElementById('hD').textContent=G.desc+'%';
  const cfg=NIVEIS[cl(G.nivel-1,0,NIVEIS.length-1)];
  const xpp=cfg?cl(G.xp/cfg.xpMax*100,0,100):100;
  document.getElementById('xpF').style.width=xpp+'%';
  document.getElementById('hX').textContent=G.xp+'/'+(cfg?cfg.xpMax:'—');
  // Saldo na loja
  document.getElementById('lSaldoTxt').textContent='R$'+~~G.din;
}

// ── AÇÕES ──
function coletar(){
  if(G.bat<3){addLog('⚠️ Bateria muito baixa. Aguarde a geração.','');return;}
  const xpG=~~(G.bat*.9),dinG=~~(G.bat*.38);
  G.xp+=xpG;G.din+=dinG;
  addLog(`⚡ Coletou ${G.bat.toFixed(1)} kWh → +R$${dinG} +${xpG} XP`,'');
  G.bat=0;for(let k=0;k<8;k++)spFaisca();
  verificarNivel();hudSync();
}
function cPainel(){
  if(G.din<280){addLog('❌ Saldo insuficiente.','p');return;}
  if(G.paineis.length>=G.maxP){addLog('⚠️ Telhado lotado! Máx. 2 painéis.','');return;}
  G.din-=280;G.xp+=30;
  G.paineis.push({sujo:0,quebrado:false,protegido:G.protecao,ang:0});
  G.numP=G.paineis.length;
  document.getElementById('ctrlP2').style.display='block';
  addLog(`🔆 Painel 2 instalado! Use ← → para girá-lo. +30 XP`,'');verificarNivel();hudSync();renderLoja();
}
function cBateria(){
  if(G.din<380){addLog('❌ Saldo insuficiente.','p');return;}
  G.din-=380;G.capBat+=100;G.xp+=20;addLog(`🔋 Bateria: ${G.capBat} kWh. +20 XP`,'');verificarNivel();hudSync();renderLoja();
}
function cInversor(){
  if(G.din<580){addLog('❌ Saldo insuficiente.','p');return;}
  if(G.inversores){addLog('⚠️ Inversor já instalado!','');return;}
  G.din-=580;G.inversores=true;G.xp+=40;addLog('⚡ Inversor Turbo! +50% geração. +40 XP','');verificarNivel();hudSync();renderLoja();
}
function cLimpar(){
  if(G.din<55){addLog('❌ Saldo insuficiente.','p');return;}
  G.din-=55;G.xp+=10;G.paineis.forEach(p=>p.sujo=0);addLog('🧽 Painéis limpos! Eficiência restaurada. +10 XP','');verificarNivel();hudSync();renderLoja();
}
function cConsertar(){
  const idx=G.paineis.findIndex(p=>p.quebrado);
  if(idx<0){addLog('✅ Nenhum painel quebrado!','');return;}
  if(G.din<140){addLog('❌ Saldo insuficiente.','p');return;}
  G.din-=140;G.xp+=15;G.paineis[idx].quebrado=false;addLog(`🔧 Painel ${idx+1} consertado! +15 XP`,'');verificarNivel();hudSync();renderLoja();
}
function cProtecao(){
  if(G.din<480){addLog('❌ Saldo insuficiente.','p');return;}
  if(G.protecao){addLog('⚠️ Já protegido!','');return;}
  G.din-=480;G.protecao=true;G.xp+=35;G.paineis.forEach(p=>p.protegido=true);
  addLog('🛡️ Vidro temperado! Granizo não quebra mais. +35 XP','');verificarNivel();hudSync();renderLoja();
}
function vEnde(){
  if(G.bat<8){addLog('⚠️ Mínimo 8 kWh para vender.','');return;}
  const val=~~(G.bat*.85);G.din+=val;G.xp+=5;
  addLog(`💱 Vendeu ${G.bat.toFixed(1)} kWh → R$${val}. +5 XP`,'');G.bat=0;verificarNivel();hudSync();renderLoja();
}
function cContrato(){
  if(G.din<650){addLog('❌ Saldo insuficiente.','p');return;}
  if(G.contrato){addLog('⚠️ Contrato já ativo!','');return;}
  G.din-=650;G.contrato=true;G.renda=8;G.xp+=50;addLog('📋 Contrato Verde! +R$8/s de renda passiva. +50 XP','');verificarNivel();hudSync();renderLoja();
}

// ── NÍVEIS ──
function verificarNivel(){
  if(G.nivel>=NIVEIS.length)return;
  const cfg=NIVEIS[G.nivel-1];
  if(G.xp>=cfg.xpMax)subirNivel();
}
function subirNivel(){
  G.nivel++;if(G.nivel>NIVEIS.length)return;
  const cfg=NIVEIS[G.nivel-1];G.desc=cfg.desc;G.pausado=true;
  document.getElementById('nNum').textContent=G.nivel;
  document.getElementById('nNom').textContent=cfg.nome;
  document.getElementById('nDval').textContent=cfg.desc+'% OFF';
  document.getElementById('nFato').textContent=FATOS[G.nivel-1]||FATOS[0];
  document.getElementById('ovNiv').classList.add('on');
  const bon=G.nivel*130;G.din+=bon;
  addLog(`🏅 NÍVEL ${G.nivel}! ${cfg.nome}! Bônus: +R$${bon}`,'n');
  if(G.nivel>=6)setTimeout(mostrarFinal,900);
}
function fecharNivel(){document.getElementById('ovNiv').classList.remove('on');G.pausado=false;}

function mostrarFinal(){
  G.completo=true;
  document.getElementById('fPct').textContent=G.desc+'% OFF';
  document.getElementById('fCup').textContent='SOLAR'+G.desc;
  document.getElementById('fSaldo').textContent='R$'+~~G.din;
  document.getElementById('fEn').textContent=G.enTotal.toFixed(0)+' kWh';
  document.getElementById('fCo2').textContent=G.co2.toFixed(0)+' kg';
  document.getElementById('fPai').textContent=G.numP;

  // Salvar no ranking
  const entry={nome:G.nomePl,xp:G.xp,desc:G.desc,data:new Date().toLocaleDateString('pt-BR')};
  const ranking=salvarRanking(entry);
  renderRanking(ranking,entry);

  document.getElementById('telaFinal').classList.add('on');
}

function renderRanking(ranking,minha){
  const medals=['🥇','🥈','🥉','4️⃣','5️⃣','6️⃣','7️⃣','8️⃣','9️⃣','🔟'];
  const tbody=document.getElementById('rankingBody');tbody.innerHTML='';
  for(let i=0;i<ranking.length;i++){
    const r=ranking[i];
    const isMe=r.nome===minha.nome&&r.xp===minha.xp&&r.desc===minha.desc;
    const tr=document.createElement('tr');
    if(isMe)tr.className='atual';
    tr.innerHTML=`<td><span class="fRankMedal">${medals[i]||'—'}</span></td>
      <td>${r.nome}${isMe?' 👈':''}</td>
      <td>${r.xp} XP</td>
      <td style="color:#ffd700">${r.desc}% OFF</td>`;
    tbody.appendChild(tr);
  }
}

// ── LOJA ──
function renderLojaSection(items,containerId){
  const grid=document.getElementById(containerId);grid.innerHTML='';
  for(const it of items){
    const sem=!it.gratis&&G.din<it.cu;
    const d=document.createElement('div');
    d.className='lItem'+(sem?' sem':'')+(it.destaque?' destaque':'');
    d.innerHTML=`<div class="li">${it.ico}</div>
      <div class="lInfo">
        <div class="ln">${it.nom}</div>
        <div class="lc">${it.gratis?'<span style="color:#00e676">VENDER</span>':'R$'+it.cu}</div>
        <div class="ld">${it.ds}</div>
      </div>`;
    d.onclick=()=>{if(!sem){it.fn();renderLoja();}};
    grid.appendChild(d);
  }
}
function renderLoja(){
  renderLojaSection(LOJA_INFRA,'lGridInfra');
  renderLojaSection(LOJA_MANUT,'lGridManut');
  renderLojaSection(LOJA_NEG,'lGridNeg');
}
function abrirLoja(){G.pausado=true;renderLoja();document.getElementById('loja').classList.add('open');}
function fecharLoja(){G.pausado=false;document.getElementById('loja').classList.remove('open');}

// ── VELOCIDADE ──
function setVel(v){
  G.vel=v;
  [1,2,3].forEach(n=>document.getElementById('v'+n).classList.toggle('on',n===v));
}

// ── ALERTA ──
let alertTO=null;
function mostrarAlerta(txt,s){
  const el=document.getElementById('alerta');el.textContent='⚠️ '+txt;el.style.display='block';
  if(alertTO)clearTimeout(alertTO);alertTO=setTimeout(()=>el.style.display='none',s*1000);
}

// ── LOG ──
function addLog(msg,tipo){
  const b=document.getElementById('logBox');
  const d=document.createElement('div');d.className='logL '+(tipo||'');
  const hh=new Date().getHours().toString().padStart(2,'0'),mm=new Date().getMinutes().toString().padStart(2,'0');
  d.textContent=`[${hh}:${mm}] ${msg}`;b.insertBefore(d,b.firstChild);
  while(b.children.length>4)b.removeChild(b.lastChild);
}

// ── UTIL ──
function cl(v,mn,mx){return Math.max(mn,Math.min(mx,v));}
