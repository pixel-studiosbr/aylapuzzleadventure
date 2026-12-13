// Pixel SDK — módulo ES para sites e jogos Web. Não contém chaves administrativas.
const CONFIG={
  "apiKey": "AIzaSyD-5atgmkdA0Z1-Ii4dQXo4XQxi8LJnXVI",
  "authDomain": "pixel-id-bd00c.firebaseapp.com",
  "projectId": "pixel-id-bd00c",
  "storageBucket": "pixel-id-bd00c.firebasestorage.app",
  "messagingSenderId": "327861589774",
  "appId": "1:327861589774:web:1d043266accfffe6f2295f",
  "measurementId": "G-GHG0QGEFT8"
};
const games = {
 'ayla-puzzle':["Ayla’s Puzzle Adventure", 4, "Combine quatro blocos|Match four blocks|Combina cuatro bloques|ブロックを4個そろえる|블록 4개 맞추기", "Faça uma reação em cadeia|Start a chain reaction|Logra una reacción en cadena|連鎖を起こす|연쇄 만들기", "Complete dez rodadas|Complete ten rounds|Completa diez rondas|10ラウンドクリア|10라운드 완료", "Mestra das combinações|Match master|Maestra de las combinaciones|連鎖マスター|조합의 달인"],
 'hyper-drive':["Road Striker: Hyper Drive", 5, "Termine uma corrida|Finish a race|Termina una carrera|レースを完走|레이스 완주", "Complete três circuitos|Complete three circuits|Completa tres circuitos|3コース完走|코스 3개 완주", "Vença uma corrida|Win a race|Gana una carrera|レースで優勝|레이스 우승", "Piloto das estrelas|Star pilot|Piloto de las estrellas|星のパイロット|별의 조종사"],
 lili:["Lili’s Adventure", 1, "Pegue um morango|Pick up a strawberry|Recoge una fresa|イチゴを取る|딸기 수집", "Conclua a primeira fase|Finish the first level|Completa el primer nivel|最初のステージをクリア|첫 스테이지 완료", "Conclua as três fases|Complete all three levels|Completa los tres niveles|3ステージクリア|세 스테이지 완료", "Rainha dos morangos|Strawberry queen|Reina de las fresas|イチゴの女王|딸기 여왕"],
 'star-swarm':["Star Swarm", 3, "Supere a primeira onda|Survive the first wave|Supera la primera oleada|最初の波を突破|첫 웨이브 돌파", "Supere cinco ondas|Survive five waves|Supera cinco oleadas|5波突破|5웨이브 돌파", "Supere dez ondas|Survive ten waves|Supera diez oleadas|10波突破|10웨이브 돌파", "Defensor da galáxia|Galaxy defender|Defensor de la galaxia|銀河の守護者|은하 수호자"],
 liora:["Aria’s Melody: Liora Chronicles", 0, "Descubra uma nascente|Find a spring|Descubre un manantial|泉を発見|샘 발견", "Atravesse a cachoeira|Cross the waterfall|Cruza la cascada|滝を渡る|폭포 건너기", "Conclua a aventura|Complete the adventure|Completa la aventura|冒険をクリア|모험 완료", "Guardião das águas|Guardian of the waters|Guardián de las aguas|水の守護者|물의 수호자"],
 'yarn-quest':["Archie & Millie: Yarn Quest", 2, "Encontre um novelo|Find a ball of yarn|Encuentra un ovillo|毛糸玉を発見|실뭉치 발견", "Encontre o osso dourado|Find the golden bone|Encuentra el hueso dorado|金の骨を発見|황금 뼈 발견", "Conclua a aventura|Complete the adventure|Completa la aventura|冒険をクリア|모험 완료", "Dupla imbatível|Unbeatable duo|Dúo invencible|無敵のコンビ|무적의 듀오"],
 'all-stars':["Pixel All Stars Party", 6, "Termine uma partida|Finish a match|Termina una partida|試合を終える|한 판 완료", "Vença três minijogos|Win three minigames|Gana tres minijuegos|ミニゲームで3勝|미니게임 3승", "Vença uma partida|Win a match|Gana una partida|試合に勝つ|경기 승리", "Mestre da festa|Party master|Maestro de la fiesta|パーティーマスター|파티 마스터"],
 ayla:["Ayla’s Adventure", 4, "Conclua uma fase|Finish a level|Completa un nivel|ステージクリア|스테이지 완료", "Supere o primeiro mundo|Clear the first world|Supera el primer mundo|最初のワールドをクリア|첫 월드 완료", "Complete a campanha|Finish the campaign|Completa la campaña|全編クリア|캠페인 완료", "Grande aventureiro|Great adventurer|Gran aventurero|大冒険家|위대한 모험가"],
 'road-striker':["Road Striker", 5, "Termine uma prova|Finish an event|Termina una prueba|イベントを完走|이벤트 완주", "Vença uma prova|Win an event|Gana una prueba|イベントで優勝|이벤트 우승", "Vença o campeonato|Win the championship|Gana el campeonato|選手権で優勝|챔피언십 우승", "Rei das estradas|King of the road|Rey de las carreteras|街道の王者|도로의 왕"],
 'no-mercy':["No Mercy Tonight", -1, "Faça um combo|Perform a combo|Haz un combo|コンボを決める|콤보 성공", "Supere o primeiro chefe|Beat the first boss|Vence al primer jefe|最初のボスを倒す|첫 보스 처치", "Conclua a campanha|Finish the campaign|Completa la campaña|全編クリア|캠페인 완료", "Lenda das ruas|Street legend|Leyenda de las calles|街の伝説|거리의 전설"],
};
Object.values(games).forEach(Object.freeze);
export const catalog=Object.freeze(games);
export const avatars=Object.freeze(['Ayla','Lili','Liora','Archie & Millie','Ginga','Canto','Bruma','Redemoinho','Argila','Asa','Avesso','Estio','Marulho']);
export const ranks=Object.freeze(['bronze','silver','gold','pixel']);
const ids=Object.keys(games);
const fail=code=>{throw Object.assign(new Error(code),{code})};

