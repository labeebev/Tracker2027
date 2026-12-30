// Sign-in, and saving to Firebase. The page itself is in index.html.
const V = 'https://www.gstatic.com/firebasejs/13.5.1/';
const $ = id => document.getElementById(id);
const say = t => { $('lm').textContent = t; };

const problems = {
  'auth/invalid-credential': 'Wrong email or password.',
  'auth/invalid-email': 'Check the email address.',
  'auth/too-many-requests': 'Too many tries. Wait a few minutes and try again.',
  'auth/network-request-failed': 'No internet connection.',
  'auth/operation-not-allowed': 'Turn on Email/Password sign-in in Firebase.'
};

async function start() {
  if (typeof firebaseConfig === 'undefined' || firebaseConfig.apiKey === 'PASTE_HERE')
    return say('Setup is not finished. Paste your Firebase details into config.js.');

  const [{ initializeApp }, A, F] = await Promise.all(
    ['firebase-app.js', 'firebase-auth.js', 'firebase-firestore.js'].map(f => import(V + f)));
  const app = initializeApp(firebaseConfig), auth = A.getAuth(app);
  // Keeps a copy on the device, so ticks made without internet are sent later.
  const store = F.initializeFirestore(app, {
    localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() })
  });

  $('lf').onsubmit = async e => {
    e.preventDefault();
    say('Signing in…');
    try {
      await A.signInWithEmailAndPassword(auth, $('le').value.trim(), $('lp').value);
      $('lp').value = '';
    } catch (err) { say(problems[err.code] || 'Could not sign in (' + err.code + ').'); }
  };
  document.addEventListener('click', e => {
    if (e.target.id === 'out') A.signOut(auth).then(() => location.reload());
  });

  A.onAuthStateChanged(auth, user => {
    $('login').hidden = !!user;
    $('lb').disabled = false;
    if (!user) return say('');
    const base = 'users/' + user.uid + '/';
    // Firebase confirms a write only when online. Without a reply in 3 seconds,
    // carry on: the write is already kept on this device.
    const sent = p => Promise.race([p, new Promise(r => setTimeout(r, 3000))]);
    const doc = path => {
      const r = F.doc(store, base + path);
      return {
        id: r.id,
        get: async () => ({ exists: true }),  // update() below also creates
        set: d => sent(F.setDoc(r, d)),
        update: d => sent(F.setDoc(r, d, { merge: true })),
        delete: () => sent(F.deleteDoc(r))
      };
    };
    window.storageReady({
      doc,
      collection: c => ({
        doc: () => doc(c + '/' + F.doc(F.collection(store, base + c)).id),
        onSnapshot: (next, error) => F.onSnapshot(F.collection(store, base + c), s => next({
          docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })),
          metadata: { fromCache: false }
        }), error)
      })
    });
  });
}
start().catch(() => say('Could not load. Check your internet and open the page again.'));
