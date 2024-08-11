import { NextResponse } from 'next/server';
import data from '@/config/datapack.json';
import { getDb } from '@/lib/firebase/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// POST /api/bookings -- persists a submitted tailgate package booking to Firestore.
export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const missing = (data.required_fields || []).filter((field) => !payload?.[field]);
  if (missing.length) {
    return NextResponse.json(
      { error: 'Missing required fields.', missing },
      { status: 400 }
    );
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json(
      {
        error:
          'Firebase is not configured on the server. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY.',
      },
      { status: 503 }
    );
  }

  try {
    const ref = await db.collection('bookings').add({
      ...payload,
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true, id: ref.id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to save booking.', detail: String(err?.message || err) },
      { status: 500 }
    );
  }
}
