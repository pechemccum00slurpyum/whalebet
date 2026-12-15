(() => {
  'use strict';
  const key='wb.site-language.v1', url=new URL(location.href), allowed=new Set(['en','es']);
  let remembered;
  try {remembered=localStorage.getItem(key);} catch {}
  const code=[url.searchParams.get('lang'),remembered].find(x=>allowed.has(x))||'en';
  try {localStorage.setItem(key,code);} catch {}
  document.documentElement.lang=code;
  // Map display copy only: routes, module keys, amounts, game names and user messages are not inputs to locale routing.
  const clean=new Map([
    ['Demo balances','Balances'],['Open demo wallet','Open wallet'],['Staff demo','Staff tools'],['Chat staff demo','Chat staff tools'],['Close staff demo','Close staff tools'],['Admin demo','Admin tools'],['Moderator demo','Moderator tools'],['Set demo moderator room','Set moderator room'],['Demo moderator room set.','Moderator room set.'],['Demo reward pool','Reward pool'],['Unban my demo account','Unban my account'],['Browser-only demo','Local session'],['Your demo rank','Your rank'],['This demo account is banned from chat. Open Staff demo → Admin to lift it.','This account is banned from chat. Open Staff tools → Admin to lift it.'],['Hover over a game or open its page to save it.','Open a game’s detail page to save it.']
  ]);
  const es=new Map(`
Never share passwords or wallet details.|No compartas contraseñas ni datos de tu cartera.
Sent from your wallet balance.|Se envía desde el saldo de tu cartera.
Paid from your USDT balance.|Se paga desde tu saldo USDT.
Recent wins|Premios recientes
Log out|Cerrar sesión
Recent bets across WhaleBet.|Apuestas recientes en WhaleBet.
Sandbox mode|Modo de pruebas
Preview only|Solo vista previa
Deposit method|Método de depósito
Wallet sections|Secciones de la cartera
Cryptocurrency|Criptomonedas
Coin and network|Moneda y red
Deposit with Cash|Depositar en efectivo
Availability varies by region|La disponibilidad varía según la región
Crypto deposit|Depósito cripto
Currency|Moneda
Network|Red
Deposit address|Dirección de depósito
Copy deposit address|Copiar dirección de depósito
Not available in preview|No disponible en la vista previa
QR and address appear when a payment provider is connected.|El QR y la dirección aparecen al conectar un proveedor de pagos.
Network safety|Seguridad de la red
Only use the selected network when sending funds. This preview cannot receive deposits.|Usa solo la red seleccionada al enviar fondos. Esta vista previa no puede recibir depósitos.
No cash payment methods are connected in this preview.|No hay métodos de pago en efectivo conectados en esta vista previa.
All Sports|Todos los deportes
All Sports directory|Lista de deportes
Close sports list|Cerrar lista de deportes
No events match these filters.|No hay eventos que coincidan con estos filtros.
Close wallet|Cerrar cartera
No QR code|Sin código QR
Copy|Copiar
Tip|Propina
disciplines|disciplinas
Scroll to browse|Desliza para ver más
Rain rules|Reglas de la lluvia
Waiting for contributions|Esperando aportes
Add to pool|Aportar al fondo
Join|Unirse
Preview fixtures only. For live events, open the official sportsbook.|Solo eventos de muestra. Para ver eventos en vivo, abre la casa de apuestas oficial.
Live wins are unavailable.|Los premios en vivo no están disponibles.
Services unavailable|Servicios no disponibles
Weekly Leaderboard|Clasificación semanal
Standings are unavailable.|La clasificación no está disponible.
Account security status is unavailable.|El estado de seguridad de la cuenta no está disponible.
This payment option is unavailable.|Esta opción de pago no está disponible.
Withdrawals are unavailable.|Los retiros no están disponibles.
Crypto purchases are unavailable.|Las compras de cripto no están disponibles.
Vault transfers are unavailable.|Las transferencias de la bóveda no están disponibles.
Redemptions are unavailable.|Los canjes no están disponibles.
Tips are unavailable.|Las propinas no están disponibles.
Website language|Idioma del sitio
Back to top|Volver arriba
Home|Inicio
Casino|Casino
Sports|Deportes
Sportsbook|Apuestas deportivas
WhaleBet casino and sportsbook|Casino y apuestas deportivas de WhaleBet
Search|Buscar
Search games|Buscar juegos
Search games or providers|Buscar juegos o proveedores
Search by game or provider|Buscar por juego o proveedor
Search games or providers…|Buscar juegos o proveedores…
Browse games|Explorar juegos
Find games|Buscar juegos
Browse all games|Explorar todos los juegos
View all|Ver todos
Browse all|Ver todos
All|Todos
All categories|Todas las categorías
Game categories|Categorías de juegos
Categories|Categorías
Category|Categoría
Filters|Filtros
Filter|Filtrar
Apply filters|Aplicar filtros
Reset filters|Restablecer filtros
Clear filters|Borrar filtros
Featured|Destacados
All providers|Todos los proveedores
Game provider|Proveedor de juegos
Provider|Proveedor
Providers|Proveedores
Game results|Resultados de juegos
No games match these filters.|Ningún juego coincide con estos filtros.
No providers match these filters.|Ningún proveedor coincide con estos filtros.
Save a game from its detail page to find it here.|Guarda un juego desde su ficha para encontrarlo aquí.
Open a game’s detail page to save it.|Abre la ficha de un juego para guardarlo.
Show all results|Mostrar todos los resultados
Random pick|Selección al azar
Pick random|Elegir al azar
Name: A–Z|Nombre: A–Z
Name: Z–A|Nombre: Z–A
Favourites|Favoritos
Favorites|Favoritos
Saved games|Juegos guardados
Saved to favourites|Guardado en favoritos
Add to favourites|Añadir a favoritos
No favourites yet|Todavía no hay favoritos
Recently Played|Juegos recientes
Recently played|Juegos recientes
Popular Games|Juegos populares
Popular games|Juegos populares
More games|Más juegos
Game providers|Proveedores de juegos
Crash & instant|Crash e instantáneos
Casual|Casuales
Find the right information|Encuentra la información que necesitas
VIP progress|Progreso VIP
Your VIP progress|Tu progreso VIP
Rank progress|Progreso de nivel
Membership|Membresía
Find your next offer|Encuentra tu próxima oferta
Explore current promotions|Explora las promociones vigentes
Explore rewards|Explora las recompensas
Saved events|Eventos guardados
Sports results|Resultados deportivos
Sports schedule|Calendario deportivo
WhaleBet — Casino & Sports|WhaleBet — Casino y apuestas deportivas
Casino & Sports|Casino y apuestas deportivas
Recommended|Recomendados
New Games|Juegos nuevos
New games|Juegos nuevos
Originals|Originales
Slots|Tragamonedas
Live Casino|Casino en vivo
Live Games|Juegos en vivo
Live games|Juegos en vivo
Fast Games|Juegos rápidos
Fast games|Juegos rápidos
Game Shows|Concursos en vivo
Table Games|Juegos de mesa
Table games|Juegos de mesa
Roulette|Ruleta
Baccarat|Bacará
Poker|Póker
Lobby|Inicio
Promos|Promos
Promotions|Promociones
Rewards|Recompensas
Affiliate|Afiliados
Affiliates|Afiliados
Free Money|Dinero gratis
Free money|Dinero gratis
Bonuses|Bonos
VIP Club|Club VIP
Rank|Nivel
King of the Hill|Rey de la colina
Advent Calendar|Calendario de adviento
Welcome offers|Ofertas de bienvenida
Weekly cashback|Reembolso semanal
See current deposit offers and terms.|Consulta las ofertas de depósito vigentes y sus condiciones.
See how cashback works.|Consulta cómo funciona el reembolso.
Explore rewards and membership.|Conoce las ventajas y recompensas.
See offers|Ver ofertas
See terms|Ver condiciones
See benefits|Ver beneficios
Featured offers|Ofertas destacadas
Live Wins|Premios en vivo
Top wins|Mejores premios
Pause Live Wins|Pausar premios
Resume Live Wins|Reanudar premios
Pause|Pausar
Resume|Reanudar
Live results are not connected in this preview.|Los resultados en vivo no están disponibles en esta vista previa.
Game not found|Juego no encontrado
Play on WhaleBet|Jugar en WhaleBet
Launch game|Abrir juego
No matching games|No hay juegos que coincidan
Try a different title or provider.|Prueba con otro título o proveedor.
Bet activity|Actividad de apuestas
Bet Activity|Actividad de apuestas
My Bets|Mis apuestas
All Bets|Todas las apuestas
High Rollers|Apuestas altas
Lucky Wins|Premios destacados
Races|Carreras
Live bets|Apuestas en vivo
Live Bets|Apuestas en vivo
Game|Juego
Player|Jugador
Time|Hora
Bet|Apuesta
Payout|Premio
Multiplier|Multiplicador
Columns|Columnas
Rows|Filas
Maximum rows|Número máximo de filas
Info|Información
Support|Ayuda
Help center|Centro de ayuda
Contact support|Contactar con soporte
Email support|Escribir a soporte
Community channels|Canales de la comunidad
Business enquiries|Consultas comerciales
Partnerships|Alianzas
Menu|Menú
Mobile navigation|Navegación móvil
Chat|Chat
Rules|Reglas
Staff tools|Herramientas de moderación
Admin tools|Herramientas de administración
Moderator tools|Herramientas de moderación
Chat staff tools|Herramientas del equipo de chat
Close staff tools|Cerrar herramientas de chat
Type a message…|Escribe un mensaje…
Chat message|Mensaje de chat
Chat languages|Idiomas del chat
Rain Pool|Fondo de lluvia
Reward pool|Fondo de premios
Notifications|Notificaciones
Profile|Perfil
Profile menu|Menú de perfil
My account|Mi cuenta
Account|Cuenta
Preferences|Preferencias
Sign In|Iniciar sesión
Sign Up|Registrarse
Sign in|Iniciar sesión
Sign up|Registrarse
Wallet|Cartera
Open wallet|Abrir cartera
Wallet currency|Moneda de la cartera
Wallet settings|Ajustes de cartera
Wallet sections|Secciones de la cartera
Close wallet|Cerrar cartera
Widget language|Idioma del componente
Balances|Saldos
Deposit|Depósito
Deposit options|Opciones de depósito
Withdraw|Retirar
Buy Crypto|Comprar criptomonedas
Vault|Bóveda
Redeem|Canjear
Tip User|Enviar propina
Crypto Deposit|Depósito en cripto
Bank Deposit|Depósito bancario
Card|Tarjeta
Other|Otros
Swapped|Swapped
Exchanges and Wallets|Plataformas y carteras
Preview only|Solo vista previa
Account security status isn’t available in this preview.|El estado de seguridad de la cuenta no está disponible en esta vista previa.
Withdraw is shown for layout review only. No account or payment action is available in this preview.|El retiro solo se muestra para revisar el diseño. Esta vista previa no permite operar con cuentas ni pagos.
Buy Crypto is shown for layout review only. No account or payment action is available in this preview.|La compra de cripto solo se muestra para revisar el diseño. Esta vista previa no permite operar con cuentas ni pagos.
Vault is shown for layout review only. No account or payment action is available in this preview.|La bóveda solo se muestra para revisar el diseño. Esta vista previa no permite operar con cuentas ni pagos.
Redeem is shown for layout review only. No account or payment action is available in this preview.|El canje solo se muestra para revisar el diseño. Esta vista previa no permite operar con cuentas ni pagos.
Tip User is shown for layout review only. No account or payment action is available in this preview.|La propina solo se muestra para revisar el diseño. Esta vista previa no permite operar con cuentas ni pagos.
Payments|Pagos
Player Safety|Seguridad del jugador
Play responsibly|Juega con responsabilidad
Crypto payments|Pagos con criptomonedas
Cryptocurrency payment methods|Métodos de pago con criptomonedas
Availability varies by country and account.|La disponibilidad varía según el país y la cuenta.
Deposits & withdrawals|Depósitos y retiros
Terms and Conditions|Términos y condiciones
Privacy Notice|Aviso de privacidad
Sportsbook Rules|Reglas de apuestas deportivas
KYC Policy|Política de verificación de identidad
Dispute Resolution|Resolución de disputas
Responsible Gaming|Juego responsable
Underage Gaming Policy|Política sobre el juego de menores
Payments & safety|Pagos y seguridad
Policies|Políticas
Other policies|Otras políticas
Sportsbook links|Enlaces de apuestas deportivas
More rewards|Más recompensas
Open sportsbook|Abrir apuestas deportivas
Open official sportsbook|Abrir la página oficial de apuestas deportivas
Read the payments policy|Leer la política de pagos
Read official policy|Leer la política oficial
View official rewards|Ver recompensas oficiales
See listed cryptocurrencies|Ver criptomonedas disponibles
Live Sports|Deportes en vivo
Live sports|Deportes en vivo
Esports|Deportes electrónicos
Schedule|Calendario
Sports Schedule|Calendario deportivo
Sports Results|Resultados deportivos
Results|Resultados
Events|Eventos
Search teams|Buscar equipos
Sport|Deporte
Status|Estado
Upcoming|Próximos
Live|En vivo
No matches fit these filters.|Ningún partido coincide con estos filtros.
Save an event to keep it in view during this visit.|Guarda un evento para tenerlo a mano durante esta visita.
Browse matches and save events for this visit.|Explora los partidos y guarda eventos para esta visita.
Check how WhaleBet ranks work and sign in on the official site for account-specific progress.|Consulta cómo funcionan los niveles de WhaleBet. Inicia sesión en el sitio oficial para ver tu progreso.
Use WhaleBet’s official support for account, payment or technical questions.|Contacta con el soporte oficial de WhaleBet si tienes dudas de cuenta, pagos o problemas técnicos.
Review the official terms for opening an account, using WhaleBet and resolving issues.|Consulta los términos oficiales para abrir una cuenta, usar WhaleBet y resolver problemas.
Read how WhaleBet handles personal information and how to contact it about your privacy.|Consulta cómo WhaleBet trata tus datos personales y cómo contactar con el equipo de privacidad.
Check bet acceptance, market rules and settlement on the official rules page.|Consulta la aceptación de apuestas, las reglas de los mercados y la liquidación en la página oficial de reglas.
Read WhaleBet’s account and payment verification policy. Do not send verification documents in community chat.|Consulta la política de verificación de cuentas y pagos de WhaleBet. No envíes documentos en el chat de la comunidad.
Read the official steps and contact details for escalating a complaint.|Consulta los pasos y contactos oficiales para escalar una queja.
Check WhaleBet’s deposits, withdrawals and refund policy. Available methods vary by country and account eligibility.|Consulta la política de depósitos, retiros y reembolsos de WhaleBet. Los métodos disponibles dependen del país y de la elegibilidad de la cuenta.
Read WhaleBet’s responsible gaming policy and review the options for getting help.|Consulta la política de juego responsable de WhaleBet y las opciones de ayuda.
Read WhaleBet’s age and eligibility requirements.|Consulta los requisitos de edad y elegibilidad de WhaleBet.
`.trim().split('\n').map(line=>line.split('|')));
  const text=(x)=>{
    if(typeof x!=='string')return x;
    const k=x.trim(); if(!k)return x;
    let v=clean.get(k)||k;
    if(code==='es') {
      if(v.startsWith('Open game: '))v='Abrir juego: '+v.slice(11);
      else if(v.endsWith(' links')&&es.has(v.slice(0,-6)))v='Enlaces: '+es.get(v.slice(0,-6));
      else if(/^\d+ (providers|games?)$/.test(v))v=v.replace(/providers|games?$/,m=>({providers:'proveedores',game:'juego',games:'juegos'})[m]);
      else v=es.get(v)||v;
    }
    return v===k?x:x.replace(k,()=>v);
  };
  // Keep the content of chat messages, original game titles, room language and provider names intact.
  const attrs=['aria-label','placeholder','title'];
  const retained=new Set(['Close chat','Notifications','Search games','Toggle navigation menu','Profile menu','English','Spanish']);
  function localHref(link){
    if(typeof link!=='string'||!link||/^(?:#|[a-z][a-z\d+.-]*:|\/\/)/i.test(link))return link;
    const [base,hash]=link.split(/#(.*)/s,2), i=base.indexOf('?');
    const query=new URLSearchParams(i<0?'':base.slice(i+1));
    if(code==='en'&&!query.has('lang')&&!url.searchParams.has('lang'))return link;
    query.set('lang',code);
    return (i<0?base:base.slice(0,i))+'?'+query+(hash===undefined?'':'#'+hash);
  }
  function props(type,p) {
    if(typeof type!=='string'||!p||type==='svg'||type==='path')return p;
    const cls=typeof p.className==='string'?p.className:'';
    let q=p;
    const set=(k,v)=>{if(v!==p[k]){if(q===p)q={...p};q[k]=v;}};
    if(type==='a')set('href',localHref(p.href));
    if(!/\b(game-name|game-provider|chat-username)\b/.test(cls)&&!p['data-message-id']&&p.id!=='game-title') {
      if(typeof p.children==='string')set('children',text(p.children));
      if(Array.isArray(p.children)&&p.children.some(v=>typeof v==='string'&&text(v)!==v))set('children',p.children.map(text));
    }
    for(const k of attrs)if(typeof p[k]==='string'&&!retained.has(p[k])&&!/\b(game-name|game-provider)\b/.test(cls))set(k,text(p[k]));
    return q;
  }
  function change(next){
    if(!allowed.has(next)||next===code)return;
    try {localStorage.setItem(key,next);}catch{}
    const target=new URL(location.href);target.searchParams.set('lang',next);location.assign(target.href);
  }
  function translateStatic(){
    document.title=document.title.split(' — ').map(text).join(' — ');
    const dialog=document.querySelector('#wb-cashier'); if(code!=='es'||!dialog)return;
    const walker=document.createTreeWalker(dialog,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()) walker.currentNode.nodeValue=text(walker.currentNode.nodeValue);
    for(const e of dialog.querySelectorAll('[data-view-title],[aria-label]')){
      if(e.hasAttribute('data-view-title'))e.dataset.viewTitle=text(e.dataset.viewTitle);
      if(e.hasAttribute('aria-label'))e.setAttribute('aria-label',text(e.getAttribute('aria-label')));
    }
  }
  translateStatic();
  globalThis.WBLang=Object.freeze({code,change,props,walletStatus:()=>text("This payment option is unavailable.")});
})();
