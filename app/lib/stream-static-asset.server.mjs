import {createReadStream} from 'node:fs';
import {pipeline} from 'node:stream/promises';

export async function streamStaticAsset(filePath, response) {
  try {
    await pipeline(createReadStream(filePath), response);
  } catch {
    // pipeline tears down both streams when a client disconnects or a read fails.
    // The response has already started, so the caller must not fall through to SSR.
  }
}
