import { wykonajAkcje, tresc, odp } from '@/lib/serwer.js';
export async function POST(req) { const t = await tresc(req); return odp(t && (await wykonajAkcje(String(t.nazwa), t.dane || {}))); }
