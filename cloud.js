// Live results for the parent, stored in Firebase (Firestore).
// FB_CONFIG is the "firebaseConfig" block from the Firebase console. It is not a secret:
// Firebase web config is meant to sit in public pages; access is controlled by the
// Firestore security rules (Niki's phone may only write results, only the parent's
// Google account may read them).
window.FB_CONFIG = null;

(function () {
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const FIELDS = ['title', 'added', 'grade', 'bestGrade', 'prize', 'first', 'last', 'tries', 'updated'];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function val(v) {
    if (typeof v === 'boolean') return { booleanValue: v };
    if (typeof v === 'number' && Number.isInteger(v)) return { integerValue: String(v) };
    if (typeof v === 'number') return { doubleValue: v };
    return { stringValue: String(v ?? '') };
  }

  async function token() {
    const C = window.FB_CONFIG, now = Date.now();
    CTX.DB.fb = CTX.DB.fb || {};
    const t = CTX.DB.fb;
    if (t.id && t.exp > now + 60000) return t.id;
    let r, j;
    if (t.refresh) {
      r = await fetch('https://securetoken.googleapis.com/v1/token?key=' + C.apiKey, {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(t.refresh)
      });
      if (r.ok) { j = await r.json(); t.id = j.id_token; t.refresh = j.refresh_token; t.exp = now + j.expires_in * 1000; CTX.save(); return t.id; }
    }
    r = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + C.apiKey, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true })
    });
    if (!r.ok) throw new Error('signup ' + r.status);
    j = await r.json();
    t.id = j.idToken; t.refresh = j.refreshToken; t.exp = now + j.expiresIn * 1000; CTX.save();
    return t.id;
  }

  // Send every finished exercise whose grade the cloud doesn't have yet.
  window.cloudSync = async function () {
    const C = window.FB_CONFIG;
    if (!C || !window.fetch || cloudSync.busy) return;
    const todo = CTX.EX.filter(x => { const d = CTX.DB.done[x.id]; return d && d.cloud !== d.grade + '/' + d.tries; });
    if (!todo.length) return;
    cloudSync.busy = 1;
    try {
      const id = await token();
      for (const x of todo) {
        const d = CTX.DB.done[x.id];
        const rec = { title: x.title, added: x.added || '', grade: d.grade, bestGrade: d.bestGrade || d.grade, prize: !!d.prize, first: d.first || '', last: d.last || '', tries: d.tries || 1, updated: new Date().toISOString() };
        const fields = {}; FIELDS.forEach(k => fields[k] = val(rec[k]));
        const url = 'https://firestore.googleapis.com/v1/projects/' + C.projectId + '/databases/(default)/documents/results/' + encodeURIComponent(x.id);
        const r = await fetch(url, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + id }, body: JSON.stringify({ fields }) });
        if (!r.ok) throw new Error('write ' + r.status);
        d.cloud = d.grade + '/' + d.tries; CTX.save();
      }
    } catch (e) { console.warn('cloud sync', e); }
    cloudSync.busy = 0;
  };
  addEventListener('online', () => window.cloudSync());

  // Parent page (#parent): sign in with Google, see Niki's live results.
  window.parentView = async function (app) {
    CTX.clearCur(); document.title = 'מעקב להורים';
    const top = `<div class="row" style="color:var(--brown)"><a class="back" href="#" aria-label="חזרה">›</a><h1 style="margin:0;font:700 clamp(38px,8vw,50px)/1 'Amatic SC',Rubik,sans-serif">מעקב חי להורים</h1></div>`;
    const C = window.FB_CONFIG;
    if (!C) { app.innerHTML = top + `<section class="card"><p>המעקב החי עוד לא הופעל.</p></section>`; return; }
    app.innerHTML = top + `<section class="card"><p>טוען…</p></section>`;
    let A, F;
    try {
      const appMod = await import(SDK + 'firebase-app.js');
      A = await import(SDK + 'firebase-auth.js');
      F = await import(SDK + 'firebase-firestore.js');
      const fa = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(C);
      const auth = A.getAuth(fa), db = F.getFirestore(fa);
      A.onAuthStateChanged(auth, user => {
        if (!user || user.isAnonymous) {
          app.innerHTML = top + `<section class="card"><h2>כניסה להורה</h2><p class="sub">כאן רואים בזמן אמת כל תרגיל ש${CTX.NAME} סיים, עם התאריך והציון.</p><button class="btn" id="gin">כניסה עם חשבון Google</button><p class="sub" id="err" style="margin-top:10px"></p></section>`;
          app.querySelector('#gin').onclick = () => A.signInWithPopup(auth, new A.GoogleAuthProvider()).catch(e => { app.querySelector('#err').textContent = 'הכניסה לא הצליחה: ' + (e.code || e.message); });
          return;
        }
        app.innerHTML = top + `<section class="card"><p>טוען תוצאות…</p></section>`;
        F.onSnapshot(F.collection(db, 'results'), snap => {
          const R = {}; snap.forEach(doc => R[doc.id] = doc.data());
          const fmtD = s => { if (!s) return ''; const d = new Date(s); return isNaN(d) ? esc(s) : d.toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric' }) + ' ' + d.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }); };
          const n = CTX.EX.filter(x => R[x.id]).length;
          app.innerHTML = top + `<section class="card"><h2>התוצאות של ${CTX.NAME}</h2><p class="sub">${n} מתוך ${CTX.EX.length} תרגילים הושלמו. הרשימה מתעדכנת לבד כש${CTX.NAME} מסיים תרגיל.</p>
          <div style="display:grid;gap:8px">${CTX.EX.map(x => { const r = R[x.id]; return `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:8px"><span><span class="en">${esc(x.title)}</span> <small style="color:var(--mute)">${x.added ? '(' + x.added.split('-').reverse().slice(0, 2).map(Number).join('.') + ')' : ''}</small></span><span>${r ? `<b>ציון ${esc(r.grade)}</b>${r.prize ? ' 🏆' : ''} <small style="color:var(--mute)">· הושלם ${fmtD(r.first)}${r.tries > 1 ? ' · ' + esc(r.tries) + ' בדיקות' : ''}</small>` : '<small style="color:var(--mute)">עוד לא הושלם</small>'}</span></div>`; }).join('')}</div>
          <p class="sub" style="margin-top:12px">מחובר כ־${esc(user.email)} · <button class="en" id="out" style="text-decoration:underline;color:var(--mute)">יציאה</button></p></section>`;
          app.querySelector('#out').onclick = () => A.signOut(auth);
        }, e => { app.innerHTML = top + `<section class="card"><p>אין הרשאה לקרוא את התוצאות עם החשבון ${esc(user.email)}.</p><button class="btn alt" id="out">להתחבר עם חשבון אחר</button></section>`; app.querySelector('#out').onclick = () => A.signOut(auth); });
      });
    } catch (e) {
      app.innerHTML = top + `<section class="card"><p>לא הצלחתי לטעון את המעקב: ${esc(e.message)}</p></section>`;
    }
  };
})();
