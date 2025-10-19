'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    currentPosition: '',
    targetJob: '',
    experience: '',
    skills: '',
    videoStyle: 'professional',
    duration: '10',
    additionalInfo: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.videoId) {
        router.push(`/video/${data.videoId}`);
      } else {
        alert('Error generating video. Please try again.');
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error generating video. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>AI VidCV</h1>
        <p>Transform Your CV into a Stunning Video with AI</p>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1.5rem', color: '#667eea' }}>Tell Us About Yourself</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Full Name *</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="currentPosition">Current Position *</label>
            <input
              type="text"
              id="currentPosition"
              name="currentPosition"
              value={formData.currentPosition}
              onChange={handleChange}
              placeholder="e.g., Software Engineer at Tech Corp"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="targetJob">Target Job/Career Goal *</label>
            <input
              type="text"
              id="targetJob"
              name="targetJob"
              value={formData.targetJob}
              onChange={handleChange}
              placeholder="e.g., Senior Full Stack Developer"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="experience">Professional Experience Summary *</label>
            <textarea
              id="experience"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="Briefly describe your key experiences and achievements"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="skills">Key Skills *</label>
            <textarea
              id="skills"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="List your most relevant skills (e.g., JavaScript, React, Project Management)"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="videoStyle">Video Style *</label>
            <select
              id="videoStyle"
              name="videoStyle"
              value={formData.videoStyle}
              onChange={handleChange}
              required
            >
              <option value="professional">Professional</option>
              <option value="creative">Creative</option>
              <option value="modern">Modern</option>
              <option value="minimal">Minimal</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="duration">Video Duration (seconds) *</label>
            <select
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              required
            >
              <option value="10">10 seconds (Free)</option>
              <option value="15">15 seconds (Free)</option>
              <option value="20">20 seconds (Free)</option>
            </select>
            <small style={{ color: '#666', marginTop: '0.5rem', display: 'block' }}>
              Free tier: max 20 seconds with watermark. Upgrade for longer videos!
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="additionalInfo">Additional Information</label>
            <textarea
              id="additionalInfo"
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleChange}
              placeholder="Any other details you'd like to include in your video CV"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Your Video CV...' : 'Generate My Video CV'}
          </button>
        </form>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1.5rem', color: '#667eea', textAlign: 'center' }}>Choose Your Plan</h2>
        <div className="pricing-tiers">
          <div className="pricing-card">
            <h3>Free</h3>
            <div className="price">$0</div>
            <ul>
              <li>Max 20 seconds video</li>
              <li>Basic video style</li>
              <li>AI VidCV watermark</li>
              <li>No QR code</li>
              <li>No download option</li>
            </ul>
            <button className="btn btn-secondary">Current Plan</button>
          </div>

          <div className="pricing-card featured">
            <h3>Premium</h3>
            <div className="price">$19<span style={{ fontSize: '1rem' }}>/mo</span></div>
            <ul>
              <li>Custom video duration</li>
              <li>Professional editing</li>
              <li>No watermark</li>
              <li>Multiple video styles</li>
              <li>Priority support</li>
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

          <div className="pricing-card">
            <h3>Pro</h3>
            <div className="price">$39<span style={{ fontSize: '1rem' }}>/mo</span></div>
            <ul>
              <li>All Premium features</li>
              <li>QR code generation</li>
              <li>Download in HD</li>
              <li>Unlimited revisions</li>
              <li>White-label option</li>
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
    </div>
  );
}
