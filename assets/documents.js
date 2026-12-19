(() => {
  'use strict';
  const list = document.getElementById('document-list');
  if (!list) return;
  const en = document.documentElement.lang.startsWith('en');
  fetch('assets/documents.json', { cache: 'no-cache' }).then(response => {
    if (!response.ok) throw new Error('Document list unavailable');
    return response.json();
  }).then(documents => {
    if (!Array.isArray(documents)) throw new Error('Invalid document list');
    const rows = documents.map(doc => {
      if (!doc.title || !doc.file) throw new Error('Invalid document');
      const url = new URL(doc.file, location.href);
      if (url.origin !== location.origin || !url.pathname.startsWith(new URL('documents/', location.href).pathname)) throw new Error('Invalid document path');
      const row = document.createElement('article'); row.className = 'document-row';
      const info = document.createElement('div');
      const heading = document.createElement('h3'); heading.textContent = en ? (doc.titleEn || doc.title) : doc.title;
      info.append(heading);
      const description = en ? (doc.descriptionEn || doc.description) : doc.description;
      if (description) { const p = document.createElement('p'); p.textContent = description; info.append(p); }
      const link = document.createElement('a'); link.className = 'button'; link.href = url.href; link.download = '';
      link.textContent = en ? 'Download' : 'ดาวน์โหลด'; link.setAttribute('aria-label', `${link.textContent} ${heading.textContent}`);
      row.append(info, link); return row;
    });
    if (rows.length) list.replaceChildren(...rows);
  }).catch(() => {
    list.textContent = en ? 'Unable to load documents. Please refresh the page.' : 'ไม่สามารถโหลดรายการเอกสารได้ กรุณาลองรีเฟรชหน้าเว็บ';
  });
})();
