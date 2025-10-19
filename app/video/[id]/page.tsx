'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import QRCode from 'qrcode';

interface VideoData {
  id: string;
  videoUrl: string;
  status: string;
  userTier: string;
  createdAt: string;
}

export default function VideoPage() {
  const params = useParams();
  const router = useRouter();
  const [videoData, setVideoData] = useState<VideoData | null>(null);
  const [qrCode, setQrCode] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const response = await fetch(`/api/video/${params.id}`);
        const data = await response.json();

        if (data.error) {
          setError(data.error);
          setLoading(false);
          return;
        }

        setVideoData(data);

        // Generate QR code for Pro users
        if (data.userTier === 'pro') {
          const url = `${window.location.origin}/video/${params.id}`;
          const qr = await QRCode.toDataURL(url);
          setQrCode(qr);
        }

        setLoading(false);
      } catch (err) {
        setError('Failed to load video');
        setLoading(false);
      }
    };

    if (params.id) {
      fetchVideo();
      // Poll for video status if still processing
      const interval = setInterval(fetchVideo, 5000);
      return () => clearInterval(interval);
    }
  }, [params.id]);

  const handleDownload = async () => {
    if (!videoData || videoData.userTier !== 'pro') {
      alert('Download is only available for Pro users. Upgrade to Pro to download your video!');
      return;
    }

    try {
      const response = await fetch(videoData.videoUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `vidcv-${videoData.id}.mp4`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      alert('Failed to download video');
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="header">
          <h1>AI VidCV</h1>
        </div>
        <div className="card">
          <div className="loading">
            <div className="spinner"></div>
            <p>Generating your video CV with AI...</p>
            <div className="status info">
              This may take 1-2 minutes. Please wait while we create something amazing!
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="header">
          <h1>AI VidCV</h1>
        </div>
        <div className="card">
          <div className="status error">{error}</div>
          <button onClick={() => router.push('/')} className="btn btn-primary">
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  if (!videoData) {
    return (
      <div className="container">
        <div className="header">
          <h1>AI VidCV</h1>
        </div>
        <div className="card">
          <div className="status error">Video not found</div>
          <button onClick={() => router.push('/')} className="btn btn-primary">
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  if (videoData.status === 'processing') {
    return (
      <div className="container">
        <div className="header">
          <h1>AI VidCV</h1>
        </div>
        <div className="card">
          <div className="loading">
            <div className="spinner"></div>
            <p>Your video is being processed...</p>
            <div className="status info">
              Almost there! The AI is putting the finishing touches on your video CV.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="header">
        <h1>AI VidCV</h1>
        <p>Your Video CV is Ready!</p>
      </div>

      <a href="/" className="back-btn">← Create Another Video CV</a>

      <div className="card">
        <div className="video-result">
          <div className="video-container">
            <video controls autoPlay loop>
              <source src={videoData.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            {videoData.userTier === 'free' && (
              <div className="watermark">AI VidCV</div>
            )}
          </div>

          <div className="status success">
            Your video CV has been generated successfully!
          </div>

          {videoData.userTier === 'pro' && qrCode && (
            <div className="qr-code">
              <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Share via QR Code</h3>
              <img src={qrCode} alt="QR Code" />
              <p style={{ marginTop: '1rem', color: '#666' }}>
                Scan this code to share your video CV on mobile devices
              </p>
            </div>
          )}

          <div className="action-buttons">
            {videoData.userTier === 'pro' ? (
              <>
                <button onClick={handleDownload} className="btn btn-primary">
                  Download Video
                </button>
                <button onClick={() => router.push('/')} className="btn btn-secondary">
                  Create New Video
                </button>
              </>
            ) : (
              <>
                <button onClick={handleDownload} className="btn btn-secondary">
                  Download (Pro Only)
                </button>
                <button onClick={() => router.push('/')} className="btn btn-secondary">
                  Create New Video
                </button>
              </>
            )}
          </div>

          {videoData.userTier === 'free' && (
            <div className="card" style={{ marginTop: '2rem', background: '#f5f5f5' }}>
              <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Upgrade Your Experience</h3>
              <p style={{ marginBottom: '1rem' }}>
                Want to remove the watermark, add QR codes, and download your videos? Upgrade now!
              </p>
              <div className="pricing-tiers">
                <div className="pricing-card">
                  <h3>Premium</h3>
                  <div className="price">$19<span style={{ fontSize: '1rem' }}>/mo</span></div>
                  <ul>
                    <li>No watermark</li>
                    <li>Professional editing</li>
                    <li>Custom duration</li>
                    <li>Multiple styles</li>
                  </ul>
                  <a
                    href="https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-6EB31958C8033350MNB72GPQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ textDecoration: 'none', display: 'block' }}
                  >
                    Upgrade to Premium
                  </a>
                </div>

                <div className="pricing-card featured">
                  <h3>Pro</h3>
                  <div className="price">$39<span style={{ fontSize: '1rem' }}>/mo</span></div>
                  <ul>
                    <li>All Premium features</li>
                    <li>QR code generation</li>
                    <li>HD downloads</li>
                    <li>Unlimited revisions</li>
                  </ul>
                  <a
                    href="https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-3T754046CH3263111NB72RVI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ textDecoration: 'none', display: 'block' }}
                  >
                    Upgrade to Pro
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
