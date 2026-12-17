import { linkOdczyt } from '@/lib/serwer.js';
import StronaLinku from '@/components/Odpowiedz.js';
export const metadata = { title: 'Odpowiedź na zaproszenie', referrer: 'no-referrer', robots: 'noindex' };
export const dynamic = 'force-dynamic';
export default async function Strona({ params }) { const { token } = await params; return <StronaLinku token={token} start={linkOdczyt(token, true)} />; }
