export function mountFeatures(c, api) {
 const section = document.createElement('section');
 section.className = 'panel feature';
 document.querySelector('#metrics').after(section);
 section.innerHTML = `<div class="section-label">Quick entry</div><h2>Mark attendance</h2>
 <p>Enter a student and session. An existing entry for the same session will be updated.</p>
 <form id="mark-form"><div class="toolbar"><label>Student name<input name="name" required maxlength="80" placeholder="Student name"></label>
 <label>Session<input name="session" required maxlength="80" value="Session 1"></label></div>
 <fieldset class="material-options"><legend>Status</legend>${['Present','Late','Absent'].map((s,i)=>`<label><input type="radio" name="status" value="${s}" ${i===0?'checked':''}><span>${s}</span></label>`).join('')}</fieldset>
 <button>Save attendance</button></form><output class="notice" aria-live="polite"></output>
 <div class="feature-divider"><button class="secondary" id="export">Download register CSV</button></div>`;
 const $ = s => section.querySelector(s);
 $('#mark-form').onsubmit = e => {
  e.preventDefault(); const r = Object.fromEntries(new FormData(e.target));
  r.name = r.name.trim(); r.session = r.session.trim(); if (!r.name || !r.session) return;
  const updated = api.upsert(r,['name','session']);
  $('output').textContent = updated ? 'Attendance updated.' : 'Attendance saved.';
  e.target.elements.name.value = ''; e.target.elements.name.focus();
 };
 $('#export').onclick = () => {
  const quote = v => '"' + String(v ?? '').replace(/"/g,'""').replace(/^[=+@-]/,"'$&") + '"';
  const csv = ['Student,Session,Status',...api.rows().map(r=>[r.name,r.session,r.status].map(quote).join(','))].join('\n');
  const url = URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  const a = document.createElement('a'); a.href=url; a.download='attendance.csv'; a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000); $('output').textContent='CSV prepared.';
 };
}
