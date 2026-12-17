import { zapiszPlik, odp } from '@/lib/serwer.js';
export async function POST(req) { return odp(await zapiszPlik(req)); }
