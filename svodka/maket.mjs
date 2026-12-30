#!/usr/bin/env node
/* Макет к вопросу на карточке: node maket.mjs <корень сайта> <картинка png, jpg или webp> [ещё…]
   Репозиторий открытый, поэтому кладём туда только шифр: svodka/m/<номер>.bin, AES-256-GCM, у каждой картинки свой ключ.
   Печатает метку «+макет …» для строки дела в черновике FRANMER-DELA. Ключ только в ней: на сайт, в описание правки и в чат его не писать.
   Данные клиентов и закупку не класть и так. */
import fs from 'fs'; import path from 'path'; import { webcrypto as C } from 'crypto';
const [R, ...F] = process.argv.slice(2), hex = b => Buffer.from(b).toString('hex');
if (!R || !F.length || !fs.existsSync(path.join(R, 'svodka', 'index.html'))) { console.error('node maket.mjs <корень сайта> <картинка>…'); process.exit(2) }
const L = F.map(f => { const b = fs.readFileSync(f);
  if (!(hex(b.subarray(0, 4)) === '89504e47' || hex(b.subarray(0, 3)) === 'ffd8ff' || b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP')) { console.error('не картинка: ' + path.basename(f)); process.exit(3) }
  if (b.length > 3e6) { console.error('больше 3 МБ, уменьши: ' + path.basename(f)); process.exit(3) }
  return [f, b] });
fs.mkdirSync(path.join(R, 'svodka', 'm'), { recursive: true });
for (const [f, b] of L) {
  const id = hex(C.getRandomValues(new Uint8Array(8))), k = C.getRandomValues(new Uint8Array(32)), iv = C.getRandomValues(new Uint8Array(12));
  const z = await C.subtle.encrypt({ name: 'AES-GCM', iv }, await C.subtle.importKey('raw', k, 'AES-GCM', false, ['encrypt']), b);
  fs.writeFileSync(path.join(R, 'svodka', 'm', id + '.bin'), Buffer.concat([iv, Buffer.from(z)]));
  console.log(path.basename(f) + ':  +макет ' + id + ':' + hex(k));
}
