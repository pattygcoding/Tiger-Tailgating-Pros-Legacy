// Google Cloud Storage (server only). Uses the ambient service account on
// Cloud Run, or GOOGLE_APPLICATION_CREDENTIALS / default credentials locally.
import { Storage } from '@google-cloud/storage';

let storageClient = null;

export function isGoogleCloudStorageConfigured() {
  return Boolean(process.env.GOOGLE_CLOUD_STORAGE_BUCKET);
}

export function getStorage() {
  if (!isGoogleCloudStorageConfigured()) return null;
  if (!storageClient) {
    storageClient = new Storage({
      projectId: process.env.GOOGLE_CLOUD_PROJECT || undefined,
    });
  }
  return storageClient;
}

/**
 * Uploads a buffer to the configured bucket and returns its public URL.
 */
export async function uploadFile(buffer, destination, contentType) {
  const storage = getStorage();
  if (!storage) throw new Error('Google Cloud Storage is not configured.');

  const bucket = storage.bucket(process.env.GOOGLE_CLOUD_STORAGE_BUCKET);
  const file = bucket.file(destination);

  await file.save(buffer, {
    contentType,
    resumable: false,
    public: true,
    metadata: { cacheControl: 'public, max-age=31536000, immutable' },
  });

  return `https://storage.googleapis.com/${bucket.name}/${destination}`;
}
