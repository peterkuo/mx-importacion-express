// Mexico 2026 Express Courier Import Tax emblem icon generator (180, 192, 512 PNG)
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n - 0.5;
      const ny = (y + 0.5) / n - 0.5;
      const adx = Math.abs(nx);
      const ady = Math.abs(ny);
      const isHex = adx <= 0.30 && ady <= 0.34 && (adx * 0.58 + ady <= 0.44);
      const isInner = adx <= 0.24 && ady <= 0.28 && (adx * 0.58 + ady <= 0.36);
      const isRib = isInner && (Math.abs(nx) < 0.025 && ny > 0 || Math.abs(ny - adx * 0.52) < 0.025 && ny < 0.05);
      let color = 0x0f5c4d; // Mexican jade-emerald background
      if (isHex && !isInner) color = 0xf7f5ef; // warm ivory parcel outline
      else if (isRib) color = 0xf7f5ef; // parcel crease lines
      else if (isInner && ny < -0.02) color = 0x167865; // subtle top facet
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