// Pixel Medals 2.0: raridade editorial, não estatística de jogadores.
export const sdkVersion='2.2.1-ayla-release';
export const rarities=Object.freeze({common:'Comum',uncommon:'Incomum',rare:'Rara',very_rare:'Muito rara',ultra_rare:'Ultrarrara',legendary:'Lendária'});
const liliMedals=Object.freeze([
  {
    "id": "lili_01",
    "rank": "bronze",
    "name": "Primeiro morango",
    "description": "Colete um morango",
    "rarity": "common"
  },
  {
    "id": "lili_02",
    "rank": "bronze",
    "name": "Primeiros passos",
    "description": "Colete 10 morangos no total",
    "rarity": "common"
  },
  {
    "id": "lili_03",
    "rank": "bronze",
    "name": "Saltitante",
    "description": "Realize 50 saltos válidos",
    "rarity": "common"
  },
  {
    "id": "lili_04",
    "rank": "bronze",
    "name": "Exploradora",
    "description": "Conclua a fase 1",
    "rarity": "common"
  },
  {
    "id": "lili_05",
    "rank": "bronze",
    "name": "Mais morangos",
    "description": "Colete 25 morangos no total",
    "rarity": "common"
  },
  {
    "id": "lili_06",
    "rank": "bronze",
    "name": "Persistente",
    "description": "Conclua 3 fases no total",
    "rarity": "common"
  },
  {
    "id": "lili_07",
    "rank": "bronze",
    "name": "Aventureira",
    "description": "Conclua a fase 2",
    "rarity": "uncommon"
  },
  {
    "id": "lili_08",
    "rank": "bronze",
    "name": "Cestinha cheia",
    "description": "Colete 50 morangos no total",
    "rarity": "uncommon"
  },
  {
    "id": "lili_09",
    "rank": "bronze",
    "name": "Pulo perfeito",
    "description": "Conclua uma fase sem morrer",
    "rarity": "uncommon"
  },
  {
    "id": "lili_10",
    "rank": "bronze",
    "name": "De novo!",
    "description": "Conclua 5 fases no total",
    "rarity": "uncommon"
  },
  {
    "id": "lili_11",
    "rank": "bronze",
    "name": "Colecionadora",
    "description": "Colete 100 morangos no total",
    "rarity": "uncommon"
  },
  {
    "id": "lili_12",
    "rank": "bronze",
    "name": "Passos de princesa",
    "description": "Realize 250 saltos válidos",
    "rarity": "uncommon"
  },
  {
    "id": "lili_13",
    "rank": "silver",
    "name": "Três desafios",
    "description": "Conclua as três fases",
    "rarity": "uncommon"
  },
  {
    "id": "lili_14",
    "rank": "silver",
    "name": "Sem tropeços",
    "description": "Conclua duas fases seguidas sem morrer",
    "rarity": "rare"
  },
  {
    "id": "lili_15",
    "rank": "silver",
    "name": "Doce aventura",
    "description": "Colete 200 morangos no total",
    "rarity": "rare"
  },
  {
    "id": "lili_16",
    "rank": "silver",
    "name": "Maratonista",
    "description": "Conclua 10 fases no total",
    "rarity": "rare"
  },
  {
    "id": "lili_17",
    "rank": "silver",
    "name": "Nas alturas",
    "description": "Realize 500 saltos válidos",
    "rarity": "rare"
  },
  {
    "id": "lili_18",
    "rank": "silver",
    "name": "Cesta dourada",
    "description": "Colete 350 morangos no total",
    "rarity": "rare"
  },
  {
    "id": "lili_19",
    "rank": "silver",
    "name": "Ritmo perfeito",
    "description": "Conclua 3 fases seguidas sem morrer",
    "rarity": "very_rare"
  },
  {
    "id": "lili_20",
    "rank": "silver",
    "name": "Veterana",
    "description": "Conclua 20 fases no total",
    "rarity": "very_rare"
  },
  {
    "id": "lili_21",
    "rank": "gold",
    "name": "Rainha da colheita",
    "description": "Colete 500 morangos no total",
    "rarity": "very_rare"
  },
  {
    "id": "lili_22",
    "rank": "gold",
    "name": "Princesa incansável",
    "description": "Conclua 50 fases no total",
    "rarity": "very_rare"
  },
  {
    "id": "lili_23",
    "rank": "gold",
    "name": "Mestre dos saltos",
    "description": "Realize 1000 saltos válidos",
    "rarity": "ultra_rare"
  },
  {
    "id": "lili_24",
    "rank": "gold",
    "name": "Invencível",
    "description": "Conclua 5 fases seguidas sem morrer",
    "rarity": "ultra_rare"
  },
  {
    "id": "lili_25",
    "rank": "pixel",
    "name": "Rainha dos morangos",
    "description": "Desbloqueie as outras 24 conquistas",
    "rarity": "legendary"
  }
].map(Object.freeze));
const aylaPuzzleMedals=Object.freeze([{"id": "ayla_puzzle_01", "rank": "bronze", "name": "Primeiro encaixe", "description": "Encaixe 1 peças no total.", "rarity": "common", "metric": "pieces", "target": 1}, {"id": "ayla_puzzle_02", "rank": "bronze", "name": "Mãos rápidas", "description": "Encaixe 25 peças no total.", "rarity": "common", "metric": "pieces", "target": 25}, {"id": "ayla_puzzle_03", "rank": "bronze", "name": "Construtora", "description": "Encaixe 100 peças no total.", "rarity": "common", "metric": "pieces", "target": 100}, {"id": "ayla_puzzle_04", "rank": "bronze", "name": "Ritmo de aventura", "description": "Encaixe 250 peças no total.", "rarity": "common", "metric": "pieces", "target": 250}, {"id": "ayla_puzzle_05", "rank": "bronze", "name": "Brilho inicial", "description": "Elimine 5 cristais no total.", "rarity": "common", "metric": "cleared", "target": 5}, {"id": "ayla_puzzle_06", "rank": "bronze", "name": "Cristais ao vento", "description": "Elimine 50 cristais no total.", "rarity": "common", "metric": "cleared", "target": 50}, {"id": "ayla_puzzle_07", "rank": "bronze", "name": "Colecionadora de luz", "description": "Elimine 150 cristais no total.", "rarity": "common", "metric": "cleared", "target": 150}, {"id": "ayla_puzzle_08", "rank": "bronze", "name": "Chuva de cristais", "description": "Elimine 500 cristais no total.", "rarity": "common", "metric": "cleared", "target": 500}, {"id": "ayla_puzzle_09", "rank": "bronze", "name": "Linha perfeita", "description": "Complete 1 linhas no total.", "rarity": "uncommon", "metric": "rows", "target": 1}, {"id": "ayla_puzzle_10", "rank": "bronze", "name": "Horizonte colorido", "description": "Complete 5 linhas no total.", "rarity": "uncommon", "metric": "rows", "target": 5}, {"id": "ayla_puzzle_11", "rank": "bronze", "name": "Fileiras de luz", "description": "Complete 20 linhas no total.", "rarity": "uncommon", "metric": "rows", "target": 20}, {"id": "ayla_puzzle_12", "rank": "bronze", "name": "Primeira luz", "description": "Resgate 1 vaga-lumes no total.", "rarity": "common", "metric": "rescues", "target": 1}, {"id": "ayla_puzzle_13", "rank": "bronze", "name": "Amiga dos vaga-lumes", "description": "Resgate 5 vaga-lumes no total.", "rarity": "common", "metric": "rescues", "target": 5}, {"id": "ayla_puzzle_14", "rank": "bronze", "name": "Guardiã do jardim", "description": "Resgate 20 vaga-lumes no total.", "rarity": "common", "metric": "rescues", "target": 20}, {"id": "ayla_puzzle_15", "rank": "bronze", "name": "Brisa suave", "description": "Use o vento com sucesso 1 vezes.", "rarity": "uncommon", "metric": "winds", "target": 1}, {"id": "ayla_puzzle_16", "rank": "bronze", "name": "Dona do vento", "description": "Use o vento com sucesso 5 vezes.", "rarity": "uncommon", "metric": "winds", "target": 5}, {"id": "ayla_puzzle_17", "rank": "bronze", "name": "Sopro mágico", "description": "Use o vento com sucesso 15 vezes.", "rarity": "uncommon", "metric": "winds", "target": 15}, {"id": "ayla_puzzle_18", "rank": "bronze", "name": "Rodopio", "description": "Gire peças com sucesso 10 vezes.", "rarity": "common", "metric": "turns", "target": 10}, {"id": "ayla_puzzle_19", "rank": "bronze", "name": "Dança dos cristais", "description": "Gire peças com sucesso 100 vezes.", "rarity": "common", "metric": "turns", "target": 100}, {"id": "ayla_puzzle_20", "rank": "bronze", "name": "Queda veloz", "description": "Use a queda instantânea 10 vezes.", "rarity": "uncommon", "metric": "drops", "target": 10}, {"id": "ayla_puzzle_21", "rank": "bronze", "name": "Mira certeira", "description": "Use a queda instantânea 50 vezes.", "rarity": "uncommon", "metric": "drops", "target": 50}, {"id": "ayla_puzzle_22", "rank": "bronze", "name": "Pontos de partida", "description": "Faça 1000 pontos em uma partida.", "rarity": "uncommon", "metric": "bestScore", "target": 1000}, {"id": "ayla_puzzle_23", "rank": "bronze", "name": "Ayla em ação", "description": "Faça 5000 pontos em uma partida.", "rarity": "uncommon", "metric": "bestScore", "target": 5000}, {"id": "ayla_puzzle_24", "rank": "bronze", "name": "Efeito dominó", "description": "Alcance uma reação em cadeia de 2 etapas.", "rarity": "uncommon", "metric": "bestChain", "target": 2}, {"id": "ayla_puzzle_25", "rank": "silver", "name": "Estrela crescente", "description": "Faça 10000 pontos em uma partida.", "rarity": "rare", "metric": "bestScore", "target": 10000}, {"id": "ayla_puzzle_26", "rank": "silver", "name": "Chuva de estrelas", "description": "Faça 25000 pontos em uma partida.", "rarity": "rare", "metric": "bestScore", "target": 25000}, {"id": "ayla_puzzle_27", "rank": "silver", "name": "Mestre dos pontos", "description": "Faça 50000 pontos em uma partida.", "rarity": "rare", "metric": "bestScore", "target": 50000}, {"id": "ayla_puzzle_28", "rank": "silver", "name": "Tempestade de joias", "description": "Elimine 1500 cristais no total.", "rarity": "rare", "metric": "cleared", "target": 1500}, {"id": "ayla_puzzle_29", "rank": "silver", "name": "Cristais sem fim", "description": "Elimine 5000 cristais no total.", "rarity": "rare", "metric": "cleared", "target": 5000}, {"id": "ayla_puzzle_30", "rank": "silver", "name": "Luzes do reino", "description": "Resgate 60 vaga-lumes no total.", "rarity": "rare", "metric": "rescues", "target": 60}, {"id": "ayla_puzzle_31", "rank": "silver", "name": "Enxame encantado", "description": "Resgate 120 vaga-lumes no total.", "rarity": "rare", "metric": "rescues", "target": 120}, {"id": "ayla_puzzle_32", "rank": "silver", "name": "Céu iluminado", "description": "Resgate 250 vaga-lumes no total.", "rarity": "rare", "metric": "rescues", "target": 250}, {"id": "ayla_puzzle_33", "rank": "silver", "name": "Além das nuvens", "description": "Alcance o nível 5 em uma partida.", "rarity": "rare", "metric": "bestLevel", "target": 5}, {"id": "ayla_puzzle_34", "rank": "silver", "name": "Viajante do infinito", "description": "Alcance o nível 10 em uma partida.", "rarity": "rare", "metric": "bestLevel", "target": 10}, {"id": "ayla_puzzle_35", "rank": "silver", "name": "Escalada celeste", "description": "Alcance o nível 20 em uma partida.", "rarity": "rare", "metric": "bestLevel", "target": 20}, {"id": "ayla_puzzle_36", "rank": "silver", "name": "Combo brilhante", "description": "Alcance uma reação em cadeia de 3 etapas.", "rarity": "very_rare", "metric": "bestChain", "target": 3}, {"id": "ayla_puzzle_37", "rank": "silver", "name": "Cascata mágica", "description": "Alcance uma reação em cadeia de 4 etapas.", "rarity": "very_rare", "metric": "bestChain", "target": 4}, {"id": "ayla_puzzle_38", "rank": "silver", "name": "Volta ao mundo", "description": "Complete 5 ciclos de 12 resgates no total.", "rarity": "rare", "metric": "cycles", "target": 5}, {"id": "ayla_puzzle_39", "rank": "silver", "name": "Exploradora incansável", "description": "Complete 15 ciclos de 12 resgates no total.", "rarity": "rare", "metric": "cycles", "target": 15}, {"id": "ayla_puzzle_40", "rank": "silver", "name": "Ventania lendária", "description": "Use o vento com sucesso 50 vezes.", "rarity": "rare", "metric": "winds", "target": 50}, {"id": "ayla_puzzle_41", "rank": "silver", "name": "Arquiteta das linhas", "description": "Complete 100 linhas no total.", "rarity": "very_rare", "metric": "rows", "target": 100}, {"id": "ayla_puzzle_42", "rank": "gold", "name": "Constelação de pontos", "description": "Faça 100000 pontos em uma partida.", "rarity": "ultra_rare", "metric": "bestScore", "target": 100000}, {"id": "ayla_puzzle_43", "rank": "gold", "name": "Pontuação impossível", "description": "Faça 250000 pontos em uma partida.", "rarity": "ultra_rare", "metric": "bestScore", "target": 250000}, {"id": "ayla_puzzle_44", "rank": "gold", "name": "Salvadora das estrelas", "description": "Resgate 1000 vaga-lumes no total.", "rarity": "ultra_rare", "metric": "rescues", "target": 1000}, {"id": "ayla_puzzle_45", "rank": "gold", "name": "Rainha dos cristais", "description": "Elimine 20000 cristais no total.", "rarity": "ultra_rare", "metric": "cleared", "target": 20000}, {"id": "ayla_puzzle_46", "rank": "gold", "name": "Além do horizonte", "description": "Alcance o nível 40 em uma partida.", "rarity": "ultra_rare", "metric": "bestLevel", "target": 40}, {"id": "ayla_puzzle_47", "rank": "gold", "name": "Eternas aventuras", "description": "Complete 50 ciclos de 12 resgates no total.", "rarity": "ultra_rare", "metric": "cycles", "target": 50}, {"id": "ayla_puzzle_48", "rank": "gold", "name": "Mil e uma peças", "description": "Encaixe 1000 peças no total.", "rarity": "very_rare", "metric": "pieces", "target": 1000}, {"id": "ayla_puzzle_49", "rank": "gold", "name": "Sinfonia de cristais", "description": "Alcance uma reação em cadeia de 5 etapas.", "rarity": "ultra_rare", "metric": "bestChain", "target": 5}, {"id": "ayla_puzzle_50", "rank": "pixel", "name": "Estrela do infinito", "description": "Conquiste as outras 49 medalhas.", "rarity": "legendary", "metric": "complete", "target": 49}].map(Object.freeze));
const isV2=g=>g==='lili'||g==='ayla-puzzle';
export const achievementCatalog=Object.freeze(Object.fromEntries(Object.keys(games).map(g=>[g,g==='lili'?liliMedals:g==='ayla-puzzle'?aylaPuzzleMedals:Object.freeze(ranks.map((rank,i)=>Object.freeze({id:rank,rank,name:games[g][i+2].split('|')[0],description:games[g][i+2].split('|')[0],rarity:['common','rare','very_rare','legendary'][i]})))])));
export function getAchievements(game){return Object.hasOwn(achievementCatalog,game)?achievementCatalog[game]:fail('pixel/game')}
export function resolveAchievements(game,flags={}){
 const medals=getAchievements(game);
 const earned=medals.filter(m=>m.rank!=='pixel'&&flags[m.id]===true);
 const complete=earned.length===medals.length-1;
 return medals.map(m=>({...m,unlocked:m.rank==='pixel'?complete:flags[m.id]===true}));
}

