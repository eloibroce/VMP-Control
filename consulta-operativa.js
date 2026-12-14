const formulariOperatiu = document.querySelector('#formulari-operatiu');
const preguntaOperativa = document.querySelector('#pregunta-operativa');
const conversaOperativa = document.querySelector('#conversa-operativa');
let darreraConsulta = [];

const guiaSct = ['Guia operativa VMP del SCT', 'Guia_operativa_VMP_SCT_2026.pdf'];
const lsv = ['Llei de seguretat viària', 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722'];
const assegurancaVpl = infraccions.find(fitxa => fitxa.title === 'Assegurança del vehicle personal lleuger (VPL)');
const assegurancaMotor = infraccions.find(fitxa => fitxa.title === 'Assegurança del vehicle considerat de motor');
const fitxesTecniques = infraccions.filter(fitxa => fitxa.title.startsWith('Requisits tècnics'));
const temesOperatius = [
  { id: 'classificacio', termes: /\b(vpl|25 kg|14 km|massa|peso|clasificacion|classificacio)\b/, titol: 'Classificació i massa', text: ['En un VMP, fins a 25 kg inclosos correspon al grup 1. Si supera els 25 kg, comproveu si supera els 14 km/h de disseny: en aquest cas correspon al grup 2 a efectes de l’assegurança. No extrapoleu aquesta classificació al dret penal.','A ATEX, consulteu la massa servei (G). Un valor absent o zero no acredita el pes.'], fonts: [guiaSct], fitxes: [] },
  { id: 'tramitacio', termes: /\b(competencia|tramitacio|tramitacion|butlleta|boletin|conveni|convenio)\b/, titol: 'Competència i tramitació', text: ['RGV, RGCond i assegurança: circuit SCT. RGC: SCT en vies interurbanes i travesseres; en via urbana, ajuntament amb caràcter general, tenint en compte els convenis.','Descriviu el fet concret i les dades tècniques acreditades. No modifiqueu una butlleta ja lliurada: seguiu el procediment de rectificació del cos.'], fonts: [lsv, guiaSct], fitxes: [] },
  {
    id: 'asseguranca',
    termes: /\b(asseguranc[ae]s?|seguros?|polisses?|polizas?)\b/,
    titol: 'Manca d’assegurança',
    text: [
      'VPL: si circula sense assegurança en vigor, comproveu que disposi de certificat de circulació, inscripció al registre i etiqueta identificativa. Han de concórrer els tres requisits. Si en falta algun, el SCT indica que no escau denunciar per aquesta manca d’assegurança. Si algun és desconegut, cal verificar-lo. Import del catàleg: ' + euros(assegurancaVpl.amount) + '.',
      'Si el vehicle té la consideració de vehicle de motor a efectes de l’assegurança, el certificat i la inscripció no condicionen l’obligació. Un cop confirmada la manca d’assegurança en vigor, el catàleg preveu ' + euros(assegurancaMotor.amount) + ' per als supòsits indicats a la fitxa.',
      'Si la persona responsable és menor de 18 anys, comproveu quines dades del representant s’han de consignar a la butlleta.'
    ],
    fonts: [guiaSct, ['Llei 5/2025 · disposició addicional primera', 'https://www.boe.es/buscar/doc.php?id=BOE-A-2025-15424']],
    fitxes: [assegurancaVpl, assegurancaMotor]
  },
  {
    termes: /\b(incompliments? tecnics?|infraccions? tecniques?|requisits? tecnics?|infracciones? tecnicas?|deficiencias? tecnicas?|frens|frenos|manipulat|manipulado|modificacio estructural|pota de cabra|caballete|timbre|ruedas|rodes)\b/,
    id: 'tecnica',
    titol: 'Deficiències tècniques',
    text: [
      'El SCT dona com a exemples la manca de dispositiu sonor o de pota de cabra (lleu), les deficiències de l’enllumenat o les rodes (greu) i la manipulació per augmentar la velocitat o la modificació estructural amb afectació greu de la seguretat viària (molt greu).',
      'Art. 80.1 LSV: lleus fins a 100 €, greus 200 €, molt greus 500 €. El Comunicat SCT 7/2026 concreta 80 € per als defectes lleus; confirmeu el codificat vigent. Documenteu el defecte i el risc concret. L’art. 104.1.b LSV preveu la immobilització potestativa quan la deficiència suposa un risc especialment greu per a la seguretat viària.'
    ],
    fonts: [guiaSct, lsv],
    fitxes: fitxesTecniques
  },
  {
    termes: /\b(tutor[es]*|guardador[es]*|observacions?|observaciones|responsabilitat solidaria|responsabilidad solidaria)\b/,
    titol: 'Persona responsable menor d’edat',
    text: [avisMenors],
    fonts: [lsv],
    fitxes: []
  }
];

const equivalenciesOperatives = {
  'Auriculars': ['auriculars', 'auriculares', 'orelleres'],
  'Casc de protecció': ['casc', 'casco'],
  'Telèfon mòbil': ['mobil', 'movil', 'telefono'],
  'Vorera': ['vorera', 'acera', 'voreres', 'aceras'],
  'Excés d’ocupants': ['passatger', 'passatgers', 'pasajero', 'pasajeros', 'dos personas', 'dues persones'],
  'Inscripció registral': ['registre', 'registro', 'inscripcion'],
  'Certificat de circulació': ['certificat de circulacio', 'certificado de circulacion', 'sin certificado', 'sense certificat'],
  'Etiqueta identificativa o placa del fabricant': ['etiqueta', 'placa de marcatge', 'placa del fabricante'],
  'Edat mínima': ['edad minima', 'edat minima', 'menor de 15'],
  'Enllumenat del vehicle': ['alumbrado', 'enllumenat', 'luces', 'llums'],
  'Via prohibida': ['autovia', 'autopista', 'tunel', 'travessera', 'travesia', 'via prohibida']
};

function cercaOperativa(pregunta) {
  const text = ' ' + normalitza(pregunta) + ' ';
  const temes = temesOperatius.filter(tema => tema.termes.test(text));
  const cobertes = new Set(temes.flatMap(tema => tema.fitxes));
  const referencies = (pregunta.match(/\b\d{1,3}(?:\.[a-z0-9]+)+\b/gi) || []).map(normalitza);
  const fitxes = infraccions.filter(fitxa => {
    if (cobertes.has(fitxa)) return false;
    const termes = [fitxa.title, ...(equivalenciesOperatives[fitxa.title] || []), ...(fitxa.keywords || '').split(' ').filter(terme => terme.length >= 4 && terme !== 'certificat' && terme !== 'cascos')];
    return termes.some(terme => terme && text.includes(' ' + normalitza(terme) + ' '))
      || referencies.includes(normalitza(fitxa.code));
  });
  return [...temes, ...fitxes.map(fitxa => ({ fitxes: [fitxa] }))];
}

function mostraRespostaOperativa(resposta, tipusVia) {
  const bloc = element('div');
  bloc.className = 'resposta-operativa';
  if (resposta.titol) {
    bloc.append(element('h3', resposta.titol));
    for (const text of resposta.text) bloc.append(element('p', text));
    const fonts = element('ul');
    for (const [titol, url] of resposta.fonts) {
      const fila = element('li');
      const enllac = element('a', titol);
      enllac.href = url;
      fila.append(enllac);
      fonts.append(fila);
    }
    bloc.append(fonts);
  }
  for (const fitxa of resposta.fitxes) bloc.append(creaFitxa(fitxa, tipusVia));
  conversaOperativa.append(bloc);
}

function enviaPreguntaOperativa(text, respostaDirecta) {
  const pregunta = text.trim();
  if (!pregunta) return;
  preguntaOperativa.value = '';
  const missatge = element('p', pregunta);
  missatge.className = 'pregunta-operativa';
  conversaOperativa.append(missatge);

  let respostesDocumentals = respostaDirecta || cercaOperativa(pregunta);
  if (!respostesDocumentals.length && /^(i |y )?(es pot immobilitzar|se puede inmovilizar|quin import|que importe|cuanto es la multa|quina multa)$/.test(normalitza(pregunta))) {
    respostesDocumentals = darreraConsulta;
  }
  darreraConsulta = respostesDocumentals;
  if (!respostesDocumentals.length) {
    conversaOperativa.append(element('p', 'No he trobat cap resposta a les fonts incorporades. Concreteu el fet, el document que manca o l’article, o consulteu el Cercador d’infraccions.'));
    conversaOperativa.append(boto('Obre el Cercador d’infraccions', () => mostraEina('cercador')));
    return;
  }
  const textVia = normalitza(pregunta);
  const urbana = /\bvia urbana\b/.test(textVia);
  const interurbana = /\b(via interurbana|travessera|travesia)\b/.test(textVia);
  const tipusVia = urbana === interurbana ? '' : urbana ? 'urbana' : 'interurbana';
  for (const resposta of respostesDocumentals) mostraRespostaOperativa(resposta, tipusVia);
  conversaOperativa.append(boto('Comprova el cas amb l’Assistent', () => mostraEina('app')));
}

formulariOperatiu.addEventListener('submit', event => {
  event.preventDefault();
  enviaPreguntaOperativa(preguntaOperativa.value);
});
const respostesRapides = {
  asseguranca: [temesOperatius.find(tema => tema.id === 'asseguranca')],
  casc: [{ fitxes: [infraccions.find(fitxa => fitxa.title === 'Casc de protecció')] }],
  tecnica: [temesOperatius.find(tema => tema.id === 'tecnica')]
};
for (const exemple of document.querySelectorAll('#exemples-operatius [data-consulta]')) {
  exemple.addEventListener('click', () => enviaPreguntaOperativa(exemple.textContent, respostesRapides[exemple.dataset.consulta]));
}
document.querySelector('#reinicia-operativa').addEventListener('click', () => {
  conversaOperativa.replaceChildren();
  darreraConsulta = [];
  preguntaOperativa.value = '';
  preguntaOperativa.focus();
});
