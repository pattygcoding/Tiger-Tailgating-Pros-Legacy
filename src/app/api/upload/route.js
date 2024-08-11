import { NextResponse } from 'next/server';
import {
  isGoogleCloudStorageConfigured,
  uploadFile,
} from '@/lib/google-cloud/storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// POST /api/upload -- uploads an image to Google Cloud Storage.
// Accepts multipart/form-data with a "file" field and returns its public URL.
export async function POST(request) {
  if (!isGoogleCloudStorageConfigured()) {
    return NextResponse.json(
      { error: 'Google Cloud Storage is not configured (set GOOGLE_CLOUD_STORAGE_BUCKET).' },
      { status: 503 }
    );
  }

  let form;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json(
      { error: 'Expected multipart/form-data with a "file" field.' },
      { status: 400 }
    );
  }

  const file = form.get('file');
  if (!file || typeof file === 'string') {
    return NextResponse.json({ error: 'No file provided (field "file").' }, { status: 400 });
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const destination = `uploads/${Date.now()}-${safeName}`;
    const url = await uploadFile(
      buffer,
      destination,
      file.type || 'application/octet-stream'
    );
    return NextResponse.json({ ok: true, url }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: 'Upload failed.', detail: String(err?.message || err) },
      { status: 500 }
    );
  }
}
