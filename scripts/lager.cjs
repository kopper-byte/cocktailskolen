// Læser og skriver appens database direkte, så prøverne kan begynde med et fyldt barskab.
const aabn = `const db = await new Promise((ja, nej) => { const r = indexedDB.open('cocktailskolen'); r.onsuccess = () => ja(r.result); r.onerror = () => nej(r.error); });`;
exports.laes = (p) => p.evaluate(`(async () => { ${aabn}
  const data = {}; for (const b of db.objectStoreNames) data[b] = await new Promise((ja) => { const ud = {}; const r = db.transaction(b).objectStore(b).openCursor(); r.onsuccess = () => { const c = r.result; if (!c) return ja(ud); ud[c.key] = c.value; c.continue(); }; });
  db.close(); return { data }; })()`);
exports.skriv = async (p, kopi) => { await p.evaluate(`(async () => { ${aabn}
  const data = ${JSON.stringify(kopi.data)}; for (const b of db.objectStoreNames) { const t = db.transaction(b, 'readwrite'); for (const [id, v] of Object.entries(data[b] ?? {})) t.objectStore(b).put(v, id); await new Promise((ja, nej) => { t.oncomplete = ja; t.onerror = () => nej(t.error); }); }
  db.close(); })()`); await p.reload(); await p.waitForTimeout(150); };
