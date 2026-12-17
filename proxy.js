import { NextResponse } from 'next/server';
// Bez ciasteczka sesji kierujemy na logowanie. Właściwe sprawdzenie sesji robi serwer w lib/serwer.js.
export function proxy(req) {
  if (!req.cookies.get('sesja')) return NextResponse.redirect(new URL('/logowanie', req.url));
}
export const config = { matcher: ['/((?!api|_next|fonts|logowanie|odpowiedz|icon.svg).*)'] };
