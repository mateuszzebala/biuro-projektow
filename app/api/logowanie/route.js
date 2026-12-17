import { zaloguj, tresc, odp } from '@/lib/serwer.js';
export async function POST(req) { const t = await tresc(req); return odp(t && (await zaloguj(t.email, t.haslo))); }
