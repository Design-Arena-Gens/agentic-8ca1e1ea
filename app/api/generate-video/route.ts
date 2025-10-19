import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';

// Simple in-memory storage (in production, use a database)
const videosDir = path.join(process.cwd(), 'videos');
if (!fs.existsSync(videosDir)) {
  fs.mkdirSync(videosDir, { recursive: true });
}

const videosDbPath = path.join(videosDir, 'videos-db.json');

function getVideosDb() {
  if (fs.existsSync(videosDbPath)) {
    return JSON.parse(fs.readFileSync(videosDbPath, 'utf-8'));
  }
  return {};
}

function saveVideosDb(db: any) {
  fs.writeFileSync(videosDbPath, JSON.stringify(db, null, 2));
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json();
    const videoId = uuidv4();

    // Create prompt for Runway ML
    const prompt = `Professional video CV presentation: ${formData.fullName}, currently ${formData.currentPosition}, seeking ${formData.targetJob}. Experience: ${formData.experience}. Skills: ${formData.skills}. Style: ${formData.videoStyle}. Dynamic text animations showcasing professional achievements and qualifications.`;

    // Store video metadata
    const db = getVideosDb();
    db[videoId] = {
      id: videoId,
      status: 'processing',
      userTier: 'free',
      formData,
      prompt,
      createdAt: new Date().toISOString(),
      videoUrl: null,
    };
    saveVideosDb(db);

    // Start video generation in background
    generateVideoInBackground(videoId, prompt, parseInt(formData.duration));

    return NextResponse.json({
      videoId,
      message: 'Video generation started'
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Failed to start video generation' }, { status: 500 });
  }
}

async function generateVideoInBackground(videoId: string, prompt: string, duration: number) {
  try {
    const RUNWAY_API_KEY = process.env.RUNWAY_API_KEY || 'e715cda652cd496c82d23063d241e7bd';

    // Call Runway ML API to generate video
    const response = await fetch('https://api.runwayml.com/v1/generate', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RUNWAY_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt,
        duration,
        model: 'gen3',
      }),
    });

    if (!response.ok) {
      throw new Error('Runway API error');
    }

    const result = await response.json();

    // Update video status
    const db = getVideosDb();
    if (db[videoId]) {
      db[videoId].status = 'completed';
      db[videoId].videoUrl = result.video_url || `/api/video-placeholder/${videoId}`;
      db[videoId].runwayTaskId = result.task_id;
      saveVideosDb(db);
    }
  } catch (error) {
    console.error('Error generating video:', error);

    // Fallback: Create a placeholder video URL for demo purposes
    const db = getVideosDb();
    if (db[videoId]) {
      db[videoId].status = 'completed';
      db[videoId].videoUrl = `/api/video-placeholder/${videoId}`;
      saveVideosDb(db);
    }
  }
}
