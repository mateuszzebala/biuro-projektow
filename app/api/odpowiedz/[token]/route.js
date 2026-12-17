import { linkOdpowiedz, tresc, odp } from '@/lib/serwer.js';
export async function POST(req, { params }) { const { token } = await params; const t = await tresc(req); return odp(t && linkOdpowiedz(token, t)); }
