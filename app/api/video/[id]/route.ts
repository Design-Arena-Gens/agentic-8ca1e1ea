import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const videosDbPath = path.join(process.cwd(), 'videos', 'videos-db.json');

function getVideosDb() {
  if (fs.existsSync(videosDbPath)) {
    return JSON.parse(fs.readFileSync(videosDbPath, 'utf-8'));
  }
  return {};
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = getVideosDb();
    const video = db[params.id];

    if (!video) {
      return NextResponse.json({ error: 'Video not found' }, { status: 404 });
    }

    return NextResponse.json(video);
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Failed to fetch video' }, { status: 500 });
  }
}
