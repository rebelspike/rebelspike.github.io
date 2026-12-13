const $ = selector => document.querySelector(selector);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const storageKey = 'kamran-build-log-2026-12-v2';
const validProject = p => p && typeof p.id === 'string' && typeof p.title === 'string' && typeof p.description === 'string' && ['College','Personal'].includes(p.category) && ['Current','Completed','Unknown','Unresolved'].includes(p.status) && Array.isArray(p.tags) && p.tags.every(t => typeof t === 'string') && ['context','done','next','url','evidence','role','linkLabel','symbol','art'].every(k => p[k] == null || typeof p[k] === 'string');
let projects = structuredClone(window.PROJECTS);
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved) && saved.every(validProject)) projects = saved;
} catch {}
let category = 'All', status = 'All', editing = false;
function safeUrl(value) {
  try { const url = new URL(value); return ['https:','http:'].includes(url.protocol) ? url.href : ''; }
  catch { return ''; }
}
function persist() {
  try { localStorage.setItem(storageKey, JSON.stringify(projects)); }
  catch { alert('Could not save in this browser. Export a backup before leaving.'); }
}
function render() {
  const query = $('#search').value.toLowerCase();
  const matches = projects.filter(p => (category === 'All' || p.category === category) && (status === 'All' || p.status === status) && [p.title,p.description,p.context,...p.tags].join(' ').toLowerCase().includes(query));
  $('#collection-title').textContent = category === 'All' ? 'Selected work' : category === 'College' ? 'College work' : 'Personal projects';
  $('#grid').innerHTML = matches.map(p => `<button class="card" data-id="${esc(p.id)}" aria-label="Explore ${esc(p.title)}"><div class="art ${esc(p.art || '')}"><span class="symbol" aria-hidden="true">${esc(p.symbol || '</>')}</span><span class="art-label">${esc(p.category.toUpperCase())}</span><span class="status ${esc(p.status)}">${p.status === 'Unknown' ? 'Status unknown' : esc(p.status)}</span></div><div class="card-body"><div class="meta">${esc(p.context || p.category)}</div><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div><div class="card-bottom"><span>Explore project</span><span>${esc(p.role || p.category)}</span></div></div></button>`).join('');
  $('#empty').hidden = matches.length > 0;
  $('#empty').textContent = status === 'Completed' ? 'No projects are confirmed complete in this collection yet. Open a project to see the work already implemented.' : 'No matching work. Try another filter or search.';
  $('#result-count').textContent = `${matches.length} ${matches.length === 1 ? 'project' : 'projects'} shown`;
  $('#stats').innerHTML = [['All projects',projects.length],['Currently building',projects.filter(p => p.status === 'Current').length],['Confirmed complete',projects.filter(p => p.status === 'Completed').length],['Open / unconfirmed',projects.filter(p => ['Unknown','Unresolved'].includes(p.status)).length]].map(([label,n]) => `<div class="stat"><strong>${n}</strong><span>${label}</span></div>`).join('');
  document.querySelectorAll('.card').forEach(button => button.onclick = () => detail(button.dataset.id));
}
function detail(id) {
  const p = projects.find(p => p.id === id);
  if (!p) return;
  $('#detail').innerHTML = `<div class="modal-head"><span class="eyebrow">${esc(p.category)} / PROJECT NOTES</span><button class="close" aria-label="Close project details">✕</button></div><span class="status ${esc(p.status)}">${p.status === 'Unknown' ? 'Status unknown' : esc(p.status)}</span><h2 id="detail-title">${esc(p.title)}</h2><div class="meta">${esc(p.context)}</div><p>${esc(p.description)}</p><h4>My role / context</h4><p>${esc(p.role || 'Not recorded yet.')}</p><h4>What’s already built</h4><p>${esc(p.done || 'No completed work recorded yet.')}</p><h4>Next steps / unresolved</h4><p>${esc(p.next || 'No next steps recorded. Confirm the status before assuming this is finished.')}</p><div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div><div class="detail-actions">${safeUrl(p.url) ? `<a class="dark" href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener">${esc(p.linkLabel || 'Open project')}</a>` : '<span class="muted">No public project link available.</span>'}${editing ? '<button id="edit">Edit entry</button><button class="delete" id="delete">Delete</button>' : ''}</div><p class="evidence">${esc(p.evidence || 'Status has not been independently verified.')}</p>`;
  $('#detail .close').onclick = () => $('#detail').close();
  if (editing) {
    $('#edit').onclick = () => { $('#detail').close(); edit(p); };
    $('#delete').onclick = () => {
      if (confirm('Delete this entry from this browser’s workspace?')) {
        projects = projects.filter(x => x.id !== id); persist(); render(); $('#detail').close();
      }
    };
  }
  $('#detail').showModal();
}
function edit(p) {
  $('#form').reset();
  $('#edit-title').textContent = p ? 'Edit work' : 'Add new work';
  for (const key of ['id','title','category','status','context','description','done','next','url','role']) {
    if (p) $('#form').elements[key].value = p[key] || '';
  }
  $('#form').elements.tags.value = p ? p.tags.join(', ') : '';
  $('#editor').showModal();
}
$('#form').onsubmit = event => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.target));
  values.tags = values.tags.split(',').map(t => t.trim()).filter(Boolean);
  if (values.url && !safeUrl(values.url)) { alert('Use an http or https project link.'); return; }
  const old = projects.find(p => p.id === values.id);
  const entry = {...old,...values,id:values.id || crypto.randomUUID(),symbol:old?.symbol || '</>',art:old?.art || 'blue'};
  projects = old ? projects.map(p => p.id === entry.id ? entry : p) : [entry,...projects];
  persist(); render(); $('#editor').close();
};
$('#editor .close').onclick = () => $('#editor').close();
$('#add').onclick = () => edit();
$('#view').onclick = () => {
  editing = !editing;
  $('#view').textContent = editing ? 'Exit workspace tools' : 'Workspace tools';
  $('#view').setAttribute('aria-expanded', String(editing));
  $('#add').hidden = !editing;
  $('#local-note').hidden = !editing;
};
document.querySelectorAll('nav button').forEach(button => button.onclick = () => {
  category = button.dataset.category;
  document.querySelectorAll('nav button').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
  render();
});
document.querySelectorAll('#filters button').forEach(button => button.onclick = () => {
  status = button.dataset.status;
  document.querySelectorAll('#filters button').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
  render();
});
$('#search').oninput = render;
$('#export').onclick = () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(projects,null,2)], {type:'application/json'}));
  const link = document.createElement('a'); link.href = url; link.download = 'kamran-build-log.json'; link.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
};
$('#import').onclick = () => $('#file').click();
$('#file').onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!Array.isArray(imported) || !imported.every(validProject) || new Set(imported.map(p => p.id)).size !== imported.length) throw Error();
    if (confirm('Replace this browser’s entries with the imported backup?')) { projects = imported; persist(); render(); }
  } catch { alert('This file is not a valid workspace backup.'); }
  event.target.value = '';
};
$('#reset').onclick = () => {
  if (confirm('Restore the published collection in this browser? Export first to keep your local edits.')) { projects = structuredClone(window.PROJECTS); persist(); render(); }
};
render();
