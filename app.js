const assistent = document.querySelector('#app');
const respostesBasiques = [['s', 'Sí'], ['n', 'No'], ['u', 'Sense comprovar']];
let respostes = {};
const historialAssistent = [];

function reinicia() {
  respostes = {};
  historialAssistent.length = 0;
  portadaVisual();
}

function portadaVisual() {
  assistent.replaceChildren(encapcalament('Què necessites consultar?'));
  const intro=element('p','Assistència en servei · Identifica el vehicle i comprova les possibles infraccions.'); assistent.append(intro);
  const hero=element('div'); hero.className='portada-control';
  hero.append(element('h3','Inicia una intervenció'),element('p','Control guiat, pas a pas, amb ajudes visuals.'),boto('INICIA EL CONTROL →',()=>{desaPas();iniciVisual();})); assistent.append(hero);
  const eines=element('div'); eines.className='portada-eines';
  for(const [nom,id,desc] of [['Cercador d’infraccions','cercador','Articles, imports i codificats'],['Consulta operativa','consulta-operativa','Resol dubtes durant el servei'],['Guia i normativa','documentacio','Documents i fonts oficials'],['Identificació del vehicle','visual','Marca o característiques']]) {
    const b=boto(nom,()=>{if(id==='visual'){desaPas();iniciVisual();}else mostraEina(id);}); b.append(element('small',desc)); eines.append(b);
  } assistent.append(eines);
}

