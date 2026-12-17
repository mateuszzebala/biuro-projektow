import './globals.css';
import { Dostawca } from '@/lib/store.js';
import { stanSesji } from '@/lib/serwer.js';
import Rama from '@/components/Rama.js';
export const metadata = { title: 'Biuro projektów', description: 'Od naboru do zespołu projektowego.' };
export default async function Layout({ children }) { const s = await stanSesji(); return <html lang="pl"><body><Dostawca poczatek={s}><Rama>{children}</Rama></Dostawca></body></html>; }
