import { odczytajPlik } from '@/lib/serwer.js';
export async function GET(req, { params }) { return odczytajPlik((await params).id); }
