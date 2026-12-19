import { NextRequest, NextResponse } from 'next/server';
import { appendFile, mkdir } from 'fs/promises';
import path from 'path';

// Reçoit un feedback et l'écrit dans data/feedback.jsonl.
// À remplacer plus tard par un appel à ta base de données / ton API.
export async function POST(req: NextRequest) {
  if (!req.headers.get('authorization')) {
    return NextResponse.json({ error: 'non authentifié' }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const rating = Number(body?.rating);
  if (!['yowyob', 'ksm'].includes(body?.app) || !body?.service || !(rating >= 1 && rating <= 5)) {
    return NextResponse.json({ error: 'données invalides' }, { status: 400 });
  }

  const entry = {
    at: new Date().toISOString(),
    user: String(body.user ?? 'inconnu'),
    app: String(body.app),
    service: String(body.service).slice(0, 120),
    rating,
    topics: Array.isArray(body.topics) ? body.topics.map(String) : [],
    comment: String(body.comment ?? '').slice(0, 2000),
  };

  const dir = path.join(process.cwd(), 'data');
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, 'feedback.jsonl'), JSON.stringify(entry) + '\n');

  return NextResponse.json({ ok: true });
}
