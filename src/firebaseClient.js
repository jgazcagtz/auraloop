const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const hasFirebaseConfig = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.messagingSenderId &&
    firebaseConfig.appId,
);

let firebaseServices;

async function getFirebaseServices() {
  if (!hasFirebaseConfig) return null;
  if (firebaseServices) return firebaseServices;

  const [{ initializeApp, getApps }, authModule, firestoreModule] = await Promise.all([
    import('firebase/app'),
    import('firebase/auth'),
    import('firebase/firestore'),
  ]);
  const { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } = authModule;
  const { doc, getFirestore, serverTimestamp, setDoc } = firestoreModule;

  const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  firebaseServices = {
    app,
    auth,
    db,
    provider,
    onAuthStateChanged,
    signInWithPopup,
    signOut,
    doc,
    serverTimestamp,
    setDoc,
  };
  return firebaseServices;
}

export function subscribeToAuraAuth(callback) {
  if (!hasFirebaseConfig) {
    callback(null);
    return () => {};
  }

  let unsubscribe = () => {};
  let cancelled = false;

  getFirebaseServices()
    .then((services) => {
      if (cancelled || !services) return;
      unsubscribe = services.onAuthStateChanged(services.auth, callback);
    })
    .catch(() => callback(null));

  return () => {
    cancelled = true;
    unsubscribe();
  };
}

export async function signInWithGoogle() {
  const services = await getFirebaseServices();
  if (!services) throw new Error('firebase_not_configured');
  return services.signInWithPopup(services.auth, services.provider);
}

export async function signOutAura() {
  const services = await getFirebaseServices();
  if (!services) return;
  await services.signOut(services.auth);
}

export async function upsertAuraUser(user, profile = {}) {
  const services = await getFirebaseServices();
  if (!services || !user) return;

  await services.setDoc(
    services.doc(services.db, 'users', user.uid),
    {
      uid: user.uid,
      email: user.email || null,
      displayName: user.displayName || null,
      photoURL: user.photoURL || null,
      provider: 'google',
      market: 'latam',
      product: 'auraloop',
      lastSeenAt: services.serverTimestamp(),
      ...profile,
    },
    { merge: true },
  );
}

export async function writeAuraEvent(userId, eventName, payload = {}) {
  const services = await getFirebaseServices();
  if (!services || !userId) return;

  const eventId = `${Date.now()}-${eventName}`;
  await services.setDoc(services.doc(services.db, 'users', userId, 'events', eventId), {
    eventName,
    payload,
    createdAt: services.serverTimestamp(),
  });
}
