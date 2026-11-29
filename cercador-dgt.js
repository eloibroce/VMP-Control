const llistatDgt = document.querySelector('#llistat-dgt');
const consultaDgt = document.querySelector('#consulta-dgt');
const recompteDgt = document.querySelector('#recompte-dgt');
const resultatsDgt = document.querySelector('#resultats-dgt');
const filesDgt = document.querySelector('#files-dgt');

const indexDgt = certificatsDgt.map(fila => ({
  fila,
  text: normalitza(fila.join(' '))
}));

function mostraCertificatsDgt() {
  const termes = normalitza(consultaDgt.value).split(' ').filter(Boolean);
  const coincidencies = indexDgt.filter(({ text }) => termes.every(terme => text.includes(terme)));
  recompteDgt.textContent = coincidencies.length === 1 ? '1 entrada' : coincidencies.length + ' entrades';

  const files = document.createDocumentFragment();
  for (const { fila } of coincidencies) {
    const tr = document.createElement('tr');
    for (const dada of fila) {
      const td = document.createElement('td');
      td.textContent = dada;
      tr.append(td);
    }
    files.append(tr);
  }

  filesDgt.replaceChildren(files);
  resultatsDgt.hidden = coincidencies.length === 0;
}

llistatDgt.addEventListener('toggle', () => {
  if (llistatDgt.open) mostraCertificatsDgt();
});
consultaDgt.addEventListener('input', mostraCertificatsDgt);

const tornaAssistentDgt = document.querySelector('#torna-assistent-dgt');
let botoOrigenDgt;

function obreCercaDgt(origen) {
  botoOrigenDgt = origen;
  tornaAssistentDgt.hidden = false;
  mostraEina('documentacio');
  llistatDgt.open = true;
  consultaDgt.focus();
}

tornaAssistentDgt.addEventListener('click', () => {
  mostraEina('app');
  const desti = botoOrigenDgt.isConnected ? botoOrigenDgt : assistent.firstElementChild;
  desti.focus();
  tornaAssistentDgt.hidden = true;
});