// Pure planner: usable in automated tests, no network required.
export function planUnlocks(game,flags,requested){
 const medals=getAchievements(game), next={...flags}, added=[];
 for(const id of new Set(requested)){
  if(!medals.some(m=>m.id===id&&m.rank!=='pixel'))fail('pixel/achievement');
  if(next[id]!==true){next[id]=true;added.push(id)}
 }
 const pixel=medals.find(m=>m.rank==='pixel');
 if(medals.filter(m=>m.rank!=='pixel').every(m=>next[m.id]===true)&&next[pixel.id]!==true){next[pixel.id]=true;added.push(pixel.id)}
 return {next,added};
}
export function summarizeAchievements(game,flags={}){
 const medals=resolveAchievements(game,flags), earned=medals.filter(m=>m.unlocked).map(m=>m.id);
 return {game,earned,medals,total:medals.length,percent:Math.floor(earned.length*100/medals.length),counts:Object.fromEntries(ranks.map(r=>[r,medals.filter(m=>m.rank===r&&m.unlocked).length]))};
}

let boot;
export function createPixelID(){
 return boot??=init().catch(e=>{boot=null;throw e})
}
async function init(){
 const root='https://www.gstatic.com/firebasejs/13.5.0/';
 const [app,A]=await Promise.all(['app','auth'].map(m=>import(root+'firebase-'+m+'.js')));
 const demo=['localhost','127.0.0.1'].includes(location.hostname)&&new URLSearchParams(location.search).get('emulator')==='1';
 const client=app.initializeApp(demo?{apiKey:'demo-key',projectId:'demo-pixel-id',appId:'1:123:web:demo',authDomain:'localhost'}:CONFIG,demo?'pixel-test':'pixel-id');
 const auth=A.getAuth(client);
 if(demo)A.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
 auth.languageCode='pt-BR';
 let F,db,loading;
 async function connectDatabase(){
  if(db)return;
  loading??=import(root+'firebase-firestore.js').then(mod=>{
   F=mod;
   const store=F.getFirestore(client);
   if(demo)F.connectFirestoreEmulator(store,'127.0.0.1',8088);
   db=store;
  }).catch(e=>{loading=null;throw e});
  return loading
 }
 async function refresh(){
  const u=user();
  await A.reload(u);
  if(!u.emailVerified)return false;
  await u.getIdToken(true);
  const token=await u.getIdTokenResult();
  if(auth.currentUser?.uid!==u.uid)fail('auth/user-mismatch');
  if(token.claims.email_verified!==true)fail('pixel/verify');
  return true
 }
 await auth.authStateReady();
 const user=()=>auth.currentUser||fail('auth/required');
 const verified=()=>user().emailVerified?user():fail('pixel/verify');
 const doc=(uid,...path)=>F.doc(db,'players',uid,...path);
 const check=g=>{if(!ids.includes(g))fail('pixel/game')};
 const read=async ref=>(await F.getDocFromServer(ref)).data();
 const google=new A.GoogleAuthProvider();
 google.setCustomParameters({prompt:'select_account'});
 async function deleteAccount(password){
  const u=user();
  if(u.providerData.some(x=>x.providerId==='password'))await A.reauthenticateWithCredential(u,A.EmailAuthProvider.credential(u.email,password));
  else await A.reauthenticateWithPopup(u,google);
  await connectDatabase();
  const batch=F.writeBatch(db);
  for(const id of ids)for(const path of ['history','collections'])batch.delete(doc(u.uid,path,id));
  for(const game of ['lili','ayla-puzzle'])batch.delete(doc(u.uid,'achievementsV2',game));
  batch.delete(doc(u.uid));await batch.commit();
  try{await A.deleteUser(u)}catch(e){e.pixelDeleted=true;throw e}
 }
 // Ficha pública, sem dados pessoais. A regra approved valida o hash exato.
 const releasePayload = "{\"name\":\"Ayla’s Puzzle Adventure\",\"cover\":4,\"order\":3,\"medals\":[{\"id\":\"ayla_puzzle_01\",\"rank\":\"bronze\",\"name\":\"Primeiro encaixe\",\"description\":\"Encaixe 1 peças no total.\",\"rarity\":\"common\",\"category\":\"Peças\"},{\"id\":\"ayla_puzzle_02\",\"rank\":\"bronze\",\"name\":\"Mãos rápidas\",\"description\":\"Encaixe 25 peças no total.\",\"rarity\":\"common\",\"category\":\"Peças\"},{\"id\":\"ayla_puzzle_03\",\"rank\":\"bronze\",\"name\":\"Construtora\",\"description\":\"Encaixe 100 peças no total.\",\"rarity\":\"common\",\"category\":\"Peças\"},{\"id\":\"ayla_puzzle_04\",\"rank\":\"bronze\",\"name\":\"Ritmo de aventura\",\"description\":\"Encaixe 250 peças no total.\",\"rarity\":\"common\",\"category\":\"Peças\"},{\"id\":\"ayla_puzzle_05\",\"rank\":\"bronze\",\"name\":\"Brilho inicial\",\"description\":\"Elimine 5 cristais no total.\",\"rarity\":\"common\",\"category\":\"Cristais\"},{\"id\":\"ayla_puzzle_06\",\"rank\":\"bronze\",\"name\":\"Cristais ao vento\",\"description\":\"Elimine 50 cristais no total.\",\"rarity\":\"common\",\"category\":\"Cristais\"},{\"id\":\"ayla_puzzle_07\",\"rank\":\"bronze\",\"name\":\"Colecionadora de luz\",\"description\":\"Elimine 150 cristais no total.\",\"rarity\":\"common\",\"category\":\"Cristais\"},{\"id\":\"ayla_puzzle_08\",\"rank\":\"bronze\",\"name\":\"Chuva de cristais\",\"description\":\"Elimine 500 cristais no total.\",\"rarity\":\"common\",\"category\":\"Cristais\"},{\"id\":\"ayla_puzzle_09\",\"rank\":\"bronze\",\"name\":\"Linha perfeita\",\"description\":\"Complete 1 linhas no total.\",\"rarity\":\"uncommon\",\"category\":\"Linhas\"},{\"id\":\"ayla_puzzle_10\",\"rank\":\"bronze\",\"name\":\"Horizonte colorido\",\"description\":\"Complete 5 linhas no total.\",\"rarity\":\"uncommon\",\"category\":\"Linhas\"},{\"id\":\"ayla_puzzle_11\",\"rank\":\"bronze\",\"name\":\"Fileiras de luz\",\"description\":\"Complete 20 linhas no total.\",\"rarity\":\"uncommon\",\"category\":\"Linhas\"},{\"id\":\"ayla_puzzle_12\",\"rank\":\"bronze\",\"name\":\"Primeira luz\",\"description\":\"Resgate 1 vaga-lumes no total.\",\"rarity\":\"common\",\"category\":\"Vaga-lumes\"},{\"id\":\"ayla_puzzle_13\",\"rank\":\"bronze\",\"name\":\"Amiga dos vaga-lumes\",\"description\":\"Resgate 5 vaga-lumes no total.\",\"rarity\":\"common\",\"category\":\"Vaga-lumes\"},{\"id\":\"ayla_puzzle_14\",\"rank\":\"bronze\",\"name\":\"Guardiã do jardim\",\"description\":\"Resgate 20 vaga-lumes no total.\",\"rarity\":\"common\",\"category\":\"Vaga-lumes\"},{\"id\":\"ayla_puzzle_15\",\"rank\":\"bronze\",\"name\":\"Brisa suave\",\"description\":\"Use o vento com sucesso 1 vezes.\",\"rarity\":\"uncommon\",\"category\":\"Vento\"},{\"id\":\"ayla_puzzle_16\",\"rank\":\"bronze\",\"name\":\"Dona do vento\",\"description\":\"Use o vento com sucesso 5 vezes.\",\"rarity\":\"uncommon\",\"category\":\"Vento\"},{\"id\":\"ayla_puzzle_17\",\"rank\":\"bronze\",\"name\":\"Sopro mágico\",\"description\":\"Use o vento com sucesso 15 vezes.\",\"rarity\":\"uncommon\",\"category\":\"Vento\"},{\"id\":\"ayla_puzzle_18\",\"rank\":\"bronze\",\"name\":\"Rodopio\",\"description\":\"Gire peças com sucesso 10 vezes.\",\"rarity\":\"common\",\"category\":\"Partidas\"},{\"id\":\"ayla_puzzle_19\",\"rank\":\"bronze\",\"name\":\"Dança dos cristais\",\"description\":\"Gire peças com sucesso 100 vezes.\",\"rarity\":\"common\",\"category\":\"Partidas\"},{\"id\":\"ayla_puzzle_20\",\"rank\":\"bronze\",\"name\":\"Queda veloz\",\"description\":\"Use a queda instantânea 10 vezes.\",\"rarity\":\"uncommon\",\"category\":\"Quedas\"},{\"id\":\"ayla_puzzle_21\",\"rank\":\"bronze\",\"name\":\"Mira certeira\",\"description\":\"Use a queda instantânea 50 vezes.\",\"rarity\":\"uncommon\",\"category\":\"Quedas\"},{\"id\":\"ayla_puzzle_22\",\"rank\":\"bronze\",\"name\":\"Pontos de partida\",\"description\":\"Faça 1000 pontos em uma partida.\",\"rarity\":\"uncommon\",\"category\":\"Pontuação\"},{\"id\":\"ayla_puzzle_23\",\"rank\":\"bronze\",\"name\":\"Ayla em ação\",\"description\":\"Faça 5000 pontos em uma partida.\",\"rarity\":\"uncommon\",\"category\":\"Pontuação\"},{\"id\":\"ayla_puzzle_24\",\"rank\":\"bronze\",\"name\":\"Efeito dominó\",\"description\":\"Alcance uma reação em cadeia de 2 etapas.\",\"rarity\":\"uncommon\",\"category\":\"Combos\"},{\"id\":\"ayla_puzzle_25\",\"rank\":\"silver\",\"name\":\"Estrela crescente\",\"description\":\"Faça 10000 pontos em uma partida.\",\"rarity\":\"rare\",\"category\":\"Pontuação\"},{\"id\":\"ayla_puzzle_26\",\"rank\":\"silver\",\"name\":\"Chuva de estrelas\",\"description\":\"Faça 25000 pontos em uma partida.\",\"rarity\":\"rare\",\"category\":\"Pontuação\"},{\"id\":\"ayla_puzzle_27\",\"rank\":\"silver\",\"name\":\"Mestre dos pontos\",\"description\":\"Faça 50000 pontos em uma partida.\",\"rarity\":\"rare\",\"category\":\"Pontuação\"},{\"id\":\"ayla_puzzle_28\",\"rank\":\"silver\",\"name\":\"Tempestade de joias\",\"description\":\"Elimine 1500 cristais no total.\",\"rarity\":\"rare\",\"category\":\"Cristais\"},{\"id\":\"ayla_puzzle_29\",\"rank\":\"silver\",\"name\":\"Cristais sem fim\",\"description\":\"Elimine 5000 cristais no total.\",\"rarity\":\"rare\",\"category\":\"Cristais\"},{\"id\":\"ayla_puzzle_30\",\"rank\":\"silver\",\"name\":\"Luzes do reino\",\"description\":\"Resgate 60 vaga-lumes no total.\",\"rarity\":\"rare\",\"category\":\"Vaga-lumes\"},{\"id\":\"ayla_puzzle_31\",\"rank\":\"silver\",\"name\":\"Enxame encantado\",\"description\":\"Resgate 120 vaga-lumes no total.\",\"rarity\":\"rare\",\"category\":\"Vaga-lumes\"},{\"id\":\"ayla_puzzle_32\",\"rank\":\"silver\",\"name\":\"Céu iluminado\",\"description\":\"Resgate 250 vaga-lumes no total.\",\"rarity\":\"rare\",\"category\":\"Vaga-lumes\"},{\"id\":\"ayla_puzzle_33\",\"rank\":\"silver\",\"name\":\"Além das nuvens\",\"description\":\"Alcance o nível 5 em uma partida.\",\"rarity\":\"rare\",\"category\":\"Nível\"},{\"id\":\"ayla_puzzle_34\",\"rank\":\"silver\",\"name\":\"Viajante do infinito\",\"description\":\"Alcance o nível 10 em uma partida.\",\"rarity\":\"rare\",\"category\":\"Nível\"},{\"id\":\"ayla_puzzle_35\",\"rank\":\"silver\",\"name\":\"Escalada celeste\",\"description\":\"Alcance o nível 20 em uma partida.\",\"rarity\":\"rare\",\"category\":\"Nível\"},{\"id\":\"ayla_puzzle_36\",\"rank\":\"silver\",\"name\":\"Combo brilhante\",\"description\":\"Alcance uma reação em cadeia de 3 etapas.\",\"rarity\":\"very_rare\",\"category\":\"Combos\"},{\"id\":\"ayla_puzzle_37\",\"rank\":\"silver\",\"name\":\"Cascata mágica\",\"description\":\"Alcance uma reação em cadeia de 4 etapas.\",\"rarity\":\"very_rare\",\"category\":\"Combos\"},{\"id\":\"ayla_puzzle_38\",\"rank\":\"silver\",\"name\":\"Volta ao mundo\",\"description\":\"Complete 5 ciclos de 12 resgates no total.\",\"rarity\":\"rare\",\"category\":\"Ciclos\"},{\"id\":\"ayla_puzzle_39\",\"rank\":\"silver\",\"name\":\"Exploradora incansável\",\"description\":\"Complete 15 ciclos de 12 resgates no total.\",\"rarity\":\"rare\",\"category\":\"Ciclos\"},{\"id\":\"ayla_puzzle_40\",\"rank\":\"silver\",\"name\":\"Ventania lendária\",\"description\":\"Use o vento com sucesso 50 vezes.\",\"rarity\":\"rare\",\"category\":\"Vento\"},{\"id\":\"ayla_puzzle_41\",\"rank\":\"silver\",\"name\":\"Arquiteta das linhas\",\"description\":\"Complete 100 linhas no total.\",\"rarity\":\"very_rare\",\"category\":\"Linhas\"},{\"id\":\"ayla_puzzle_42\",\"rank\":\"gold\",\"name\":\"Constelação de pontos\",\"description\":\"Faça 100000 pontos em uma partida.\",\"rarity\":\"ultra_rare\",\"category\":\"Pontuação\"},{\"id\":\"ayla_puzzle_43\",\"rank\":\"gold\",\"name\":\"Pontuação impossível\",\"description\":\"Faça 250000 pontos em uma partida.\",\"rarity\":\"ultra_rare\",\"category\":\"Pontuação\"},{\"id\":\"ayla_puzzle_44\",\"rank\":\"gold\",\"name\":\"Salvadora das estrelas\",\"description\":\"Resgate 1000 vaga-lumes no total.\",\"rarity\":\"ultra_rare\",\"category\":\"Vaga-lumes\"},{\"id\":\"ayla_puzzle_45\",\"rank\":\"gold\",\"name\":\"Rainha dos cristais\",\"description\":\"Elimine 20000 cristais no total.\",\"rarity\":\"ultra_rare\",\"category\":\"Cristais\"},{\"id\":\"ayla_puzzle_46\",\"rank\":\"gold\",\"name\":\"Além do horizonte\",\"description\":\"Alcance o nível 40 em uma partida.\",\"rarity\":\"ultra_rare\",\"category\":\"Nível\"},{\"id\":\"ayla_puzzle_47\",\"rank\":\"gold\",\"name\":\"Eternas aventuras\",\"description\":\"Complete 50 ciclos de 12 resgates no total.\",\"rarity\":\"ultra_rare\",\"category\":\"Ciclos\"},{\"id\":\"ayla_puzzle_48\",\"rank\":\"gold\",\"name\":\"Mil e uma peças\",\"description\":\"Encaixe 1000 peças no total.\",\"rarity\":\"very_rare\",\"category\":\"Peças\"},{\"id\":\"ayla_puzzle_49\",\"rank\":\"gold\",\"name\":\"Sinfonia de cristais\",\"description\":\"Alcance uma reação em cadeia de 5 etapas.\",\"rarity\":\"ultra_rare\",\"category\":\"Combos\"},{\"id\":\"ayla_puzzle_50\",\"rank\":\"pixel\",\"name\":\"Estrela do infinito\",\"description\":\"Conquiste as outras 49 medalhas.\",\"rarity\":\"legendary\",\"category\":\"Pixel\"}],\"legacy\":{},\"pixelId\":\"ayla_puzzle_50\",\"required\":[\"ayla_puzzle_01\",\"ayla_puzzle_02\",\"ayla_puzzle_03\",\"ayla_puzzle_04\",\"ayla_puzzle_05\",\"ayla_puzzle_06\",\"ayla_puzzle_07\",\"ayla_puzzle_08\",\"ayla_puzzle_09\",\"ayla_puzzle_10\",\"ayla_puzzle_11\",\"ayla_puzzle_12\",\"ayla_puzzle_13\",\"ayla_puzzle_14\",\"ayla_puzzle_15\",\"ayla_puzzle_16\",\"ayla_puzzle_17\",\"ayla_puzzle_18\",\"ayla_puzzle_19\",\"ayla_puzzle_20\",\"ayla_puzzle_21\",\"ayla_puzzle_22\",\"ayla_puzzle_23\",\"ayla_puzzle_24\",\"ayla_puzzle_25\",\"ayla_puzzle_26\",\"ayla_puzzle_27\",\"ayla_puzzle_28\",\"ayla_puzzle_29\",\"ayla_puzzle_30\",\"ayla_puzzle_31\",\"ayla_puzzle_32\",\"ayla_puzzle_33\",\"ayla_puzzle_34\",\"ayla_puzzle_35\",\"ayla_puzzle_36\",\"ayla_puzzle_37\",\"ayla_puzzle_38\",\"ayla_puzzle_39\",\"ayla_puzzle_40\",\"ayla_puzzle_41\",\"ayla_puzzle_42\",\"ayla_puzzle_43\",\"ayla_puzzle_44\",\"ayla_puzzle_45\",\"ayla_puzzle_46\",\"ayla_puzzle_47\",\"ayla_puzzle_48\",\"ayla_puzzle_49\"]}";
 let publishing=null, published=false;
 async function publishRelease(){
  const uid=verified().uid;
  if(published)return true;
  if(publishing)return publishing;
  publishing=(async()=>{
   await connectDatabase();
   if(auth.currentUser?.uid!==uid)fail('auth/user-mismatch');
   const ref=F.doc(db,'pixelReleases','ayla-puzzle');
   const old=await read(ref);
   if(auth.currentUser?.uid!==uid)fail('auth/user-mismatch');
   if(old?.payload!==releasePayload)await F.setDoc(ref,{payload:releasePayload});
   published=true;return true;
  })();
  try{return await publishing}finally{publishing=null}
 }
 function announce(){
  if(auth.currentUser?.emailVerified)void publishRelease().catch(e=>console.warn('Pixel Medals: ficha Ayla',e.code||e.message));
 }
 A.onAuthStateChanged(auth,announce);
 async function readMedals(game,uid){
  check(game);if(game==='ayla-puzzle')announce();await connectDatabase();
  const flags=await read(doc(uid,isV2(game)?'achievementsV2':'collections',game))||{};
  return summarizeAchievements(game,flags);
 }
 async function unlockAchievements(game,requested){
  check(game);if(game==='ayla-puzzle')announce();const medals=getAchievements(game);
  if(!Array.isArray(requested)||requested.length>medals.length)fail('pixel/achievement');
  const unique=[...new Set(requested)];
  if(unique.some(id=>!medals.some(m=>m.id===id&&m.rank!=='pixel')))fail('pixel/achievement');
  const uid=verified().uid;
  await connectDatabase();if(auth.currentUser?.uid!==uid)fail('auth/user-mismatch');
  const ref=doc(uid,isV2(game)?'achievementsV2':'collections',game);
  return F.runTransaction(db,async tx=>{
   if(auth.currentUser?.uid!==uid)fail('auth/user-mismatch');
   const flags=(await tx.get(ref)).data()||{};
   const {next,added}=planUnlocks(game,flags,unique);
   if(added.length)tx.set(ref,next);
   return added;
  });
 }
 const unlockAchievement=(game,id)=>unlockAchievements(game,[id]);
 return Object.freeze({
  getAchievements, unlockAchievement, unlockAchievements, publishRelease,
  async achievements(game,uid=user().uid){return readMedals(game,uid)},
  get currentUser(){return auth.currentUser},
  observe:fn=>A.onAuthStateChanged(auth,fn),
  login:(email,password)=>A.signInWithEmailAndPassword(auth,email.trim(),password),
  google:()=>A.signInWithPopup(auth,google),
  async register(email,password){
   const {user:u}=await A.createUserWithEmailAndPassword(auth,email.trim(),password);
   auth.languageCode='pt-BR';
   try{await A.sendEmailVerification(u)}
   catch(error){error.pixelAccountCreated=true;throw error}
   return u
  },
  async resend(){
   const u=user();
   if(await refresh())return false;
   if(auth.currentUser?.uid!==u.uid)fail('auth/user-mismatch');
   auth.languageCode='pt-BR';
   await A.sendEmailVerification(u);
   return true
  },
  refresh,
  reset:email=>A.sendPasswordResetEmail(auth,email.trim()),
  logout:()=>A.signOut(auth),deleteAccount,
  async getProfile(uid=user().uid){await connectDatabase();return read(doc(uid))},
  async saveProfile({nickname,avatar,visible}){
   nickname=nickname.trim();
   if(!avatars.includes(avatar)||nickname.length<2||nickname.length>24||/[<>\r\n]/.test(nickname))fail('pixel/name');
   await connectDatabase();await F.setDoc(doc(verified().uid),{nickname,avatar,visible:visible===true})
  },
  async collection(game,uid=user().uid){
   check(game);await connectDatabase();if(isV2(game))return readMedals(game,uid);const flags=await read(doc(uid,'collections',game))||{};
   const earned=ranks.filter(r=>flags[r]===true);
   return {game,earned,percent:earned.length*25}
  },
  async history(){
   const uid=verified().uid;
   await connectDatabase();const results=await Promise.all(ids.map(async game=>({game,when:(await read(doc(uid,'history',game)))?.lastPlayed?.toDate()})));
   return results.filter(x=>x.when).sort((a,b)=>b.when-a.when)
  },
  async recordPlay(game){
   check(game);if(game==='ayla-puzzle')announce();await connectDatabase();await F.setDoc(doc(verified().uid,'history',game),{lastPlayed:F.serverTimestamp()})
  },
  async unlock(game,rank){
   check(game);if(isV2(game))fail('pixel/use-unlockAchievement');if(!ranks.slice(0,3).includes(rank))fail('pixel/rank');
   await connectDatabase();const ref=doc(verified().uid,'collections',game);
   return F.runTransaction(db,async tx=>{
    const flags=(await tx.get(ref)).data()||{};
    if(flags[rank])return [];
    const added=[rank];flags[rank]=true;
    if(flags.bronze&&flags.silver&&flags.gold){flags.pixel=true;added.push('pixel')}
    tx.set(ref,flags);return added
   })
  }
 })
}
