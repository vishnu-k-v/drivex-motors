import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

function createPng(width, height, r, g, b) {
  // PNG signature
  const signature = Buffer.from([137, 80, 78, 72, 13, 10, 26, 10]);

  // IHDR chunk
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type 6: RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const ihdrChunk = createChunk('IHDR', ihdr);

  // IDAT chunk (Raw uncompressed scanlines with filter byte 0)
  const rowSize = 1 + width * 4;
  const rawData = Buffer.alloc(rowSize * height);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * rowSize;
    rawData[rowOffset] = 0; // filter type: None

    for (let x = 0; x < width; x++) {
      const pixelOffset = rowOffset + 1 + x * 4;
      
      // Calculate distance from center for radial gradient
      const cx = width / 2;
      const cy = height / 2;
      const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2) / (width / 2);
      
      // Rounded corner radius check (approx 20% radius)
      const cornerRadius = width * 0.22;
      let inCorner = false;
      if (x < cornerRadius && y < cornerRadius) {
        inCorner = Math.sqrt((x - cornerRadius) ** 2 + (y - cornerRadius) ** 2) > cornerRadius;
      } else if (x > width - cornerRadius && y < cornerRadius) {
        inCorner = Math.sqrt((x - (width - cornerRadius)) ** 2 + (y - cornerRadius) ** 2) > cornerRadius;
      } else if (x < cornerRadius && y > height - cornerRadius) {
        inCorner = Math.sqrt((x - cornerRadius) ** 2 + (y - (height - cornerRadius)) ** 2) > cornerRadius;
      } else if (x > width - cornerRadius && y > height - cornerRadius) {
        inCorner = Math.sqrt((x - (width - cornerRadius)) ** 2 + (y - (height - cornerRadius)) ** 2) > cornerRadius;
      }

      if (inCorner) {
        rawData[pixelOffset] = 0;
        rawData[pixelOffset + 1] = 0;
        rawData[pixelOffset + 2] = 0;
        rawData[pixelOffset + 3] = 0;
      } else {
        // Gradient from indigo #6366f1 to violet/pink #ec4899
        const factor = (x + y) / (width + height);
        rawData[pixelOffset] = Math.floor(99 * (1 - factor) + 236 * factor); // R
        rawData[pixelOffset + 1] = Math.floor(102 * (1 - factor) + 72 * factor); // G
        rawData[pixelOffset + 2] = Math.floor(241 * (1 - factor) + 153 * factor); // B
        rawData[pixelOffset + 3] = 255; // Alpha
      }
    }
  }

  const compressed = zlib.deflateSync(rawData);
  const idatChunk = createChunk('IDAT', compressed);

  // IEND chunk
  const iendChunk = createChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function createChunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);

  const typeBuffer = Buffer.from(type, 'ascii');
  const body = Buffer.concat([typeBuffer, data]);

  const crc = Buffer.alloc(4);
  crc.writeInt32BE(crc32(body), 0);

  return Buffer.concat([length, body, crc]);
}

// Simple CRC32 table
const crcTable = [];
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    if (c & 1) {
      c = 0xedb88320 ^ (c >>> 1);
    } else {
      c = c >>> 1;
    }
  }
  crcTable[n] = c;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return crc ^ 0xffffffff;
}

const iconsDir = path.resolve('public/icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

fs.writeFileSync(path.join(iconsDir, 'icon-192x192.png'), createPng(192, 192));
fs.writeFileSync(path.join(iconsDir, 'icon-512x512.png'), createPng(512, 512));
fs.writeFileSync(path.resolve('public/apple-touch-icon.png'), createPng(180, 180));
fs.writeFileSync(path.resolve('public/favicon.ico'), createPng(32, 32));

console.log('Successfully generated PWA PNG icons!');
