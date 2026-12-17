import { wyloguj, tresc, odp } from '@/lib/serwer.js';
export async function POST(req) { const t = await tresc(req); if (t) await wyloguj(); return odp(t && { ok: true }); }
