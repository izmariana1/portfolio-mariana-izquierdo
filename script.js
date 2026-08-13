(function(){
  "use strict";
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------- Nav ------- */
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');
  function closeMenu(){ navToggle.classList.remove('is-open'); navMenu.classList.remove('is-open'); }
  function openMenu(){ navToggle.classList.add('is-open'); navMenu.classList.add('is-open'); }
  if(navToggle){ navToggle.addEventListener('click', function(){ navMenu.classList.contains('is-open') ? closeMenu() : openMenu(); }); navMenu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', closeMenu); }); }

  /* ------- Reveal ------- */
  var revealEls = document.querySelectorAll('.section__head,.cap-card,.edu-item,.logo-item,.rec-card,.skills__wrap,.awards__wrap,.tool,.contact__copy,.intro__portrait,.intro__copy');
  revealEls.forEach(function(el){ el.setAttribute('data-reveal',''); });
  if(reduceMotion){ revealEls.forEach(function(el){ el.classList.add('is-visible'); }); }
  else if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){ entries.forEach(function(e,i){ if(e.isIntersecting){ var el=e.target; setTimeout(function(){ el.classList.add('is-visible'); },(i%4)*60); io.unobserve(el); } }); },{ threshold:0.12, rootMargin:'0px 0px -60px 0px' });
    revealEls.forEach(function(el){ io.observe(el); });
  } else { revealEls.forEach(function(el){ el.classList.add('is-visible'); }); }

  /* ------- Skill bars ------- */
  var fills = document.querySelectorAll('.skill__fill');
  function fillBar(el){ el.style.right=(100-el.getAttribute('data-pct'))+'%'; el.classList.add('is-filled'); }
  if('IntersectionObserver' in window && fills.length){ var barIO = new IntersectionObserver(function(entries){ entries.forEach(function(e){ if(e.isIntersecting){ fillBar(e.target); barIO.unobserve(e.target); } }); },{ threshold:0.4 }); fills.forEach(function(el){ barIO.observe(el); }); } else { fills.forEach(fillBar); }

  /* ------- Cover parallax ------- */
  var stripes = document.querySelector('.cover__stripes');
  if(stripes && !reduceMotion){ window.addEventListener('scroll', function(){ var y=window.scrollY; if(y<window.innerHeight) stripes.style.transform='translateY('+(y*0.15)+'px)'; },{ passive:true }); }


  /* ==================== CASE DATA ==================== */
  var BRAND_COLORS = {
    sodimac: {hero:'#1F4ED8', pill:'#FEF3C7', accent:'#F5C84C', heroText:'var(--ink)', type:'yellow'},
    toyota:  {hero:'#CC0000', pill:'#FEE2E2', accent:'#CC0000', heroText:'#fff', type:'red'},
    lexus:   {hero:'#0A0A0A', pill:'#E5E5E5', accent:'#888',    heroText:'#fff', type:'dark'},
    metrogas:{hero:'#0A4D82', pill:'#DBEAFE', accent:'#0A4D82', heroText:'#fff', type:'blue'},
    takis:   {hero:'#5B21B6', pill:'#EDE9FE', accent:'#7C3AED', heroText:'#fff', type:'purple'},
    sallybeauty:{hero:'#BE185D', pill:'#FCE7F3', accent:'#BE185D', heroText:'#fff', type:'pink'},
    beauty:  {hero:'#BE185D', pill:'#FCE7F3', accent:'#BE185D', heroText:'#fff', type:'pink'},
    holding: {hero:'#1F4ED8', pill:'#EEF2FD', accent:'#1F4ED8', heroText:'#fff', type:'blue'},
    automotriz:{hero:'#CC0000', pill:'#FEE2E2', accent:'#CC0000', heroText:'#fff', type:'red'},
    chuckecheese:{hero:'#CC0000', pill:'#FEE2E2', accent:'#CC0000', heroText:'#fff', type:'red'},
  };

  var PLACEHOLDER_IMG = '<div class="cm-photo-grid cm-photo-placeholder"><div class="cm-photo-slot"><svg width="24" height="24"><use href="#ic-camera"/></svg><span>Referencias visuales — próximamente</span></div></div>';

  var CASES = {

    sodimac: {
      tag: 'Home & Retail · 2022 – 2026',
      title: 'Sodimac',
      titleSub: 'Social Media, Influencer Marketing & Innovación',
      heroLogos: [],
      sub: 'Liderazgo del ecosistema digital de Social Media, Influencer Marketing e innovación para la marca número uno en mejoramiento del hogar en Chile: nuevos canales, proyectos premiados y una comunidad que creció significativamente.',
      role: ['Estrategia de Social Media','Influencer Marketing','Innovación y apertura de nuevos canales','Estrategia de contenido','Campañas 360°','Gestión de comunidades','Coordinación con agencias y equipos creativos','Gestión de presupuesto +900 MM CLP/año','KPIs, performance y reputación digital','Eventos y experiencias phygital'],
      results: [
        {label:'ENGAGEMENT',num:'+5%',sub:'Influencer Marketing'},
        {label:'PRESUPUESTO',num:'$900 MM CLP/año',sub:'gestionado anualmente'},
        {label:'REPUTACIÓN',num:'+2 pp',sub:'Índice de Reputación Neta'},
        {label:'VENTAS',num:'$130 MM',sub:'streaming Twitch 24h'},
        {label:'CONTRIBUCIÓN',num:'$48 MM',sub:'contribución neta Twitch'},
        {label:'TIKTOK',num:'200K → 689K',sub:'seguidores'},
        {label:'INSTAGRAM',num:'350K → 600K',sub:'seguidores'},
        {label:'TWITCH',num:'0 → 18K',sub:'seguidores en 3 meses'},
      ],
      subcases: [
        {
          id:'twitch',
          title:'Twitch — La Casa Gamer de Chile',
          tag:'Innovación',
          body:'<p class="cm-q"><strong>Contexto</strong></p><p>En 2022, el público gamer comenzaba a ser especialmente relevante y Sodimac incorporaba una oferta de escritorios, sillas y periféricos para ese segmento. Se identificó la oportunidad de llegar a esa audiencia en su plataforma natural: Twitch.</p><p class="cm-q"><strong>Qué se hizo</strong></p><p>El proyecto fue liderado de punta a punta. El lanzamiento consistió en un streaming de 24 horas consecutivas desde una tienda Sodimac en Santiago de Chile, con streamers y marcas partners en activaciones en vivo. El liderazgo incluyó búsqueda y negociación de marcas partners, coordinación de streamers y agencia, producción de contenidos, gestión de activaciones, códigos, cupones y regalos, y seguimiento de resultados.</p><p><strong>Partners del lanzamiento:</strong> Samsung · Papa Johns · Samsonite</p><div class="cm-video-wrap" style="margin-top:0;padding-top:0"><a href="https://www.youtube.com/watch?v=e61NHvUTOdQ" target="_blank" rel="noopener" class="cm-video-poster-link"><img src="assets/images/reels/sodimac-twitch-poster.jpg" alt="Sodimac Twitch — Streaming 24h" class="cm-video-poster"><span class="cm-video-play-btn">▶ Ver en YouTube</span></a></div>',
          results:[{label:'VENTAS',num:'$130 MM',sub:'streaming 24h'},{label:'CONTRIBUCIÓN',num:'$48 MM',sub:'neta al negocio'},{label:'VIEWERS',num:'2.000',sub:'en el lanzamiento'},{label:'ALCANCE',num:'~15K',sub:'personas'},{label:'INICIO',num:'~6.000',sub:'seguidores al arrancar'},{label:'CRECIMIENTO',num:'0 → 18K',sub:'en ~3 meses'}]
        },
        {
          id:'trends',
          title:'Sodimac Trends — Effie de Oro ⭐',
          tag:'TikTok · Innovación interna',
          body:'<p class="cm-q"><strong>Contexto</strong></p><p>Trabajadores de Sodimac estaban creando videos en TikTok de forma espontánea. Ese comportamiento orgánico contenía una oportunidad de marca que nadie había estructurado todavía.</p><p class="cm-q"><strong>Qué se hizo</strong></p><p>Se detectó la oportunidad y se convirtió en una iniciativa de marca: Sodimac Trends. El liderazgo abarcó el concepto, la estrategia, el desarrollo del caso, el lanzamiento, la convocatoria y la coordinación de los trabajadores. La meta era conseguir 100 trabajadores inscritos — se lograron 120.</p><div class="cm-reels-section"><p class="cm-q"><strong>Sodimac Trends</strong></p><div class="cm-reels-grid"><a href="https://www.instagram.com/reel/DDIcM3wiyj0/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/sodimac-trends.jpg" alt="Sodimac Trends" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 199<br><small>Interacciones totales</small></span></a></div></div>',
          results:[{label:'TRABAJADORES',num:'120',sub:'participantes'},{label:'VENTAS',num:'$1.000 MM CLP',sub:'ventas generadas'},{label:'PREMIO',num:'Effie de Oro',sub:'reconocimiento de la industria'}]
        },
        {
          id:'pinterest',
          title:'Cobranding Sodimac × Pinterest — Effie de Plata ⭐',
          tag:'Cobranding · Phygital',
          body:'<p class="cm-q"><strong>Contexto</strong></p><p>El proyecto buscaba conectar tres momentos habitualmente desconectados: inspiración digital → experiencia física → compra en tienda.</p><p class="cm-q"><strong>Qué se hizo</strong></p><p>Se implementaron cubos de inspiración en tienda con QR que llevaban a moodboards de Pinterest y continuaban hacia la compra. El liderazgo incluyó la estrategia, la alianza con Pinterest, la implementación física, el evento de lanzamiento con prensa y stakeholders, y la coordinación de todos los actores involucrados.</p><div class="cm-reels-section"><p class="cm-q"><strong>Activación en tienda</strong></p><div class="cm-photo-single"><img src="assets/images/reels/pinterest-sodimac-activation.jpg" alt="Pinterest × Sodimac — Activación en tienda" class="cm-reel-img-wide" loading="lazy"></div></div><div class="cm-reels-section"><p class="cm-q"><strong>Cobertura de prensa</strong></p><div class="cm-press-logos"><a href="https://www.diariosustentable.com/2024/10/pinterest-y-sodimac-se-unen-para-mostrar-tendencias-e-inspirar-la-decoracion-y-diseno-al-aire-libre/" target="_blank" rel="noopener" class="cm-press-logo-link"><span>Diario Sustentable</span></a><a href="https://www.corresponsables.com/chl/actualidad/pinterest-y-sodimac-se-unen-para-mostrar-tendencias-e-inspirar-la-decoracion-y-diseno-al-aire-libre/" target="_blank" rel="noopener" class="cm-press-logo-link"><span>Corresponsables</span></a><a href="https://chocale.cl/2024/11/pinterest-y-sodimac-se-unen-para-impulsar-tendencias-de-diseno-exterior/" target="_blank" rel="noopener" class="cm-press-logo-link"><span>Chocale</span></a><a href="https://www.publimark.cl/publicidad/medios/sodimac-se-adapta-a-tendencias-de-usuarios-de-pinterest.html" target="_blank" rel="noopener" class="cm-press-logo-link"><span>Publimark</span></a></div></div>',
          results:[{label:'TRANSACCIONES',num:'+45%',sub:'vs. lo previsto'},{label:'GEN Z ALCANZADA',num:'35%',sub:'de los usuarios (18–24 años)'},{label:'ALCANCE',num:'+22%',sub:'vs. lo esperado'},{label:'IMPRESIONES',num:'+27%',sub:'sobre el objetivo'},{label:'CPM',num:'-50%',sub:'vs. benchmark'},{label:'PREMIO',num:'Effie de Plata',sub:'reconocimiento de la industria'}]
        },
        {
          id:'influencers',
          title:'Influencer Marketing — Ecosistema de creadores',
          tag:'Influencers · +200 gestionados',
          body:'<p class="cm-q"><strong>Contexto</strong></p><p>El Influencer Marketing estaba integrado a las campañas 360° de la marca. El trabajo consistía en construir ecosistemas de creadores que funcionaran como extensión real de Sodimac, no como publicaciones sueltas.</p><p class="cm-q"><strong>Qué se hizo</strong></p><p>El liderazgo contempló definición de estrategia, búsqueda y selección de perfiles, negociación, briefing, coordinación de contenidos, activaciones integradas a campañas, seguimiento y medición de resultados.</p><p><strong>Casa Challenge (3 temporadas)</strong><br>Influencers con el desafío de renovar un espacio — baño, cocina, living, dormitorio — con presupuesto de <strong>$500K CLP</strong>. Incluía sorteos para la comunidad y contenido para plataformas.</p><p><strong>La Casa del Podcast (5 temporadas)</strong><br>Formato live durante Cyber y Black Friday, con influencers e invitados internos. Cada live generó venta incremental positiva.</p><div class="cm-reels-section"><p class="cm-q"><strong>Influencer Marketing · Acciones</strong></p><div class="cm-reels-grid"><a href="https://www.instagram.com/reel/DSXqHK6Ckx9/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/otras-1.jpg" alt="Influencer Sodimac" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 27K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/reel/DPhio0CjjRF/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/otras-5.jpg" alt="Influencer Sodimac" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 35,5K<br><small>Interacciones totales</small></span></a></div></div><div class="cm-reels-section"><p class="cm-q"><strong>Casa Challenge</strong></p><div class="cm-reels-grid"><a href="https://www.instagram.com/reel/DOWONhEjUgo/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/casa-challenge.jpg" alt="Casa Challenge" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 13K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/reel/DJ96vfnvAIN/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/casa-challenge.jpg" alt="Casa Challenge" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 13K<br><small>Interacciones totales</small></span></a></div></div><div class="cm-reels-section"><p class="cm-q"><strong>La Casa del Podcast</strong></p><div class="cm-reels-grid"><a href="https://www.instagram.com/reel/DKgAUEtu_x4/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/cyber.jpg" alt="La Casa del Podcast" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 91<br><small>Interacciones totales</small></span></a></div></div>',
          results:[{label:'INFLUENCERS',num:'+200',sub:'gestionados'},{label:'ENGAGEMENT',num:'+5%',sub:'promedio'},{label:'CASA CHALLENGE',num:'3',sub:'temporadas'},{label:'LA CASA DEL PODCAST',num:'5',sub:'temporadas'}]
        },
        {
          id:'rol',
          title:'Gestión transversal — Ecosistema permanente',
          tag:'Estrategia · Presupuesto · Reputación',
          body:'<p>La responsabilidad era permanente sobre el ecosistema completo. La gestión contemplaba planificación, coordinación, medición y optimización continua de todas las iniciativas digitales. En total se coordinaron más de 150 campañas 360°.</p>',
          tags:['Planificación mensual de Social Media','Estrategia de campañas 360°','Planificación de eventos','Revisión de proyecciones','Seguimiento de KPIs y performance','Coordinación con agencia de medios','Revisión y control de inversión','Gestión de presupuesto +900 MM CLP/año','Pago de agencias e influencers','Inversión en redes sociales','Acciones especiales','Seguimiento IRN · +2 pp aprox.','Reporting y dashboards','Community management transversal'],
          results:[{label:'CAMPAÑAS',num:'+150',sub:'360° gestionadas'},{label:'PRESUPUESTO',num:'$900 MM CLP',sub:'anualmente'},{label:'REPUTACIÓN',num:'+2 pp',sub:'IRN sostenido'}]
        },
        {
          id:'otras-acciones',
          title:'Otras acciones Sodimac',
          tag:'Activaciones · Eventos · Campañas',
          body:'<p>Distintas activaciones, eventos, campañas e iniciativas que formaron parte del ecosistema digital de Sodimac durante el período de gestión.</p><div class="cm-reels-section"><p class="cm-q"><strong>Otras acciones Sodimac</strong></p><div class="cm-reels-grid"><a href="https://www.instagram.com/reel/DSXqHK6Ckx9/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/otras-1.jpg" alt="Sodimac reel" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 27K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/reel/DR5Hf1bgfeK/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/otras-4.jpg" alt="Sodimac reel" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 39,6K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/reel/DPhio0CjjRF/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/otras-5.jpg" alt="Sodimac reel" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 35,5K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/reel/DLlE-hoouXq/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/otras-3.jpg" alt="Sodimac reel" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 18K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/reel/DFql2YAIdXW/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/otras-6.jpg" alt="Sodimac reel" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 3,2K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/reel/DDiEIZaIMNj/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/otras-2.jpg" alt="Sodimac reel" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 16,4K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/reel/CyEdvXnOcKK/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/otras-8.jpg" alt="Sodimac reel" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 6,5K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/reel/CgPhqozAzuy/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/otras-7.jpg" alt="Sodimac reel" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ s/d<br><small>Sin datos disponibles</small></span></a></div></div>',
          results:[]
        }
      ]
    },

    toyota: {
      tag: 'Automotriz · Chile',
      title: 'Toyota',
      titleSub: 'Comunidad, contenido y campañas',
      sub: 'Liderazgo estratégico del ecosistema digital de Toyota en Chile: posicionamiento, campañas 360° y crecimiento de audiencia.',
      role: ['Estrategia de Social Media','Estrategia y planificación de contenido','Campañas 360° orgánicas y amplificadas','Posicionamiento y consideración de marca','Lanzamientos e hitos comerciales','Influencers y alianzas estratégicas','Community Management','Coordinación con agencias y áreas creativas','Reportes, dashboards y KPIs semanales/mensuales','Gestión de reputación digital'],
      results: [],
      note: '',
      subcases: []
    },

    lexus: {
      tag: 'Automotriz · Segmento premium',
      title: 'Lexus',
      titleSub: 'Marca premium, experiencias y creatividad',
      sub: 'Estrategia de contenido y Social Media para el segmento automotriz de lujo en Chile.',
      role: ['Estrategia de Social Media y contenido premium','Comunicación aspiracional y experiencial','Alianzas con embajadores y creadores','Campañas de alto impacto','Posicionamiento de marca de lujo','Community Management','Coordinación creativa y de producción','Análisis de performance y reputación'],
      results: [],
      note: '',
      subcases: []
    },

    metrogas: {
      tag: 'Energía & Servicios · Chile',
      title: 'Metrogas',
      titleSub: 'Estrategia digital, comunidad y reputación de marca',
      sub: 'Estrategia digital de marca, contenido de utilidad y gestión de reputación — incluyendo contexto de crisis durante la pandemia y proyectos de comunidad con resultados sostenidos.',
      role: ['Estrategia de Social Media','Contenido de utilidad, cercanía y servicio','Gestión de crisis y reputación (pandemia)','Community Management','Concursos y activaciones de comunidad','Acciones eco y sustentabilidad','Monitoreo de sentimiento y reputación','Reportes y dashboards'],
      results: [{label:'ENGAGEMENT',num:'0,5% → 2,8%',sub:'sostenido'},{label:'COMUNIDAD',num:'1.600 → 12K',sub:'seguidores'},{label:'CONCURSOS',num:'+1.500',sub:'participantes'},{label:'COMENTARIOS',num:'+20K',sub:'recibidos durante la pandemia'}],
      note: '',
      subcases: [
        {
          id:'recetas',
          title:'#RecetasMetrogas — Pilar de comunidad',
          tag:'Comunidad · Contenido cotidiano',
          body:'<p class="cm-q"><strong>Contexto</strong></p><p>La cuenta atravesaba un momento de engagement y reputación negativos. Se necesitaba recuperar la cercanía con la comunidad a través de contenido útil, cotidiano y participativo.</p><p class="cm-q"><strong>Qué se hizo</strong></p><p>Se creó el pilar #RecetasMetrogas: contenido de cocina práctico y cercano, pensado para conectar con la vida diaria de los seguidores. Se complementó con concursos donde la comunidad participaba activamente, con gestión integral de dinámicas, comunicación, selección y entrega de premios.</p>',
          results:[{label:'ENGAGEMENT',num:'0,5% → 2,8%',sub:'sostenido'},{label:'CONCURSOS',num:'+1.500',sub:'participantes'},{label:'COMENTARIOS',num:'+20K',sub:'recibidos durante la pandemia'}]
        },
        {
          id:'eco',
          title:'Acciones Eco — Sustentabilidad y comunidad',
          tag:'Eco · Sustentabilidad',
          body:'<p><strong>Gestión de crisis durante los primeros 10 meses de pandemia.</strong></p><p>Se desarrollaron acciones editoriales y de comunidad asociadas a sustentabilidad: punto limpio, compostaje, reciclaje, energía y ecotips. El objetivo era posicionar a Metrogas como una marca comprometida con el medioambiente y generar conversación activa.</p>',
          results:[{label:'CRECIMIENTO',num:'1.600 → 12K',sub:'seguidores'},{label:'TEMÁTICAS',num:'Eco · Reciclaje · Energía · Compostaje',sub:''}]
        },
        {
          id:'metro-contenidos',
          title:'Contenidos · Campaña y comunidad',
          tag:'Contenidos · Concursos',
          body:'<p>Publicaciones de campaña, concursos y contenido de comunidad durante el período de gestión.</p>',
          results:[],
          reels:'<div class="cm-reels-section"><p class="cm-q"><strong>Contenidos · Metrogas</strong></p><div class="cm-reels-grid"><a href="https://www.instagram.com/p/CDucIIsjnZx/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/metrogas-1.jpg" alt="Post" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 4,5K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/p/CIgwcGuJBwf/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/metrogas-2.jpg" alt="Post" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 1,6K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/p/CKACXIjggFz/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/metrogas-3.jpg" alt="Post" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 196<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/tv/CAEMYNpnheU/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/metrogas-4.jpg" alt="Post" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 75<br><small>Interacciones totales</small></span></a></div></div>'
        }
      ]
    },


    automotriz: {
      tag: 'Industria Automotriz · Chile',
      title: 'Automotriz',
      titleSub: 'Toyota & Lexus — Ecosistema digital en la industria automotriz',
      heroLogos: ['assets/images/logos/toyota.png','assets/images/logos/lexus.png'],
      sub: 'Liderazgo del ecosistema digital automotriz en Chile: posicionamiento, campañas 360°, comunidad y alianzas estratégicas para dos marcas con identidades distintas.',
      role: ['Estrategia de Social Media','Estrategia de contenido','Campañas 360°','Influencer Marketing y alianzas','Community Management','Adaptación de campañas internacionales','Lanzamientos de nuevos modelos','Coordinación con agencias','KPIs y reporting'],
      results: [],
      note: '',
      subcases: [
        {
          id:'toyota-main',
          title:'Toyota — Comunidad, contenido y campañas',
          tag:'Toyota · Chile',
          logoImg:'assets/images/logos/toyota.png',
          color:'#CC0000',
          body:'<p class="cm-q"><strong>Contexto</strong></p><p>La comunidad Toyota Chile tenía un nivel de interacción muy bajo. El desafío era hacer que la cuenta fuera más cercana, participativa y relevante — sin perder el posicionamiento de marca.</p>',
          subcases2:[
            {title:'Influencer y alianzas estratégicas', body:'Embajadores de marca, deportistas y atletas que representaron la identidad de Toyota Chile. Coordinación de lives, alianzas editoriales y acciones Bosque Toyota como parte de la estrategia de construcción de marca.', results:[]},
            {title:'Dream Car Art Contest', body:'Acción dirigida a niños: debían dibujar un auto ecológico y participar por un premio. El proyecto logró activar la participación familiar y generó un contenido con alto volumen de interacción orgánica.', results:[]},
            {title:'Mujeres Toyota', body:'Iniciativa asociada al 8M para impulsar y visibilizar el movimiento femenino dentro del ecosistema de la marca.', results:[]},
            {title:'Coordinación para campañas internacionales', body:'Coordinación de campañas 360°, ideas para eventos y activaciones masivas asociadas a lanzamientos de nuevos vehículos en Chile.', results:[]},
            {title:'Adaptación local', body:'Adaptación y bajada local de campañas internacionales de Toyota para Chile, incluyendo iniciativas asociadas a Juegos Olímpicos y "Start Your Impossible".', results:[]},
            {title:'Contenido durante pandemia', body:'Desarrollo de contenidos asociados a bienestar, salud mental y actividades desde casa, adaptando la comunicación de la marca al contexto.', results:[]},
          ],
          reels:'<div class="cm-reels-section"><p class="cm-q"><strong>Contenidos · Toyota Chile</strong></p><div class="cm-reels-grid"><a href="https://www.instagram.com/p/CEFv9TwBdhW/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/toyota-5.jpg" alt="Post" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 298<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/p/CMNpD6rnWg_/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/toyota-6.jpg" alt="Post" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 210<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/p/CSu8qMPsHeO/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/toyota-2.jpg" alt="Post" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 203<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/p/CEJ7LwzAPNy/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/toyota-4.jpg" alt="Post" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 129<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/p/CTxxTevFDTL/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/toyota-concurso-nino.jpg" alt="Post" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 92<br><small>Interacciones totales</small></span></a></div></div>',
          results:[{label:'ENGAGEMENT',num:'0,2% → 3%',sub:'Rate sostenido · Toyota Chile'},{label:'Comunidad',num:'más activa',sub:'y participativa'}]
        },
        {
          id:'lexus-main',
          title:'Lexus — Marca premium, experiencias y creatividad',
          tag:'Lexus · Chile',
          logoImg:'assets/images/logos/lexus.png',
          color:'#0A0A0A',
          body:'<p class="cm-q"><strong>Contexto</strong></p><p>Gran parte de las campañas y materiales de Lexus llegaban desarrollados desde mercados internacionales. El trabajo consistía en realizar la bajada comunicacional y la adaptación estratégica al mercado chileno, manteniendo la identidad global y asegurando relevancia local.</p>',
          subcases2:[
            {title:'Lexus Forest', body:'Estrategia de contenidos asociada al proyecto de sustentabilidad y naturaleza de la marca.', results:[]},
            {title:'Lexus Creates — Perspectivas Culinarias', body:'Proyecto que conecta gastronomía, creatividad y diseño con el posicionamiento premium de Lexus. No es un proyecto de contenido culinario: es una forma de construir marca desde territorios culturales y experienciales que son afines a la audiencia de la marca.', results:[]},
            {title:'Adaptación local', body:'Bajada local de materiales y campañas globales: adaptación de mensajes, formatos y piezas al mercado chileno sin perder la identidad visual y de marca definida a nivel global.', reels:'<div class="cm-reels-section"><p class="cm-q"><strong>Contenidos · Lexus Chile</strong></p><div class="cm-reels-grid"><a href="https://www.instagram.com/p/CGIQ8O8j6Yj/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/lexus-2.jpg" alt="Lexus" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 50<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/p/CJzJ_AqHhB4/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/lexus-3.jpg" alt="Lexus" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 40<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/p/CJZOfZWAvoS/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/lexus-1.jpg" alt="Lexus" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 19<br><small>Interacciones totales</small></span></a></div></div>', results:[]},
          ],
          results:[]
        }
      ]
    },

    takis: {
      tag: 'Snacks & FMCG · Chile',
      title: 'Takis',
      titleSub: 'Construcción de marca y comunidad desde cero',
      sub: 'Takis llegaba a Chile sin presencia digital local. El trabajo fue construir una personalidad propia, disruptiva y cercana — y levantar una comunidad desde cero.',
      role: ['Estrategia de Social Media','Construcción de marca desde cero','Construcción de comunidad','Estrategia de contenido','Community Management','Concursos y activaciones','Filtros AR y formatos especiales','Acciones para reforzar personalidad y cercanía'],
      results: [{label:'SEGUIDORES',num:'+40K',sub:'crecimiento orgánico'},{label:'ENGAGEMENT',num:'6%',sub:'primeros 3 meses'}],
      note: '',
      subcases: [
        {
          id:'takis-story',
          title:'El desafío: construir una comunidad desde cero',
          tag:'Lanzamiento · Identidad · Comunidad',
          body:'<p class="cm-q"><strong>El problema</strong></p><p>Takis era una marca conocida en otros mercados, pero en Chile partía de cero. No había comunidad, no había tono de marca definido localmente, no había presencia digital.</p><p class="cm-q"><strong>La oportunidad</strong></p><p>El producto tiene una personalidad clara: intenso, disruptivo, joven. El trabajo era trasladar esa energía a los canales digitales y hacer que resonara con la audiencia chilena.</p><p class="cm-q"><strong>Qué se construyó</strong></p><p>Una estrategia de Social Media que combinó identidad visual fuerte, contenido de entretenimiento, concursos de participación, filtros de realidad aumentada y acciones pensadas para que la comunidad se apropiara de la marca — no solo la siguiera.</p>',
          results:[{label:'SEGUIDORES',num:'+40K',sub:'orgánicos'},{label:'ENGAGEMENT',num:'6%',sub:'primeros 3 meses'}],
          reels:'<div class="cm-reels-section"><p class="cm-q"><strong>Contenidos · Takis Chile</strong></p><div class="cm-reels-grid"><a href="https://www.instagram.com/p/B5uz5fqltZO/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/takis-1.jpg" alt="Post" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 18,7K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/p/B5ISoE8DMRb/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/takis-3.jpg" alt="Post" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 12,4K<br><small>Interacciones totales</small></span></a><a href="https://www.instagram.com/p/B3rlDgmAQBx/" target="_blank" rel="noopener" class="cm-reel-link"><img src="assets/images/reels/takis-2.jpg" alt="Post" class="cm-reel-img" loading="lazy"><span class="cm-reel-likes">❤ 7,8K<br><small>Interacciones totales</small></span></a></div></div>'
        }
      ]
    },

    beauty: {
      tag: 'Beauty & Retail · Chile + Perú',
      title: 'Beauty',
      titleSub: 'Sally Beauty · Bodyography · The Balm',
      heroLogos: ['assets/images/logos/sallybeauty.png','assets/images/logos/bodyography.png','assets/images/logos/thebalm.png'],
      sub: 'Ecosistema digital de beauty: Social Media, comunidad, contenido, Influencer Marketing y acciones comerciales para tres marcas con distintas personalidades, operando en Chile y Perú.',
      role: ['Social Media Strategy','Community Management','Estrategia de contenido','Influencer Marketing','Campañas Meta Ads','Acciones comerciales y eventos','Concursos y lives','Expansión regional Chile → Perú'],
      results: [{label:'COMUNIDAD',num:'13K → 64K',sub:'seguidores · Sally Beauty'},{label:'ENGAGEMENT',num:'1% → 2,6%',sub:'sostenido'},{label:'EXPANSIÓN',num:'Chile + Perú',sub:'operación regional'}],
      note: '',
      subcases: [
        {
          id:'comunidad',
          title:'Community Management — Gestión diaria de comunidad',
          tag:'Comunidad · Engagement diario',
          body:'<p>Gestión diaria de la comunidad con atención de más de 200 comentarios diarios: dudas sobre productos, precios, eventos, promociones y compras. Durante Venta Nocturna, la gestión era intensiva y funcionaba como soporte directo al proceso comercial.</p>',
          results:[{label:'COMENTARIOS',num:'+200',sub:'diarios gestionados'}]
        },
        {
          id:'halloween',
          title:'Halloween — Concurso de maquillaje',
          tag:'Concurso · UGC',
          body:'<p>Concurso donde la comunidad debía crear y subir contenidos de maquillaje temático. La dinámica combinaba participación orgánica con amplificación desde los canales de la marca.</p>',
          results:[{label:'PARTICIPANTES',num:'+200',sub:'en el concurso'}]
        },
        {
          id:'masterclass',
          title:'Masterclass — Alianzas con maquilladoras',
          tag:'Influencer · Masterclass',
          body:'<p>Alianzas con maquilladoras y creadoras de contenido para masterclasses que combinaban aprendizaje, entretenimiento y marca. El formato escaló significativamente la participación respecto a activaciones anteriores.</p>',
          results:[{label:'PARTICIPANTES',num:'+2.000',sub:'por edición'}]
        },
        {
          id:'buscando-influencer',
          title:'Buscando la Influencer Sally',
          tag:'Competencia · Creadores · Comunidad',
          body:'<p>Competencia entre creadoras: las participantes publicaban videos maquillándose, el contenido se amplificaba desde las redes de Sally Beauty y la comunidad votaba mediante interacción. Un formato que generó contenido auténtico y activó la comunidad de forma orgánica.</p>',
          results:[]
        },
        {
          id:'live-makeup',
          title:'Live Makeup — 5 ediciones',
          tag:'Lives · Contenido en vivo',
          body:'<p>Lives donde maquilladoras enseñaban técnicas en vivo. Formato que combinaba entretenimiento, educación y visibilidad de marca. Se realizaron 5 ediciones.</p>',
          results:[{label:'ENGAGEMENT',num:'1% → 2,6%',sub:'sostenido'}]
        },
        {
          id:'comercial',
          title:'Acciones comerciales y campañas',
          tag:'Comercial · Efemérides',
          body:'<p>El trabajo integraba objetivos de marca y comerciales. Se coordinaron campañas para:</p>',
          tags:['Día de la Madre','Día del Padre','Cyber Day','Venta Nocturna','Eventos especiales','Promociones comerciales'],
          results:[{label:'CRECIMIENTO',num:'13K → 64K',sub:'seguidores Sally Beauty'}]
        }
      ]
    },

    holding: {
      tag: 'Legal & Fintech · Experiencia actual',
      title: 'Legal & Fintech',
      titleSub: 'Segal Deudores · Cinco Inversiones · Informes Comerciales',
      heroLogos: ['assets/images/logos/segal-deudores.png','assets/images/logos/cinco-inversiones.png','assets/images/logos/informes-comerciales.png'],
      sub: 'Construcción integral de un ecosistema de marketing para un holding legal y fintech: estrategia de marca, Social Media, contenido, Influencer Marketing, prensa, inversión y tecnología — todo bajo una misma dirección.',
      role: ['Estrategia de marca desde cero','Posicionamiento y lineamientos de comunicación','Estrategia de Social Media y contenido','Planificación editorial y pilarización','Influencer Marketing','Planificación y proyección de inversión en medios','Supervisión de prensa y medios','Coordinación offline y online','Reporting estratégico cuant. y cualit.','Gestión de proveedores y stakeholders'],
      results: [],
      note: 'Este caso demuestra que el trabajo va más allá del Social Media: implica construir y liderar un ecosistema de marketing completo — desde la identidad de marca hasta la tecnología que permite tomar mejores decisiones.',
      subcases: [
        {
          id:'tres-marcas',
          title:'Construcción de las 3 marcas',
          tag:'Legal & Fintech · Estrategia integral',
          body:'<p class="cm-q"><strong>Segal Deudores</strong></p><p>Construcción y gestión del ecosistema digital de Segal Deudores: estrategia de marca, contenido, comunidad, paid media y reporting integral.</p><p class="cm-q"><strong>Cinco Inversiones</strong></p><p>Estrategia de Social Media y contenido para plataforma de inversiones: posicionamiento, educación financiera y construcción de comunidad.</p><p class="cm-q"><strong>Informes Comerciales</strong></p><p>Estrategia de contenido y Social Media orientada a generación de leads y conversión para el servicio de informes comerciales.</p>',
          results:[]
        },
        {
          id:'plataforma',
          title:'Plataforma integrada: Marketing + Data + IA',
          tag:'Tecnología · Data · IA integrada',
          body:'<p class="cm-q"><strong>Contexto</strong></p><p>Se identificó la necesidad de centralizar la información de distintas plataformas en un sistema que permitiera tomar decisiones de marketing en tiempo real, con análisis cuantitativo y cualitativo.</p><p class="cm-q"><strong>Qué se hizo</strong></p><p>Se desarrolló una plataforma web de inteligencia de marketing que integra datos de Meta, TikTok, LinkedIn y Google. El sistema visualiza rendimiento por canal, compara plataformas, identifica oportunidades y genera recomendaciones. La IA está integrada como capa de análisis: agiliza la lectura de datos y apoya la toma de decisiones — sin reemplazar el criterio estratégico.</p><div class="cm-photo-single" style="margin-top:16px"><p style="margin-bottom:8px;font-size:12px;color:#666;font-family:var(--f-mono);text-transform:uppercase;letter-spacing:.05em">Plataforma integrada · Marketing Segal</p><img src="assets/images/reels/holding-dashboard.jpg" alt="Plataforma Marketing Segal" class="cm-reel-img-wide" loading="lazy" style="border-radius:12px;border:1px solid rgba(0,0,0,0.1)"></div>',
          results:[{label:'PLATAFORMAS',num:'4',sub:'Meta · TikTok · LinkedIn · Google integradas'},{label:'IA',num:'Integrada',sub:'análisis y recomendaciones automáticas'},{label:'VISTAS',num:'Tiempo real',sub:'Meta Ads · Contenido · TikTok · LinkedIn'},{label:'ANÁLISIS',num:'Cuant. + Cualit.',sub:'en una sola vista'},{label:'IA',num:'Integrada',sub:'análisis y recomendaciones'}]
        }
      ]
    },

    chuckecheese: {
      tag: 'Entretenimiento familiar · Chile',
      title: 'Chuck E. Cheese',
      titleSub: 'Social Media y comunidad familiar',
      sub: 'Estrategia de Social Media y contenido para la marca de entretenimiento familiar en Chile.',
      role: ['Estrategia de Social Media','Planificación y creación de contenido','Community Management','Campañas orgánicas','Coordinación creativa','Análisis de KPIs'],
      results: [],
      note: 'Construcción de una voz de marca consistente y cercana para familias chilenas, generando contenido relevante y culturalmente adaptado al mercado local.',
      subcases: []
    }
  };


  /* ==================== MODAL ==================== */
  var modal = document.getElementById('caseModal');
  var lastFocused = null;

  function buildResultsGrid(results, container){
    container.innerHTML='';
    results.forEach(function(r){
      var d=document.createElement('div'); d.className='cm-result';
      // Support both {label,num,sub} and legacy {num,label}
      var hasLabel = r.label && r.sub !== undefined;
      if(hasLabel){
        var lbl=document.createElement('span'); lbl.className='cm-result__concept'; lbl.textContent=r.label;
        var n=document.createElement('span'); n.className='cm-result__num'; n.textContent=r.num;
        var s=document.createElement('span'); s.className='cm-result__sub'; s.textContent=r.sub;
        d.appendChild(lbl); d.appendChild(n); if(r.sub) d.appendChild(s);
      } else {
        var n2=document.createElement('span'); n2.className='cm-result__num'; n2.textContent=r.num;
        var l2=document.createElement('span'); l2.className='cm-result__sub'; l2.textContent=r.label;
        d.appendChild(n2); if(r.label) d.appendChild(l2);
      }
      container.appendChild(d);
    });
  }

  function buildSubcase(sc, bc){
    var wrap=document.createElement('div'); wrap.className='cm-subcase';
    var btn=document.createElement('button'); btn.className='cm-subcase__trigger';
    var logoHtml = sc.logo ? '<img src="'+sc.logo+'" class="cm-subcase-header-logo" alt="">' : '';
    btn.innerHTML='<span class="cm-subcase__tag">'+sc.tag+'</span><span class="cm-subcase__title">'+sc.title+'</span>'+logoHtml+'<svg width="18" height="18" class="cm-subcase__chevron"><use href="#ic-arrow-down"/></svg>';
    var body=document.createElement('div'); body.className='cm-subcase__body';
    var inner=document.createElement('div'); inner.className='cm-subcase__inner';
    if(sc.body) inner.innerHTML=sc.body;
    if(sc.tags && sc.tags.length){
      var tlist=document.createElement('ul'); tlist.className='cm-tags cm-tags--small';
      sc.tags.forEach(function(t){ var li=document.createElement('li'); li.textContent=t; tlist.appendChild(li); });
      inner.appendChild(tlist);
    }
    if(sc.results && sc.results.length){
      var rband=document.createElement('div'); rband.className='cm-subcase__results';
      if(bc) rband.style.background=bc.hero;
      sc.results.forEach(function(r){
        var d=document.createElement('div'); d.className='cm-result';
        var hasLabel2 = r.label && r.sub !== undefined;
        if(hasLabel2){
          var ll=document.createElement('span'); ll.className='cm-result__concept'; ll.textContent=r.label;
          var nn=document.createElement('span'); nn.className='cm-result__num'; nn.textContent=r.num;
          var ss=document.createElement('span'); ss.className='cm-result__sub'; ss.textContent=r.sub;
          d.appendChild(ll); d.appendChild(nn); if(r.sub) d.appendChild(ss);
        } else {
          var nn2=document.createElement('span'); nn2.className='cm-result__num'; nn2.textContent=r.num;
          var ll2=document.createElement('span'); ll2.className='cm-result__sub'; ll2.textContent=r.label;
          d.appendChild(nn2); if(r.label) d.appendChild(ll2);
        }
        rband.appendChild(d);
      });
      inner.appendChild(rband);
    }
    // Nested sub-subcases (e.g. Toyota, Lexus projects inside automotriz)
    if(sc.subcases2 && sc.subcases2.length){
      sc.subcases2.forEach(function(s2){
        var s2wrap=document.createElement('div'); s2wrap.className='cm-subcase2';
        var s2h=document.createElement('h4'); s2h.className='cm-subcase2__title'; s2h.textContent=s2.title;
        var s2p=document.createElement('p'); s2p.textContent=s2.body;
        s2wrap.appendChild(s2h); s2wrap.appendChild(s2p);
        if(s2.results && s2.results.length){
          var s2r=document.createElement('div'); s2r.className='cm-subcase__results cm-subcase__results--small';
          if(bc) s2r.style.background=bc.hero;
          s2.results.forEach(function(r){
            var d=document.createElement('div'); d.className='cm-result';
            var n=document.createElement('span'); n.className='cm-result__num'; n.textContent=r.num;
            var l=document.createElement('span'); l.className='cm-result__sub'; l.textContent=r.label;
            d.appendChild(n); d.appendChild(l); s2r.appendChild(d);
          });
          s2wrap.appendChild(s2r);
        }
        inner.appendChild(s2wrap);
      });
    }
    // Reels (inline HTML blocks)
    if(sc.reels){
      var rdiv=document.createElement('div');
      rdiv.innerHTML=sc.reels;
      inner.appendChild(rdiv);
    }
    // Toyota reels
    if(sc.reelsToyota){
      var rtdiv=document.createElement('div');
      rtdiv.innerHTML=sc.reelsToyota;
      inner.appendChild(rtdiv);
    }
    // Influencers note
    if(sc.influencers){
      var infnote=document.createElement('p'); infnote.className='cm-influencers-note';
      infnote.innerHTML='<strong>Influencers & Alianzas:</strong> '+sc.influencers;
      inner.appendChild(infnote);
    }
    // Photos placeholder
    if(sc.photosLabel){
      var pslot=document.createElement('div'); pslot.className='cm-photo-slot';
      var pico=document.createElement('div'); pico.className='cm-photo-slot__ico';
      pico.innerHTML='<svg width="20" height="20"><use href="#ic-camera"/></svg>';
      var ptxt=document.createElement('span'); ptxt.textContent=sc.photosLabel;
      pslot.appendChild(pico); pslot.appendChild(ptxt);
      inner.appendChild(pslot);
    }
    body.appendChild(inner);
    btn.addEventListener('click', function(){
      var isOpen=wrap.classList.contains('is-open');
      wrap.closest('.cm-subcases').querySelectorAll('.cm-subcase').forEach(function(el){ el.classList.remove('is-open'); el.querySelector('.cm-subcase__body').style.maxHeight='0'; });
      if(!isOpen){ wrap.classList.add('is-open'); body.style.maxHeight=inner.scrollHeight+80+'px'; }
    });
    wrap.appendChild(btn); wrap.appendChild(body);
    body.style.maxHeight='0';
    return wrap;
  }

  function applyBrandColor(key){
    var bc = BRAND_COLORS[key]||{hero:'#1F4ED8',heroText:'#fff',type:'blue'};
    var hero = document.getElementById('cmHero');
    hero.style.background = bc.hero;
    hero.style.color = bc.heroText||'#fff';
    var tag = document.getElementById('cmTag');
    if(bc.type==='yellow'){ tag.style.color=bc.accent||'#F5C84C'; hero.style.color=bc.heroText||'#14141A'; }
    else { tag.style.color=bc.accent||(bc.heroText==='#fff'?'rgba(255,255,255,0.7)':'#1F4ED8'); }
    return bc;
  }

  function openModal(key){
    var data=CASES[key];
    if(!data||!modal) return;
    lastFocused=document.activeElement;

    // Brand colors
    var bc = applyBrandColor(key);

    // Hero - remove class variants, use inline style
    var hero=document.getElementById('cmHero');
    hero.className='cm-hero';

    // Title + subtitle
    document.getElementById('cmTag').textContent=data.tag;
    var titleEl=document.getElementById('cmHeroTitle');
    titleEl.textContent=data.title;
    var subtitleEl=document.getElementById('cmHeroTitleSub');
    if(subtitleEl){ subtitleEl.textContent=data.titleSub||''; subtitleEl.style.display=data.titleSub?'':'none'; }
    // Hero logos row
    var heroLogosEl=document.getElementById('cmHeroLogos');
    if(heroLogosEl){
      heroLogosEl.innerHTML='';
      if(data.heroLogos && data.heroLogos.length){
        heroLogosEl.style.display='flex';
        data.heroLogos.forEach(function(src){
          var img=document.createElement('img'); img.src=src; img.className='cm-hero-logo';
          heroLogosEl.appendChild(img);
        });
      } else { heroLogosEl.style.display='none'; }
    }

    document.getElementById('cmHeroSub').textContent=data.sub;

    // Role tags — editorial, no bullets
    var roleTags=document.getElementById('cmRoleTags');
    roleTags.innerHTML='';
    data.role.forEach(function(r){ var li=document.createElement('li'); li.textContent=r; roleTags.appendChild(li); });

    // Results band
    var resultsEl=document.getElementById('cmResults');
    var resultsGrid=document.getElementById('cmResultsGrid');
    var noteEl=document.getElementById('cmNote');
    if(data.results && data.results.length){
      resultsEl.style.display='';
      // Apply brand color to results band
      resultsEl.style.background=bc.hero;
      buildResultsGrid(data.results, resultsGrid);
    } else {
      resultsEl.style.display='none';
    }
    if(noteEl){
      if(data.note){ noteEl.style.display=''; document.getElementById('cmNoteText').textContent=data.note; }
      else { noteEl.style.display='none'; }
    }

    // Subcases
    var subcasesEl=document.getElementById('cmSubcases');
    subcasesEl.innerHTML='';
    if(data.subcases && data.subcases.length){
      var h=document.createElement('h3'); h.className='cm-subcases__title'; h.textContent='Proyectos';
      subcasesEl.appendChild(h);
      data.subcases.forEach(function(sc){ subcasesEl.appendChild(buildSubcase(sc, bc)); });
    }

    // Apply brand class for color theming
    var panel=modal.querySelector('.case-modal__panel');
    panel.className='case-modal__panel'; // reset
    if(key==='takis') panel.classList.add('cm-modal-takis');
    if(key==='beauty' || key==='sallybeauty') panel.classList.add('cm-modal-beauty');
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    document.getElementById('caseModalScroll').scrollTop=0;
    modal.querySelector('.case-modal__close').focus();
  }

  function closeModal(){
    if(!modal) return;
    modal.classList.remove('is-open'); modal.setAttribute('aria-hidden','true');
    document.body.style.overflow='';
    if(lastFocused) lastFocused.focus();
  }

  // ---- Sector tiles ----
  var activeSector = null;
  document.querySelectorAll('.sector-tile').forEach(function(tile){
    tile.addEventListener('click', function(){
      var sector = tile.getAttribute('data-sector');

      // Automotriz + Beauty + Holding open modal directly
      if(sector === 'automotriz' || sector === 'beauty' || sector === 'holding'){
        openModal(sector);
        return;
      }

      // Masivo: show sub-brand picker
      if(sector === 'masivo'){
        var sub = document.getElementById('subMasivo');
        if(!sub) return;
        if(activeSector === 'masivo'){
          sub.style.display = 'none';
          activeSector = null;
          tile.classList.remove('is-active');
        } else {
          // close others
          document.querySelectorAll('.sector-sub').forEach(function(s){ s.style.display='none'; });
          document.querySelectorAll('.sector-tile').forEach(function(t){ t.classList.remove('is-active'); });
          sub.style.display = '';
          activeSector = 'masivo';
          tile.classList.add('is-active');
          sub.scrollIntoView({behavior:'smooth', block:'nearest'});
        }
      }
    });
  });

  // Brand orb buttons inside sub-pickers
  document.querySelectorAll('.brand-orb-btn[data-case]').forEach(function(btn){
    btn.addEventListener('click', function(){
      openModal(btn.getAttribute('data-case'));
    });
  });

  document.querySelectorAll('.logo-item[data-case]').forEach(function(item){
    item.addEventListener('click', function(){ openModal(item.getAttribute('data-case')); });
    item.setAttribute('tabindex','0'); item.setAttribute('role','button');
    item.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openModal(item.getAttribute('data-case')); } });
  });
  if(modal){
    modal.querySelectorAll('[data-close]').forEach(function(el){ el.addEventListener('click', closeModal); });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape'&&modal.classList.contains('is-open')) closeModal(); });
  }

})();
