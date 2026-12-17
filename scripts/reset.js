// Usuwa zapisane dane. Przy następnym wejściu aplikacja utworzy dane startowe.
import fs from 'node:fs';
fs.rmSync(process.env.DANE_KATALOG || 'data', { recursive: true, force: true });
console.log('Przywrócono dane startowe.');
