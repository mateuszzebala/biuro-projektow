import { stanSesji, odp } from '@/lib/serwer.js';
export async function GET() { return odp((await stanSesji()) || { blad: 'Zaloguj się ponownie.', status: 401 }); }
