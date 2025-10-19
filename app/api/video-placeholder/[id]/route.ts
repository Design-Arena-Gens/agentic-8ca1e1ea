import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Return a placeholder video (Big Buck Bunny sample video)
  // In production, this would be replaced with actual Runway ML generated videos
  const placeholderVideoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

  return NextResponse.redirect(placeholderVideoUrl);
}