function iniciVisual() {
  assistent.replaceChildren(encapcalament('Com vols identificar el vehicle?'));
  const opcions=element('div'); opcions.className='portada-eines';
  for(const [nom,desc,accio] of [['Cerca per marca','Models i versions certificats per la DGT',cercaMarcaControl],['Identificació per característiques','Pedals, seient, velocitat i massa',identificaTecnicament]]) {
    const b=boto(nom,()=>{desaPas();accio();}); b.append(element('small',desc)); opcions.append(b);
  }
  assistent.append(opcions); afegeixReinici();
}
function cercaMarcaControl() {
  assistent.replaceChildren(encapcalament('Cerca de VMP certificats'),element('p','Selecciona la marca. Es mostraran tots els models i versions del llistat DGT disponible (29/11/2026).'));
  const entrada=element('input'); entrada.type='search'; entrada.placeholder='Escriu la marca…'; entrada.setAttribute('aria-label','Marca del vehicle');
  const llista=element('div'); llista.className='llista-models';
  const marques=[...new Set(certificatsDgt.map(f=>f[0]))].sort((a,b)=>a.localeCompare(b,'ca'));
  function distancia(a,b){let v=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let p=v[0];v[0]=i;for(let j=1;j<=b.length;j++){let t=v[j];v[j]=Math.min(v[j]+1,v[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t;}}return v[b.length];}
  function mostra(){const q=normalitza(entrada.value);let matches=marques.filter(m=>normalitza(m).includes(q));if(!matches.length&&q.length>=3)matches=marques.filter(m=>distancia(normalitza(m),q)<=2);llista.replaceChildren(...matches.map(m=>boto(m,()=>{desaPas();mostraModelsMarca(m);})));if(!matches.length)llista.append(element('p','No hi ha coincidències. Prova una altra grafia.'));}
  entrada.addEventListener('input',mostra); assistent.append(entrada,llista,boto('No trobo la marca · Identificació tècnica',()=>{desaPas();identificaTecnicament();})); mostra(); afegeixReinici();
}
function mostraModelsMarca(marca) {
  assistent.replaceChildren(encapcalament('Models de '+marca),element('p','Selecciona la versió exacta i contrasta el certificat amb el vehicle.'));
  const llista=element('div');llista.className='llista-models';
  for(const fila of certificatsDgt.filter(f=>f[0]===marca)){const b=boto(fila[1],()=>{desaPas();confirmaModel(fila);});b.append(element('small','Certificat '+fila[2]+' · '+fila[3]));llista.append(b);}
  assistent.append(llista,boto('No trobo el model · Identificació tècnica',()=>{desaPas();identificaTecnicament();}));afegeixReinici();
}
function confirmaModel(fila){
  pregunta('modelConfirmat','Coincideixen el model, la versió i el certificat amb el vehicle?',{
    s:()=>pregunta('manipulacio','Hi ha indicis de manipulació que afectin la classificació?',{s:identificaTecnicament,n:()=>{respostes.vmp='s';respostes.certificat='s';massa();},u:identificaTecnicament},'Comprova el limitador de velocitat, el motor i les modificacions estructurals.'),
    n:identificaTecnicament,u:identificaTecnicament
  },fila.join(' · ')+' — El llistat no acredita la inscripció individual ni l’assegurança.');
}
function identificaTecnicament(){
  pregunta('pedals','Té pedals funcionals?',{s:comprovaEpac,n:comprovaSeient,u:()=>classificacioPendent('si té pedals funcionals')},'Comprova si els pedals permeten propulsar el vehicle.');
}
function comprovaSeient(){
  pregunta('seient','Té seient?',{s:()=>pregunta('autoequilibri','És autoequilibrat?',{s:comprovaPropulsio,n:()=>{respostes.vmp='n';verificaReglament();},u:()=>classificacioPendent('si és autoequilibrat')},'Un vehicle autoequilibrat manté activament l’equilibri mitjançant sensors i el control electrònic dels motors. Exemples: Segway, hoverboard o monocicle elèctric autoequilibrat. Un patinet convencional amb seient i dues rodes en línia no disposa habitualment d’aquest sistema. Comprova la fitxa tècnica o el manual del fabricant: ha d’indicar un sistema d’autoequilibri (self-balancing). No ho dedueixis només de l’aspecte, ni facis proves de conducció. Si no ho pots acreditar, selecciona Sense comprovar.'),n:comprovaPropulsio,u:()=>classificacioPendent('si té seient')});
}
function comprovaPropulsio(){
  pregunta('electric','La propulsió és exclusivament elèctrica?',{s:()=>pregunta('places','Està dissenyat per a una sola plaça?',{s:comprovaRang,n:()=>{respostes.vmp='n';verificaReglament();},u:()=>classificacioPendent('el nombre de places')}),n:()=>{respostes.vmp='n';verificaReglament();},u:()=>classificacioPendent('el tipus de propulsió')});
}
function comprovaRang(){
  pregunta('rang','Quina velocitat màxima de disseny té?',v=>{if(v==='u'){classificacioPendent('la velocitat de disseny');return;}if(v==='baix'||v==='alt'){respostes.vmp='n';verificaReglament();return;}identificaVmp();},'Contrasta la documentació del fabricant i les modificacions acreditades.',[['baix','Inferior a 6 km/h'],['lent','De 6 a 14 km/h'],['mitja','Més de 14 i fins a 25 km/h'],['alt','Superior a 25 km/h'],['u','Desconeguda']]);
}

function dibuixVehicle(tipus) {
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 240 130'); svg.setAttribute('aria-hidden','true'); svg.classList.add('vehicle-dibuix');
  const bici=tipus==='bici', gran=tipus==='gran', seient=tipus==='seient';
  svg.innerHTML='<g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="48" cy="99" r="'+(bici?27:gran?20:15)+'"/><circle cx="191" cy="99" r="'+(bici?27:gran?20:15)+'"/>'+ (bici?'<path d="M48 99 L90 48 L125 99 L48 99 M90 48 L166 48 L125 99 L191 99 L166 48 L157 29 L178 29 M77 44 H102"/><rect x="108" y="58" width="37" height="12" rx="4" transform="rotate(32 108 58)"/>':'<path d="M48 99 L65 87 H166 L191 99 L170 26 H195 M170 26 L164 15 H185"/><path stroke-width="'+(gran?12:7)+'" d="M65 87 H166"/>'+(seient?'<path d="M104 87 V51 H76 M76 48 H119" stroke-width="9"/>':''))+'</g>'; return svg;
}
function ajudaVisual(clau) {
  const dades={
    vmp:['Identifica les característiques','Una plaça, motor elèctric, velocitat de disseny i tipus de seient. Contrasta la fitxa del fabricant.','patinet'],
    massa:['On trobar la massa','ATEX → Massa servei (kg) (G). Si no hi ha dada o és zero, consulta documentació fiable del fabricant.','massa'],
    velocitat:['On trobar la velocitat','Consulta la fitxa tècnica o la documentació del fabricant. El velocímetre o pantalla del vehicle pot aportar indicis, però la velocitat indicada no acredita per si sola la velocitat màxima de disseny.','velocitat'],
    rapidesa:['On trobar la velocitat','Consulta la documentació del fabricant. El velocímetre pot aportar indicis, però no acredita per si sol la velocitat màxima de disseny.','velocitat'],
    certificat:['Com comprovar el certificat','Contrasta marca, model, versió i número de certificat al llistat DGT.','certificat'],
    placa:['On buscar la placa','Revisa bastidor i plataforma. La ubicació varia segons el fabricant. Contrasta el número de sèrie i certificat.','placa'],
    etiqueta:['Com identificar l’etiqueta','Comprova l’etiqueta M vinculada al registre. No és la placa del fabricant.','etiqueta'],
    registre:['Com comprovar el registre','Consulta el Registre Nacional de Vehicles mitjançant els sistemes habilitats.','registre'],
    asseguranca:['Com comprovar l’assegurança','Consulta les bases habilitades i contrasta la pòlissa i la vigència si escau.','asseguranca'],
    antic:['Com acreditar la data','Consulta factura o documentació fiable de comercialització; no confonguis fabricació amb comercialització.','data'],
    termini:['Data de la intervenció','Comprova si és el 23/01/2027 o posterior.','data'],
    matricula:['Com comprovar la matriculació','Contrasta matrícula, documentació i registre.','registre']
  };
  if(!dades[clau])return null;
  const [titol,info,tipus]=dades[clau], bloc=element('aside'); bloc.className='ajuda-visual';
  bloc.append(element('h3',titol));
  if(!['patinet','velocitat'].includes(tipus)) {const esquema=element('div'); esquema.className='esquema-dada'; esquema.append(element('small','ESQUEMA ORIENTATIU · NO OFICIAL'),element('strong',({massa:'Massa servei (kg) (G)',velocitat:'Velocitat màxima de disseny',certificat:'Marca · Model · Núm. certificat',placa:'Marca · Model · Núm. sèrie · Certificat',etiqueta:'Etiqueta identificativa M',registre:'Registre Nacional de Vehicles',asseguranca:'Pòlissa · Vigència',data:'Data acreditada'})[tipus]));bloc.append(esquema);}
  if(['placa','etiqueta','certificat'].includes(clau)){
    const etiqueta=clau==='etiqueta';
    const img=element('img');img.src='https://www.boe.es/datos/imagenes/disp/2026/27/2140_16574430_'+(etiqueta?'2':'5')+'.png';img.alt=etiqueta?'Mostra oficial de l’etiqueta M':'Model oficial de placa de marcatge';img.style.cssText='display:block;max-width:100%;max-height:240px;object-fit:contain;margin:12px auto;background:white;border-radius:8px';
    const font=element('a','Font: BOE · RD 52/2026 (mostra oficial)');font.href='https://www.boe.es/eli/es/rd/2026/01/28/52';font.target='_blank';font.rel='noopener';
    bloc.replaceChildren(element('h3',titol),img,font);
    img.addEventListener('error',()=>{img.hidden=true;});
  }
  bloc.append(element('p',info));return bloc;
}

function comprovaEpac() {
  pregunta('epac', 'És una bicicleta de pedaleig assistit (EPAC)?', {
    s: () => resultat('Bicicleta EPAC', [], ['La bicicleta EPAC queda fora dels quatre grups d’aquest assistent. Consulteu el cercador per a infraccions de circulació aplicables a bicicletes.']),
    n: comprovaSeient,
    u: () => classificacioPendent('si compleix els requisits d’una bicicleta EPAC')
  }, 'Fins a 250 W nominals continus. L’assistència disminueix progressivament i es talla abans d’arribar a 25 km/h o quan es deixa de pedalejar.');
}

function pregunta(clau, titol, seguent, ajuda, opcions = respostesBasiques) {
  const haviaFocus = assistent.contains(document.activeElement);
  assistent.replaceChildren(encapcalament(titol));
  if (ajuda) assistent.append(element('p', ajuda));
  const visual=['asseguranca','massa','vmp','matricula','registre'].includes(clau)?null:ajudaVisual(clau); if(visual) assistent.append(visual);
  const pas=element('p','COMPROVACIÓ '+(historialAssistent.length+1)); pas.className='pas-visual'; assistent.prepend(pas);
  for (const [valor, etiqueta] of opcions) {
    const resposta=boto(etiqueta, () => {
      for(const b of assistent.querySelectorAll('.resposta-visual')){const triat=b===resposta;b.classList.toggle('resposta-triada',triat);b.setAttribute('aria-pressed',String(triat));}
      desaPas();
      respostes[clau] = valor;
      if (typeof seguent === 'function') seguent(valor);
      else seguent[valor]();
    }); resposta.classList.add('resposta-visual'); resposta.dataset.valor=valor; resposta.setAttribute('aria-pressed','false'); assistent.append(resposta);
  }
  afegeixReinici();
  if (haviaFocus) assistent.querySelector('h2')?.focus();
}

function identificaVmp() {
  pregunta('vmp', 'Compleix la definició de VMP?', {
    s: massa,
    n: verificaReglament,
    u: () => classificacioPendent('si compleix la definició de VMP')
  }, 'Una plaça, propulsió exclusivament elèctrica i velocitat de disseny de 6 a 25 km/h. Només pot dur seient si és autoequilibrat. Comproveu les exclusions.');
}

function verificaReglament() {
  pregunta('ue', 'Està inclòs en el Reglament (UE) 168/2013?', {
    s: matriculable,
    n: () => pregunta('rapidesa', 'Supera els 25 km/h per fabricació?', {
      s: () => grup(3, true),
      n: massa,
      u: () => classificacioPendent('si supera els 25 km/h per construcció')
    }),
    u: () => classificacioPendent('si el vehicle està inclòs en el Reglament (UE) 168/2013')
  }, 'Consulteu les exclusions de l’art. 2.2 i els criteris de classificació de l’annex I.');
  const criteris = element('details');
  criteris.className = 'criteri';
  criteris.append(
    element('summary', 'Com comprovar el Reglament (UE) 168/2013'),
    element('p', 'En queden exclosos, entre d’altres, els vehicles autoequilibrats, els que no tenen plaça de seient i les bicicletes EPAC que compleixen els requisits de l’art. 2.2.h.'),
    element('p', 'Es pren com a referència el punt R del seient del conductor. Si queda a 540 mm o menys (L1e, L3e i L4e), o a 400 mm o menys (L2e, L5e, L6e i L7e), el vehicle en queda exclòs. Superar el llindar només descarta aquesta exclusió.'),
    element('p', 'Verifiqueu la categoria i l’homologació amb la fitxa tècnica o el certificat de conformitat (CoC), si es disposa d’algun d’aquests documents.')
  );
  assistent.insertBefore(criteris, assistent.querySelector('button'));
  const guia=element('section');guia.className='ajuda-visual';
  guia.append(element('h3','Referència visual de vehicles'));
  const graella=element('div');graella.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px';
  const exemples=[
    ['Joguina / patinet infantil','Fora del Reglament si és una joguina o no té motor.','Kids scooter.webp','Eimanam · CC0'],
    ['VMP','Exclòs si compleix la definició de VMP.','Elektrische-tretroller.jpg','Ubahnverleih · CC0'],
    ['Bicicleta EPAC','Exclosa: assistència al pedaleig, fins a 250 W i tall abans de 25 km/h.',null,null],
    ['Cicle de motor L1e-A','Inclòs si compleix els criteris de la categoria: assistència al pedaleig, fins a 25 km/h i fins a 1 kW.',null,null],
    ['Ciclomotor L1e-B','Inclòs si compleix els criteris de la categoria.','Moscow, Soco TC 1.9kW electric moped June 2022.jpg','Retired electrician · CC0'],
    ['Sense cobertura legal','Si no compleix la definició de VMP ni disposa de cobertura legal per circular. No es determina per l’aspecte.',null,null]
  ];
  const ambSeient=respostes.seient==='s';
  const senseSeient=respostes.seient==='n';
  const visibles=exemples.filter(([nom])=>ambSeient?!['Joguina / patinet infantil','VMP'].includes(nom):senseSeient?!['Bicicleta EPAC','Cicle de motor L1e-A','Ciclomotor L1e-B'].includes(nom):true);
  if(ambSeient)guia.append(element('p','Has indicat que el vehicle té seient. Es mostren referències compatibles amb aquesta resposta. Comprova les exclusions i el punt R: tenir seient no implica estar inclòs en el Reglament.'));
  if(senseSeient)guia.append(element('p','Has indicat que el vehicle no té seient. L’article 2.2.j exclou els vehicles sense cap plaça de seient.'));
  graella.style.gridTemplateColumns='repeat(2,minmax(0,1fr))';
  for(const [nom,desc,fitxer,credit] of visibles){
    const fitxa=element('div');fitxa.style.cssText='border:1px solid #aab8c5;border-radius:10px;padding:10px';
    fitxa.append(element('strong',nom));
    if(fitxer){const img=element('img');img.src='https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(fitxer)+'?width=320';img.alt=nom+' — exemple orientatiu';img.style.cssText='width:100%;height:125px;object-fit:contain;display:block;margin:8px 0';img.addEventListener('error',()=>{img.hidden=true;});const font=element('a',credit);font.href='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(fitxer);font.target='_blank';font.rel='noopener';fitxa.append(img,font);}
    fitxa.append(element('p',desc));graella.append(fitxa);
  }
  guia.append(graella,element('p','Exemples orientatius inspirats en l’esquema de la Universitat de La Rioja. Les fotografies no acrediten la categoria ni l’homologació. Hi ha altres categories L i exclusions de l’article 2.2.'));
  assistent.insertBefore(guia,criteris);

}

function massa() {
  const vmp = respostes.vmp === 's';
  pregunta('massa', 'La massa en ordre de marxa supera els 25 kg?', {
    s: () => vmp && ['lent','mitja'].includes(respostes.rang) ? grup(respostes.rang==='mitja'?2:1,respostes.rang==='mitja') : pregunta('velocitat', 'La velocitat de fabricació supera els 14 km/h?', {
      s: () => grup(vmp ? 2 : 3, true),
      n: () => grup(vmp ? 1 : 3, false),
      u: () => classificacioPendent('si la velocitat de fabricació supera els 14 km/h')
    }),
    n: () => grup(vmp ? 1 : 3, false),
    u: () => classificacioPendent('si la massa en ordre de marxa supera els 25 kg')
  });
}

function grup(numero, motor) {
  respostes.grup = numero;
  if(numero!==3){documents(0);return;}
  pregunta('asseguranca', 'Té l’assegurança obligatòria en vigor?', () => {
    if (numero === 3) {
      const fets = ['Autorització de circulació · vehicle no matriculable'];
      if (motor && respostes.asseguranca === 'n') fets.push('Assegurança del vehicle considerat de motor');
      resultat('Grup 3 · No matriculable', fets, [
        'Comproveu la manca d’autorització de circulació.',
        'Segons el Comunicat SCT 7/2026, en aquest grup no escau denunciar la manca de permís de conducció ni l’incompliment dels requisits tècnics.',
        motiuAsseguranca(respostes, motor)
      ]);
    } else documents(0);
  });
}

const passosDocumentals = [
  ['registre', 'Està inscrit al Registre Nacional de Vehicles?'],
  ['certificat', 'El VMP està certificat?'],
  ['antic', 'Es va comercialitzar abans del 22/01/2024?'],
  ['termini', 'La data de la intervenció és el 23/01/2027 o posterior?'],
  ['placa', 'Disposa de la placa de marcatge del fabricant?'],
  ['etiqueta', 'Exhibeix l’etiqueta identificativa M?'],
  ['asseguranca', 'Té l’assegurança obligatòria en vigor?'],
  ['tecnica', 'Comproveu altres infraccions tècniques', [
    ['0', 'Cap incompliment'], ['lleu', 'Lleu acreditat'], ['greu', 'Greu acreditat'], ['molt greu', 'Molt greu acreditat'], ['u', 'Sense comprovar']
  ]]
];

function documents(index) {
  if (index === passosDocumentals.length) {
    resultatDocumental();
    return;
  }
  const [clau, titol, opcions] = passosDocumentals[index];
  if ((clau==='certificat'||clau==='antic'||clau==='termini') && respostes.certificat==='s') { documents(index+1); return; }
  if (clau==='asseguranca' && respostes.grup===1 && !['certificat','registre','etiqueta'].every(k=>respostes[k]==='s')) {delete respostes.asseguranca;documents(index+1);return;}
  if (clau==='etiqueta' && respostes.registre==='n') {delete respostes.etiqueta;documents(index+1);return;}
  if (clau === 'tecnica') { seleccionaDefectes(); return; }
  pregunta(clau, titol, () => documents(index + 1), clau==='registre'?'Consulta ATEX o el certificat d’inscripció de la DGT i contrasta el número de sèrie. Si porta etiqueta M, verifica que correspon al vehicle. No portar l’etiqueta M no significa que no estigui inscrit. Si no ho pots acreditar, selecciona Sense comprovar.':clau==='certificat'?'Contrasta marca, model, versió i certificat. No trobar el model al llistat no acredita la manca de certificació: comprova si hi ha certificació individual.':'', opcions);
  if (clau === 'certificat') {
    const cercaDgt = boto('Cerca el model a la DGT', () => obreCercaDgt(cercaDgt));
    assistent.insertBefore(cercaDgt, assistent.querySelector('hr'));
  }
  if (clau === 'tecnica') {
    assistent.insertBefore(guiaInfraccionsTecniques(), assistent.querySelector('button'));
  }
}

function seleccionaDefectes() {
  assistent.replaceChildren(encapcalament('Altres infraccions tècniques'));
  assistent.append(element('p','Marqueu només els defectes acreditats. Si no heu completat la inspecció, indiqueu-ho.'));
  const defectes = [
    ['lleu','Manca de dispositiu sonor'], ['lleu','Manca de sistema d’estabilització d’estacionament'],
    ['greu','Rodes desgastades'], ['greu','Sistema d’il·luminació absent o avariat'],
    ['molt greu','Manipulació del control de velocitat'], ['molt greu','Frens que no funcionen'],
    ['molt greu','Modificació estructural amb afectació greu de la seguretat viària']
  ];
  const controls = defectes.map(([nivell, fet]) => {
    const label = element('label'); label.style.display = 'block';
    const input = element('input'); input.type = 'checkbox'; input.checked = (respostes.defectes || []).some(d => d[1] === fet);
    label.append(input, document.createTextNode(' ' + fet + ' · ' + nivell)); assistent.append(label);
    return {input,nivell,fet};
  });
  const pendent = element('input'); pendent.type = 'checkbox'; pendent.checked = respostes.tecnica === 'u';
  const label = element('label'); label.style.display = 'block'; label.append(pendent,document.createTextNode(' Inspecció incompleta o altres defectes pendents de valorar')); assistent.append(label);
  assistent.append(guiaInfraccionsTecniques(), boto('Continua', () => {
    desaPas();
    respostes.defectes = controls.filter(c => c.input.checked).map(c => [c.nivell,c.fet]);
    respostes.tecnica = pendent.checked ? 'u' : '0';
    resultatDocumental();
  }));
  afegeixReinici();
}

function guiaInfraccionsTecniques() {
  const exemples = [
    ['lleu', 'Manca de dispositiu sonor o de pota de cabra.'],
    ['greu', 'Sistema d’enllumenat absent o avariat, o rodes que incompleixen els requisits.'],
    ['molt greu', 'Manipulació per augmentar la velocitat o modificació estructural que afecta greument la seguretat viària.']
  ];
  const guia = element('details');
  guia.open = true;
  guia.className = 'criteri';
  const contenidor = element('div');
  contenidor.className = 'taula-dgt taula-tecnica';
  contenidor.tabIndex = 0;
  contenidor.setAttribute('role', 'region');
  contenidor.setAttribute('aria-label', 'Quadre d’infraccions tècniques');
  const taula = element('table');
  const cap = element('thead');
  const titols = element('tr');
  for (const titol of ['Exemples segons el SCT', 'Gravetat i import', 'Immobilització']) {
    const cel = element('th', titol);
    cel.scope = 'col';
    titols.append(cel);
  }
  cap.append(titols);

  const cos = element('tbody');
  for (const [gravetat, exemple] of exemples) {
    const fitxa = infraccions.find(infraccio => infraccio.title === 'Requisits tècnics · ' + gravetat);
    const mesura = immobilitzacio(fitxa);
    const fila = element('tr');
    fila.append(
      element('td', exemple),
      element('td', nivells[fitxa.kind] + ' · ' + (gravetat === 'lleu' ? 'Fins a 100 € · SCT: 80 €' : euros(fitxa.amount))),
      element('td', mesura.potestativa ? mesura.text : 'La guia del SCT no la preveu per aquest fet per si sol.')
    );
    cos.append(fila);
  }
  taula.append(cap, cos);
  contenidor.append(taula);
  guia.append(
    element('summary', 'Veure infraccions tècniques i immobilització'),
    contenidor,
    element('p', 'Exemples del Comunicat SCT 7/2026 i de la Guia operativa VMP. Art. 22 bis.2 i annex XXI del RGV. Descriviu la deficiència concreta i valoreu el risc acreditat abans de seleccionar la gravetat.'),
    element('p', 'Una avaria del sistema d’enllumenat és una deficiència tècnica. Circular sense encendre un enllumenat que funciona és un fet de circulació que podeu consultar al Cercador d’infraccions.'),
    element('p', 'Si el defecte afecta la classificació del vehicle, torneu enrere i comproveu-la abans de tancar el resultat.')
  );
  return guia;
}

function resultatDocumental() {
  const r = respostes;
  const fets = [];
  const avisos = [];
  const mancaCertificat = r.certificat === 'n' && (r.antic === 'n' || r.termini === 's');

  if (mancaCertificat) fets.push('Certificat de circulació');
  else if (r.certificat === 'n' && r.antic === 's' && r.termini === 'n') {
    avisos.push('Certificat: s’aplica el règim transitori fins al 22/01/2027 inclòs perquè es va comercialitzar abans del 22/01/2024.');
  } else if (r.certificat === 'n' && (r.antic === 'u' || r.termini === 'u')) {
    avisos.push('Certificat: confirmeu la data de comercialització i la data de la intervenció per determinar si és exigible.');
  }
  if (r.registre === 'n') {
    if (mancaCertificat && r.antic === 'n') avisos.push('Es prioritza la manca de certificat davant la manca d’inscripció.');
    else if (r.certificat === 'n' && r.antic === 'u') avisos.push('Abans de tramitar la manca d’inscripció, confirmeu la data de comercialització i la compatibilitat amb la manca de certificat.');
    else fets.push('Inscripció registral');
  }
  if (r.placa === 'n' && r.certificat === 's') fets.push(['Etiqueta identificativa o placa del fabricant', 'Manca de placa de marcatge del fabricant']);
  if (r.etiqueta === 'n' && r.registre === 's') fets.push(['Etiqueta identificativa o placa del fabricant', 'Manca d’etiqueta identificativa M']);
  if (r.asseguranca === 'n' && r.grup === 2) fets.push('Assegurança del vehicle considerat de motor');
  if (r.asseguranca === 'n' && r.grup === 1 && r.certificat === 's' && r.registre === 's' && r.etiqueta === 's') {
    fets.push('Assegurança del vehicle personal lleuger (VPL)');
  }
  avisos.push(motiuAsseguranca(r, r.grup === 2));
  if (r.placa === 'n' && r.certificat !== 's') avisos.push('Placa del fabricant: aquesta consulta no proposa una denúncia separada si no s’ha acreditat el certificat.');
  if (r.etiqueta === 'n' && r.registre !== 's') avisos.push('Etiqueta M: aquesta consulta no proposa una denúncia separada si no s’ha acreditat la inscripció.');
  const pendents = passosDocumentals.filter(([clau]) => r[clau] === 'u').map(([, titol]) => titol);
  if (pendents.length) avisos.push('Comprovacions pendents: ' + pendents.join(' '));
  if (['lleu', 'greu', 'molt greu'].includes(r.tecnica)) fets.push('Requisits tècnics · ' + r.tecnica);
  if (r.defectes?.length) {
    for (const nivell of new Set(r.defectes.map(d => d[0]))) {
      fets.push(['Requisits tècnics · ' + nivell, r.defectes.filter(d => d[0] === nivell).map(d => d[1]).join('; ')]);
    }
    avisos.push('Observacions: ' + r.defectes.map(d => d[1]).join('; ') + '. Concreteu les circumstàncies i les proves. Valideu la concurrència de denúncies; no acumuleu automàticament imports.');
  }
  if (r.defectes?.some(d => d[0] === 'lleu')) avisos.push('Art. 80.1 LSV: multa lleu de fins a 100 €. El Comunicat SCT 7/2026 concreta 80 € (40 € amb reducció). Confirmeu el codificat vigent.');
  if (Object.values(r).includes('u')) avisos.push('Hi ha requisits sense comprovar. El resultat és incomplet.');
  avisos.push('Criteri documental del SCT: titular inscrit o, si el VMP no consta inscrit, conductor.');
  avisos.push('Confirmeu la data exacta de comercialització i la tramitació quan coincideixin incompliments d’identificació.');
  resultat(r.grup === 1 ? 'Grup 1 · VPL' : 'Grup 2 · VMP considerat vehicle de motor', fets, avisos);
}

function motiuAsseguranca(r, motor) {
  if (r.grup === 3 && !motor) {
    return 'Assegurança: segons la classificació obtinguda, no té la consideració de vehicle de motor a efectes de l’assegurança i no es proposa aquesta denúncia.';
  }
  if (r.asseguranca === 's') return 'Assegurança: consta en vigor.';
  if (r.asseguranca === 'u') return 'Assegurança: pendent de confirmar si hi ha una pòlissa en vigor.';
  if (motor) {
    if(r.asseguranca!=='n')return 'Assegurança: no comprovada.';
    return 'Assegurança: consta que no està en vigor i el vehicle es considera de motor a aquests efectes. El certificat i la inscripció no condicionen aquesta denúncia.';
  }
  const requisits = [['certificat', 'certificat de circulació'], ['registre', 'inscripció al registre'], ['etiqueta', 'etiqueta identificativa']];
  const absents = requisits.filter(([clau]) => r[clau] === 'n').map(([, nom]) => nom);
  const pendents = requisits.filter(([clau]) => r[clau] === 'u').map(([, nom]) => nom);
  if (absents.length) return 'Assegurança: no es proposa la denúncia perquè al VPL li manca ' + absents.join(', ') + '.';
  if (pendents.length) return 'Assegurança: abans de determinar si es pot denunciar, falta comprovar ' + pendents.join(', ') + '.';
  return r.asseguranca==='n'?'Assegurança: consta que no està en vigor i el VPL disposa de certificat, inscripció i etiqueta.':'Assegurança: no comprovada.';
}

function matriculable() {
  pregunta('matricula', 'Està matriculat?', (valor) => resultat(
    'Grup 4 · Matriculable',
    valor === 'n' ? ['Autorització de circulació · vehicle matriculable'] : [],
    [
      ...(valor === 'u' ? ['Matriculació sense comprovar.'] : []),
      'Comproveu l’assegurança, el permís de conducció corresponent (art. 1.1 del Reglament general de conductors), les condicions tècniques i la categoria.',
      'Per als vehicles elèctrics de dues rodes, comproveu L1e-A (cicle de motor) quan hi hagi assistència al pedaleig. Un L1e que no sigui L1e-A pot correspondre a L1e-B (ciclomotor). Si supera els límits de L1e, comproveu L3e i la subcategoria a l’annex I.',
      'Consulteu els imports que corresponguin a la categoria acreditada.'
    ]
  ));
}

function classificacioPendent(dada) {
  const r = respostes;
  const candidats = r.vmp === 's' ? [1, 2] : r.vmp === 'n' ? (r.ue === 'n' ? [3] : [3, 4]) : [1, 2, 3, 4];
  const noms = {1:'Grup 1 · VPL',2:'Grup 2 · VMP considerat vehicle de motor',3:'Grup 3 · No matriculable',4:'Grup 4 · Matriculable'};
  resultat('Classificació provisional', [], ['Falta verificar ' + dada + '.', 'No es pot proposar cap denúncia definitiva basada en una classificació no acreditada.']);
  const bloc = element('div');
  bloc.append(element('h3', 'Possibles classificacions i comprovacions condicionals'));
  if (r.epac === 'u' || r.vmp !== 's' && r.vmp !== 'n') bloc.append(element('p','No es descarta una bicicleta EPAC o un altre vehicle fora dels quatre grups.'));
  for (const n of candidats) {
    const fitxa = element('article');
    fitxa.className = 'fitxa';
    fitxa.append(element('h3', noms[n]), element('p', n === 1 ? 'Comproveu certificat, registre, etiqueta M i assegurança segons els requisits aplicables.' : n === 2 ? 'Comproveu massa, velocitat, assegurança i documentació.' : n === 3 ? 'Comproveu l’exclusió del Reglament UE, autorització i llindars de l’assegurança.' : 'Comproveu categoria, homologació, matrícula, assegurança i permís de conducció.'));
    fitxa.append(boto('Consultar infraccions relacionades', () => { consulta.value = n <= 2 ? 'certificat' : 'autorització'; mostraEina('cercador'); consulta.focus(); }));
    bloc.append(fitxa);
  }
  assistent.insertBefore(bloc, assistent.querySelector('hr'));
}

const avisMenors = 'Comproveu si la persona responsable de la infracció és menor de 18 anys. Si ho és, feu constar a la butlleta les dades identificatives del pare o mare, tutor, acollidor o guardador legal o de fet que correspongui. Respon solidàriament de la multa segons l’ordre previst a l’art. 82.1.b LSV. Utilitzeu el camp d’observacions si així ho indica el vostre circuit de tramitació.';

function resultat(titol, fets, avisos) {
  assistent.replaceChildren(encapcalament(titol), element('h3', 'Possibles denúncies'));
  if (fets.length) {
    const llista = element('ul');
    const unica = new Set(fets.map(fet => typeof fet === 'string' ? fet : fet[0]));
    if (unica.size < fets.length) avisos.push('La manca de placa i la d’etiqueta comparteixen una fitxa i un import. Valideu el tractament conjunt amb el SCT.');
    for (const fet of fets) {
      const [clau, etiqueta] = typeof fet === 'string' ? [fet, fet] : fet;
      const fitxa = infraccions.find(infraccio => infraccio.title === clau);
      const importText = clau === 'Requisits tècnics · lleu' ? 'Fins a 100 € · SCT: 80 €' : euros(fitxa.amount);
      const cerca = boto(etiqueta + ' · ' + importText, () => {
        consulta.value = clau;
        document.querySelector('#norma-infraccio').value='';
        document.querySelector('#tipus-infraccio').value='';
        document.querySelector('#grup-infraccio').value='';
        mostraEina('cercador');
        consulta.focus();
      });
      const fila = element('li');
      fila.append(cerca, document.createTextNode(' ' + fitxa.law + ' · ' + fitxa.article));
      const mesura = immobilitzacio(fitxa);
      if (mesura?.potestativa) fila.append(textMesura(mesura.text));
      llista.append(fila);
    }
    assistent.append(llista, element('h3', 'Comprovació de minoria d’edat'), element('p', avisMenors));
  } else {
    assistent.append(element('p', 'Cap infracció determinada en aquesta consulta.'));
  }
  assistent.append(element('h3', 'Comprovacions i advertiments'));
  const llista = element('ul');
  avisos.forEach(avis => llista.append(element('li', avis)));
  assistent.append(llista);
  const guia = element('details');
  guia.className = 'criteri';
  guia.append(element('summary','Comprovacions abans de tramitar la denúncia'), element('p','Feu constar data, hora, lloc, fet concret, identificació del vehicle i de la persona responsable quan correspongui. Acrediteu massa i velocitat quan siguin determinants. Si no consta assegurança a la consulta, comproveu si hi ha una pòlissa vigent.'));
  assistent.append(guia);
  if(fets.length){const noResident=element('details');noResident.className='criteri';const avis=element('p','IMMOBILITZACIÓ OBLIGATÒRIA si la persona denunciada no acredita residència legal a Espanya i no diposita l’import provisional exigit (art. 87.5 LSV). En cas de menor, comproveu si el representant legal pot constituir el dipòsit exigit.');avis.className='mesura mesura-obligatoria';noResident.append(element('summary','Persona denunciada no resident'),avis);assistent.append(noResident);}
  afegeixReinici();
  assistent.firstElementChild.focus();
}

function element(etiqueta, contingut) {
  const node = document.createElement(etiqueta);
  if (contingut !== undefined) node.textContent = contingut;
  return node;
}

function boto(text, accio) {
  const node = element('button', text);
  node.type = 'button';
  node.addEventListener('click', accio);
  return node;
}

function encapcalament(titol) {
  const node = element('h2', titol);
  node.id = 'titol-assistent';
  node.tabIndex = -1;
  return node;
}

function desaPas() {
  historialAssistent.push({ contingut: [...assistent.childNodes], respostes: { ...respostes } });
}

function tornaEnrere() {
  const pas = historialAssistent.pop();
  respostes = pas.respostes;
  assistent.replaceChildren(...pas.contingut);
  assistent.firstElementChild.focus();
}

function afegeixReinici() {
  assistent.append(element('hr'));
  if (historialAssistent.length) assistent.append(boto('Enrere', tornaEnrere));
  assistent.append(boto('Reinicia', reinicia));
}

const consulta = document.querySelector('#consulta');
const via = document.querySelector('#via');
const fitxes = document.querySelector('#fitxes');
const recompte = document.querySelector('#recompte');
const botonsEines = document.querySelectorAll('[data-eina]');
const panells = [assistent, document.querySelector('#cercador'), document.querySelector('#documentacio'), document.querySelector('#consulta-operativa'), document.querySelector('#esquema-rapid')];

function mostraEina(id) {
  for (const panell of panells) panell.hidden = panell.id !== id;
  for (const botoEina of botonsEines) {
    botoEina.setAttribute('aria-pressed', String(botoEina.dataset.eina === id));
  }
  if (id === 'cercador') mostraInfraccions();
}

function normalitza(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

const indexInfraccions = infraccions.map(fitxa => ({
  fitxa,
  text: normalitza([fitxa.title, fitxa.literal, fitxa.law, fitxa.code, fitxa.article, fitxa.keywords].filter(Boolean).join(' '))
}));

const nivells = { L: 'Lleu', G: 'Greu', MG: 'Molt greu' };
const euros = (quantia) => new Intl.NumberFormat('ca-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(quantia);

function tramitacio(fitxa, tipusVia = via.value) {
  if (['RGV', 'RGCond', 'Assegurança'].includes(fitxa.law)) {
    return ['Servei Català de Trànsit', 'Circuit SCT. Confirmeu el model o canal de denúncia del cos.'];
  }
  if (tipusVia === 'urbana') {
    return ['Ajuntament, amb caràcter general', 'Butlleta o circuit municipal. Reviseu convenis i ordenança vigent.'];
  }
  if (tipusVia === 'interurbana') {
    return ['Servei Català de Trànsit, amb caràcter general', 'Butlleta o circuit SCT, segons el tipus de via i el procediment del cos.'];
  }
  return ['Ajuntament en via urbana municipal. SCT en interurbana o travessera, amb caràcter general.', 'Seleccioneu el tipus de via per orientar la tramitació.'];
}

function responsable(fitxa) {
  if (fitxa.law === 'Assegurança') return 'Propietari obligat a assegurar. Per als VMP, comproveu el destinatari de la denúncia segons el criteri documental del SCT.';
  if (fitxa.law === 'RGV') {
    return fitxa.code.startsWith('1.')
      ? 'Comproveu qui és titular i a qui és imputable el fet (art. 82 LSV i criteri SCT).'
      : 'Titular inscrit o, si el VMP no consta inscrit, conductor, segons el Comunicat SCT 7/2026.';
  }
  return 'Conductor.';
}

const mancaAsseguranca = 'Potestativa en la intervenció (art. 104.1.e i 104.4 LSV). Apliqueu també el règim de dipòsit o precinte de l’art. 3 del RDL 8/2004 quan correspongui.';
const alcoholDrogues = 'Potestativa amb un resultat positiu o negativa a la prova (art. 104.1.d LSV). En alcoholèmia, valoreu si una altra persona habilitada es pot fer càrrec de la conducció (art. 25 RGC).';
const mancaAutoritzacio = 'Potestativa si es confirma la manca d’autorització de circulació (art. 104.1.a LSV i Comunicat SCT 7/2026).';

const mesuresPotestatives = new Map([
  ['Conducció temerària', 'La guia del SCT la indica com a potestativa en cas de perill greu per a tercers. Valoreu i documenteu el motiu i la base legal aplicable al cas.'],
  ['Via prohibida', 'La guia del SCT la indica com a potestativa. Valoreu i documenteu el motiu i la base legal aplicable al cas.'],
  ['Casc de protecció', 'Potestativa quan s’incompleix l’obligació d’ús del casc (art. 104.1.c LSV).'],
  ['Drogues', alcoholDrogues],
  ['Negativa a la prova de drogues', alcoholDrogues],
  ['Alcoholèmia', alcoholDrogues],
  ['Alcoholèmia en menors', alcoholDrogues],
  ['Negativa a la prova d’alcoholèmia', alcoholDrogues],
  ['Assegurança del vehicle personal lleuger (VPL)', mancaAsseguranca],
  ['Assegurança del vehicle considerat de motor', mancaAsseguranca],
  ['Autorització de circulació · vehicle no matriculable', mancaAutoritzacio],
  ['Autorització de circulació · vehicle matriculable', mancaAutoritzacio + ' Criteri operatiu: no permeteu que continuï circulant irregularment. Valoreu la retirada si concorren els supòsits de l’art. 105 LSV.'],
  ['Requisits tècnics · molt greu', 'Potestativa si la deficiència implica un risc especialment greu per a la seguretat viària (art. 104.1.b LSV).']
]);

const fetsSenseMesuraSegonsGuia = new Set([
  'Conducció negligent', 'Excés d’ocupants', 'Auriculars', 'Telèfon mòbil', 'Vorera',
  'Element lluminós o retroreflectant', 'Armilla reflectant en ús professional', 'Edat mínima',
  'Enllumenat del vehicle', 'Senyalització de maniobres amb el braç', 'Certificat de circulació',
  'Inscripció registral', 'Etiqueta identificativa o placa del fabricant',
  'Requisits tècnics · lleu', 'Requisits tècnics · greu'
]);

function immobilitzacio(fitxa) {
  const text = mesuresPotestatives.get(fitxa.title);
  if (text) return { text, potestativa: true };
  if (fetsSenseMesuraSegonsGuia.has(fitxa.title)) {
    return { text: 'La guia del SCT no preveu la mesura per aquest fet, per si sol.', potestativa: false };
  }
}

function textMesura(text) {
  const avis = element('p');
  avis.className = 'mesura';
  avis.append(element('strong', text.startsWith('Potestativa')?'IMMOBILITZACIÓ POTESTATIVA. ':'Immobilització. '), document.createTextNode(text));
  return avis;
}

function tipusInfraccio(fitxa) {
  if(fitxa.title.startsWith('Requisits tècnics')) return 'tecnica';
  if(['RGV','Assegurança','RGCond'].includes(fitxa.law)) return 'documental';
  return 'circulacio';
}
function creaFitxa(fitxa, tipusVia) {
  const targeta = element('article');
  targeta.className = 'fitxa';
  targeta.append(element('h3', fitxa.title), element('p', fitxa.literal));

  const [competencia, butlleta] = tramitacio(fitxa, tipusVia);
  const quantia = fitxa.title === 'Requisits tècnics · lleu' ? 'Fins a 100 € (art. 80.1 LSV). Criteri del Comunicat SCT 7/2026: 80 € (40 € amb reducció). Confirmeu el codificat vigent.' : fitxa.amount === null ? 'Segons el barem d’alcoholèmia' : euros(fitxa.amount) + ' (' + euros(fitxa.reduced) + ' amb reducció)';
  const dades = [
    ['Referència del catàleg', fitxa.code],
    ['Aplicabilitat', fitxa.groups ? 'Grups '+fitxa.groups.join(', ')+' · segons el supòsit concret' : 'Comproveu la categoria i el fet literal'],
    ['Norma i article', (fitxa.law==='Assegurança'?'AOV':fitxa.law) + ' · ' + fitxa.article],
    ['Import', quantia],
    ['Responsable', responsable(fitxa)],
    ['Competència sancionadora', competencia],
    ['Butlleta i tramitació', butlleta]
  ];
  if (fitxa.kind) dades.splice(3, 0, ['Gravetat', nivells[fitxa.kind]]);
  const detalls = element('dl');
  for (const [clau, valor] of dades) {
    const fila = element('div');
    fila.append(element('dt', clau), element('dd', valor));
    detalls.append(fila);
  }
  targeta.append(detalls, element('p', avisMenors));
  if (fitxa.note) targeta.append(element('p', fitxa.note));
  const mesura = immobilitzacio(fitxa);
  if (mesura) targeta.append(textMesura(mesura.text));
  const font = element('p', 'Catàleg d’infraccions SCT · 01/10/2026 · pàg. ' + (fitxa.page ?? 'article '+fitxa.code));
  font.className = 'referencia';
  targeta.append(font);
  return targeta;
}

function mostraInfraccions() {
  const norma = document.querySelector('#norma-infraccio').value;
  const entrada = consulta.value.trim();
  const paraules = normalitza(entrada).split(' ').filter(Boolean);
  const esReferencia = /^\d[\d\p{L} .-]*$/u.test(entrada) && /[.-]/.test(entrada);
  const coincidencies = indexInfraccions.filter(({ fitxa, text }) => {
    if(norma && fitxa.law !== norma) return false;
    const grup = document.querySelector('#grup-infraccio').value;
    if(grup && fitxa.groups && !fitxa.groups.includes(Number(grup))) return false;
    const tipus = document.querySelector('#tipus-infraccio').value;
    if(tipus && tipusInfraccio(fitxa)!==tipus) return false;
    if (esReferencia) {
      const referencia = paraules.join(' ');
      return [fitxa.code, fitxa.article].some(valor => (normalitza(valor) + ' ').startsWith(referencia + ' '));
    }
    return paraules.every(paraula => text.includes(paraula));
  });
  recompte.textContent = coincidencies.length === 1 ? '1 resultat' : coincidencies.length + ' resultats';
  fitxes.replaceChildren(...coincidencies.map(({ fitxa }) => creaFitxa(fitxa)));
  if (!coincidencies.length) fitxes.append(element('p', 'Proveu un altre terme o consulteu l’ordenança municipal si el fet és específic del municipi.'));
}

for (const botoEina of botonsEines) {
  botoEina.addEventListener('click', () => mostraEina(botoEina.dataset.eina));
}
consulta.addEventListener('input', mostraInfraccions);
document.querySelector('#grup-infraccio').addEventListener('change', mostraInfraccions);
document.querySelector('#tipus-infraccio').addEventListener('change', mostraInfraccions);
via.addEventListener('change', mostraInfraccions);
document.querySelector('#norma-infraccio').addEventListener('change', mostraInfraccions);

reinicia();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Memòria cau fora de línia no disponible.', error));
}

document.querySelector('#imprimeix-esquema').addEventListener('click',()=>window.print());
