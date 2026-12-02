import { Link } from 'react-router-dom';
import { useAudio } from '../hooks/useAudio';
import profilePhoto from '../assets/MYphoto.jpeg';

export default function EngineeringTelemetry() {
  const { playHoverSound, playClickSound } = useAudio();

  return (
    <div className="telemetry-command-deck gsap-reveal font-mono">
      {/* Top Header Bar - Clean and Professional */}
      <div className="telemetry-header">
        <div className="telemetry-header-left">
          <span className="telemetry-live-dot" />
          <span className="telemetry-hud-tag">Current Activity & Interests</span>
        </div>
        <span className="telemetry-hud-status">Learning in 2026 • Open to New Experiences</span>
      </div>

      {/* 3-Column Profile & Activity Grid */}
      <div className="telemetry-grid">
        {/* Card 1: What I'm Focused On */}
        <div className="telemetry-card hoverable">
          <div className="telemetry-card-top">
            <span className="card-badge">CURRENT FOCUS</span>
            <span className="card-indicator">Active</span>
          </div>
          <h3 className="telemetry-card-title">Learning & Exploring</h3>
          <p className="telemetry-card-text text-gray">
            Studying in Class 11 while exploring computers, technology, deep space and science—one question at a time.
          </p>
          <div className="telemetry-meta-row text-gray">
            <span>CURRENTLY:</span>
            <span className="meta-highlight">Class 11 • HSC 2028</span>
          </div>
        </div>

        {/* Card 2: GitHub Profile */}
        <div className="telemetry-card hoverable">
          <div className="telemetry-card-top">
            <span className="card-badge">GITHUB PROFILE</span>
            <span className="card-indicator">Public</span>
          </div>
          <h3 className="telemetry-card-title">Code & Learning</h3>
          <p className="telemetry-card-text text-gray">
            My corner of GitHub, where I keep this portfolio and the things I’m learning along the way.
          </p>
          <div className="telemetry-actions-list">
            <a
              href="https://github.com/osamabinepstien911"
              target="_blank"
              rel="noopener noreferrer"
              className="telemetry-btn hoverable"
              onMouseEnter={playHoverSound}
              onClick={playClickSound}
            >
              <span>View GitHub Profile</span>
              <span className="telemetry-arrow">↗</span>
            </a>
          </div>
        </div>

        {/* Card 3: Personal Profile & Quick Contact */}
        <div className="telemetry-card telemetry-card-comms hoverable">
          <div className="telemetry-card-top">
            <span className="card-badge">PERSONAL PROFILE</span>
            <span className="card-indicator">Student</span>
          </div>

          {/* Clean Identity Preview */}
          <div className="linkedin-profile-preview">
            <img
              src={profilePhoto}
              alt="MD Minhaj"
              className="linkedin-preview-avatar"
            />
            <div className="linkedin-preview-info">
              <div className="linkedin-preview-name">
                <span>MD Minhaj</span>
                <span className="linkedin-check" title="Verified Profile">✓</span>
              </div>
              <div className="linkedin-preview-role text-gray">
                Class 11 Student • HSC 2028
              </div>
            </div>
          </div>

          <p className="telemetry-card-text text-gray" style={{ marginBottom: '1rem' }}>
            Open to learning, collaboration and new experiences in technology and science.
          </p>

          <div className="telemetry-actions-list">
            <Link
              to="/work"
              className="telemetry-btn hoverable"
              onMouseEnter={playHoverSound}
              onClick={playClickSound}
            >
              <span>Explore My Interests</span>
              <span className="telemetry-arrow">↗</span>
            </Link>

            <Link
              to="/contact"
              className="telemetry-btn telemetry-btn-ping hoverable"
              onMouseEnter={playHoverSound}
              onClick={playClickSound}
            >
              <span>Get in Touch</span>
              <span className="telemetry-arrow">💬</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}