/// <reference types="vite/client" />

declare module 'firebase/app' {
  export function initializeApp(config: any): any;
  export function getApps(): any[];
}
declare module 'firebase/auth' {
  export function getAuth(app: any): any;
  export function onAuthStateChanged(auth: any, cb: (u: any) => void): () => void;
  export function signInAnonymously(auth: any): Promise<any>;
  export function signInWithEmailAndPassword(auth: any, email: string, password: string): Promise<any>;
  export function signOut(auth: any): Promise<void>;
  export type User = any;
}
declare module 'firebase/firestore' {
  export function getFirestore(app: any): any;
  export function doc(db: any, path: string, id?: string): any;
  export function collection(db: any, path: string): any;
  export function query(...args: any[]): any;
  export function orderBy(field: string, dir?: string): any;
  export function onSnapshot(ref: any, cb: (snap: any) => void, err?: (e: any) => void): () => void;
  export function getDocs(q: any): Promise<any>;
  export function getDoc(ref: any): Promise<any>;
  export function setDoc(ref: any, data: any, opts?: any): Promise<void>;
  export function updateDoc(ref: any, data: any): Promise<void>;
  export function deleteDoc(ref: any): Promise<void>;
  export function writeBatch(db: any): any;
}
declare module 'firebase/functions' {
  export function getFunctions(app: any): any;
  export function httpsCallable(functions: any, name: string): any;
}

interface ImportMetaEnv {
  VITE_FIREBASE_API_KEY?: string;
  VITE_FIREBASE_AUTH_DOMAIN?: string;
  VITE_FIREBASE_PROJECT_ID?: string;
  VITE_FIREBASE_STORAGE_BUCKET?: string;
  VITE_FIREBASE_MESSAGING_SENDER_ID?: string;
  VITE_FIREBASE_APP_ID?: string;
  VITE_ADMIN_EMAIL?: string;
}
interface ImportMeta {
  env: ImportMetaEnv;
}
