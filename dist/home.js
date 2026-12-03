const keys='home reports map clips login signup logout heading intro region riotId search example clipsIntro baron dragon sweep control stealth lens foot name email password close theme language invalid unavailable duplicate credentials wait sample needTag'.split(' ');
const strings={
ko:'홈|시야 리포트|전술 맵|와드 하이라이트|로그인|회원가입|로그아웃|경기의 흐름을 바꾼 시야|Riot ID로 전적을 검색하고, 와드 하나가 만든 차이를 확인하세요.|서버|Riot ID|검색|샘플 전적 보기|와드 설치와 시야 차단이 교전에 어떤 영향을 줬는지 짧게 살펴보세요.|바론 뒤 와드가 포착한 진입|드래곤 앞, 먼저 확보한 강가 시야|시야를 지우고 만든 매복|제어 와드 · 재현 영상|투명 와드 · 재현 영상|예언자의 렌즈 · 재현 영상|리그 오브 레전드 시야 분석|닉네임|이메일|비밀번호|닫기|테마 변경|언어|입력 내용을 확인해 주세요.|로컬 서버에서 계정 기능을 이용할 수 있어요.|이미 등록된 이메일이에요.|이메일 또는 비밀번호가 올바르지 않아요.|잠시 후 다시 시도해 주세요.|현재는 KR 서버의 Hide on bush #KR1 샘플 전적을 볼 수 있어요.|이름과 태그를 함께 입력해 주세요.',
en:'Home|Vision reports|Tactical map|Ward highlights|Log in|Sign up|Log out|Vision that changed the game|Search a Riot ID and see the difference a single ward can make.|Region|Riot ID|Search|View sample profile|See how ward placement and vision denial shape a fight.|A ward behind Baron spots the flank|Securing river vision before Dragon|Sweeping vision to set an ambush|Control Ward · reenactment|Stealth Ward · reenactment|Oracle Lens · reenactment|League of Legends vision analysis|Display name|Email|Password|Close|Switch theme|Language|Check the details you entered.|Account features are available through the local server.|This email is already registered.|The email or password is incorrect.|Try again in a moment.|The KR sample profile Hide on bush #KR1 is available in this prototype.|Enter a name and tag.',
ja:'ホーム|視界レポート|戦術マップ|ワードハイライト|ログイン|新規登録|ログアウト|試合を変えた視界|Riot IDで戦績を検索し、ワードが生んだ違いを確認しましょう。|サーバー|Riot ID|検索|サンプル戦績|ワードの設置と視界の遮断が集団戦をどう変えるかを見てみましょう。|バロン裏のワードが奇襲を発見|ドラゴン前に川の視界を確保|視界を消して待ち伏せ|コントロールワード・再現|ステルスワード・再現|オラクルレンズ・再現|リーグ・オブ・レジェンド視界分析|表示名|メールアドレス|パスワード|閉じる|テーマを切り替え|言語|入力内容を確認してください。|アカウント機能はローカルサーバーで利用できます。|このメールは登録済みです。|メールまたはパスワードが正しくありません。|しばらくしてから再試行してください。|KRのサンプル戦績 Hide on bush #KR1 を表示できます。|名前とタグを入力してください。',
es:'Inicio|Informes de visión|Mapa táctico|Jugadas de visión|Iniciar sesión|Crear cuenta|Cerrar sesión|La visión que cambió la partida|Busca un Riot ID y descubre cuánto puede cambiar un guardián.|Región|Riot ID|Buscar|Ver perfil de ejemplo|Descubre cómo colocar guardianes y negar visión cambia una pelea.|Un guardián detrás del Barón detecta el flanco|Visión en el río antes del Dragón|Limpiar visión para preparar una emboscada|Guardián de control · recreación|Guardián invisible · recreación|Lente del oráculo · recreación|Análisis de visión de League of Legends|Nombre visible|Correo electrónico|Contraseña|Cerrar|Cambiar tema|Idioma|Revisa los datos ingresados.|La cuenta requiere el servidor local.|Este correo ya está registrado.|El correo o la contraseña no son correctos.|Inténtalo en un momento.|El perfil de ejemplo disponible es Hide on bush #KR1 de KR.|Escribe el nombre y la etiqueta.',
pt:'Início|Relatórios de visão|Mapa tático|Destaques de visão|Entrar|Criar conta|Sair|A visão que mudou a partida|Busque um Riot ID e veja a diferença que uma sentinela faz.|Região|Riot ID|Buscar|Ver perfil de exemplo|Veja como colocar sentinelas e negar visão muda uma luta.|Sentinela atrás do Barão revela o flanco|Visão no rio antes do Dragão|Limpar a visão para preparar uma emboscada|Sentinela de Controle · recriação|Sentinela Invisível · recriação|Lente do Oráculo · recriação|Análise de visão de League of Legends|Nome de exibição|E-mail|Senha|Fechar|Alternar tema|Idioma|Confira os dados informados.|A conta requer o servidor local.|Este e-mail já está cadastrado.|E-mail ou senha incorretos.|Tente novamente em instantes.|O perfil de exemplo é Hide on bush #KR1, do servidor KR.|Digite o nome e a tag.',
'zh-TW':'首頁|視野報告|戰術地圖|守衛精華|登入|註冊|登出|改變戰局的視野|搜尋 Riot ID，看看一支守衛如何改變局勢。|伺服器|Riot ID|搜尋|查看範例戰績|看看布置守衛與封鎖視野如何影響會戰。|巴龍後方的守衛發現側翼進攻|小龍前先取得河道視野|清除視野後設下埋伏|控制守衛 · 情境重現|隱形守衛 · 情境重現|神諭透鏡 · 情境重現|英雄聯盟視野分析|顯示名稱|電子郵件|密碼|關閉|切換主題|語言|請確認輸入內容。|帳號功能需要本機伺服器。|此電子郵件已註冊。|電子郵件或密碼有誤。|請稍後再試。|目前可查看韓服範例戰績 Hide on bush #KR1。|請輸入名稱和標籤。'
};
const regions=[['NA','021'],['ME',null],['EUW','155'],['EUNE',null],['OCE','009'],['KR','KR'],['JP','JP'],['BR','BR'],['LAS',null],['LAN',null],['RU','RU'],['TR','TR'],['SEA','035'],['TW','TW'],['VN','VN']];
const regionPhrases={
ko:['중동','북유럽 및 동유럽','라틴 아메리카 남부','라틴 아메리카 북부','오세아니아'],
en:['Middle East','Nordic & East Europe','Latin America South','Latin America North','Oceania'],
ja:['中東','北欧・東欧','ラテンアメリカ南部','ラテンアメリカ北部','オセアニア'],
es:['Oriente Medio','Europa nórdica y oriental','Latinoamérica Sur','Latinoamérica Norte','Oceanía'],
pt:['Oriente Médio','Europa do Norte e Leste','América Latina Sul','América Latina Norte','Oceania'],
'zh-TW':['中東','北歐及東歐','拉丁美洲南部','拉丁美洲北部','大洋洲']
};
const $=id=>document.getElementById(id);
const stored=(key,fallback)=>{try{return localStorage.getItem(key) || fallback;}catch{return fallback;}};
const remember=(key,value)=>{try{localStorage.setItem(key,value);}catch{}};
let language=stored('ward-language','ko');
if (!Object.hasOwn(strings,language)) language='ko';
let theme=stored('ward-theme','dark');
let authMode='login';
let authError='';
let lookupMessage='';
let currentClip;
const words=Object.fromEntries(Object.entries(strings).map(([locale,csv])=>[locale,Object.fromEntries(keys.map((key,i)=>[key,csv.split('|')[i]]))]));
const t=key=>words[language][key] || words.en[key];
const systemTheme=matchMedia('(prefers-color-scheme: dark)');
const themeLabels={
  ko:['시스템 설정','라이트 모드','다크 모드'],
  en:['System setting','Light mode','Dark mode'],
  ja:['システム設定','ライトモード','ダークモード'],
  es:['Configuración del sistema','Modo claro','Modo oscuro'],
  pt:['Configuração do sistema','Modo claro','Modo escuro'],
  'zh-TW':['系統設定','淺色模式','深色模式']
};
function renderTheme(){
  const effective=theme==='system'?(systemTheme.matches?'dark':'light'):theme;
  document.documentElement.dataset.theme=effective;
  $('theme').textContent=effective==='dark'?'☾':'☀';
  $('theme').setAttribute('aria-label',t('theme'));
  $('theme').title=t('theme');
  document.querySelectorAll('[data-theme-option]').forEach((button,index)=>{
    button.lastElementChild.textContent=themeLabels[language][index];
    button.setAttribute('aria-pressed',String(button.dataset.themeOption===theme));
  });
}
systemTheme.addEventListener('change',renderTheme);
function renderAuth(){
  $('auth-title').textContent=$('auth-submit').textContent=t(authMode);
  $('auth-switch').textContent=t(authMode==='login'?'signup':'login');
  $('name-field').hidden=authMode!=='signup';
  $('auth-form').elements.displayName.required=authMode==='signup';
  $('auth-form').elements.password.autocomplete=authMode==='signup'?'new-password':'current-password';
  $('auth-status').textContent=authError?t(authError):'';
}
function renderLanguage(){
  document.documentElement.lang=language;
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
  document.querySelectorAll('[data-close]').forEach(el=>el.setAttribute('aria-label',t('close')));
  $('locale-code').textContent=language==='zh-TW'?'繁':language.toUpperCase();
  document.querySelectorAll('[data-locale]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.locale===language)));
  $('language').setAttribute('aria-label',t('language'));
  const selected=$('region').value || stored('ward-region','KR');
  const labels=new Intl.DisplayNames([language],{type:'region'});
  const special=Object.fromEntries(['ME','EUNE','LAS','LAN','OCE'].map((key,i)=>[key,regionPhrases[language][i]]));
  $('region').replaceChildren(...regions.map(([code,loc])=>new Option((special[code] || labels.of(loc))+` (${code})`,code)));
  $('region').value=regions.some(([code])=>code===selected)?selected:'KR';
  $('search-status').textContent=lookupMessage?t(lookupMessage):'';
  if (currentClip) $('video-title').textContent=t(currentClip);
  renderTheme();
  renderAuth();
}
const preferenceButtons=[$('theme'),$('language')];
function openPreference(selected){
  preferenceButtons.forEach(button=>{
    const open=button===selected;
    button.setAttribute('aria-expanded',String(open));
    $(button.getAttribute('aria-controls')).hidden=!open;
  });
}
preferenceButtons.forEach(button=>button.onclick=()=>{
  openPreference(button.getAttribute('aria-expanded')==='true'?null:button);
});
document.addEventListener('click',event=>{
  if (!event.target.closest('.preference')) openPreference(null);
});
document.addEventListener('keydown',event=>{
  if (event.key!=='Escape') return;
  const open=preferenceButtons.find(button=>button.getAttribute('aria-expanded')==='true');
  if (open) {openPreference(null);open.focus();}
});
document.querySelectorAll('[data-theme-option]').forEach(button=>button.onclick=()=>{
  theme=button.dataset.themeOption;remember('ward-theme',theme);renderTheme();openPreference(null);$('theme').focus();
});
document.querySelectorAll('[data-locale]').forEach(button=>button.onclick=()=>{
  language=button.dataset.locale;remember('ward-language',language);renderLanguage();openPreference(null);$('language').focus();
});
$('region').onchange=()=>remember('ward-region',$('region').value);
$('example').onclick=()=>location.href='profile.html';
$('lookup-form').onsubmit=event=>{
  event.preventDefault();
  const id=event.currentTarget.elements.riotId.value.trim();
  if ($('region').value==='KR' && /^hide on bush\s*#\s*kr1$/i.test(id)) return location.href='profile.html';
  lookupMessage=/^[^#]+#\s*[^#\s]+$/.test(id)?'sample':'needTag';
  $('search-status').textContent=t(lookupMessage);
};
document.querySelectorAll('[data-close]').forEach(button=>button.onclick=()=>button.closest('dialog').close());
document.querySelectorAll('[data-clip]').forEach(button=>button.onclick=()=>{
  currentClip=button.dataset.clip;
  $('video-title').textContent=t(currentClip);
  const video=$('video-dialog').querySelector('video');
  video.src='assets/'+currentClip+'.mp4';
  $('video-dialog').showModal();
  video.play().catch(()=>{});
});
$('video-dialog').addEventListener('close',()=>{
  const video=$('video-dialog').querySelector('video');
  video.pause();video.removeAttribute('src');video.load();
});
function toggleMode(mode){
  authMode=mode;authError='';renderAuth();
}
$('login').onclick=()=>{
  $('auth-form').reset();toggleMode('login');$('auth-dialog').showModal();
};
$('auth-switch').onclick=()=>toggleMode(authMode==='login'?'signup':'login');
function showUser(user){
  $('login').hidden=Boolean(user);
  $('logout').hidden=$('signed-in').hidden=!user;
  $('signed-in').textContent=user?.name || '';
}
let demoUser = null;
async function account(endpoint, body) {
  if (endpoint === 'session') return {user: demoUser};
  if (endpoint === 'logout') demoUser = null;
  else demoUser = {name: body.displayName?.trim() || 'Demo'};
  return {user: demoUser};
}

$('auth-form').onsubmit=async event=>{
  event.preventDefault();
  $('auth-submit').disabled=$('auth-switch').disabled=true;
  try {
    const result=await account(authMode,Object.fromEntries(new FormData(event.currentTarget)));
    if (result.user) {showUser(result.user);$('auth-dialog').close();return;}
    authError=result.error || 'unavailable';
  } catch {authError='unavailable';}
  finally {$('auth-submit').disabled=$('auth-switch').disabled=false;}
  renderAuth();
};
$('logout').onclick=async()=>{
  $('logout').disabled=true;
  try {
    const result=await account('logout',{});
    if (!result.error) return showUser(null);
  } catch {}
  finally {$('logout').disabled=false;}
  lookupMessage='unavailable';$('search-status').textContent=t(lookupMessage);
};
renderLanguage();
account('session').then(result=>showUser(result.user)).catch(()=>{});
