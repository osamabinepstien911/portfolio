import aboutVisual from '../assets/about-abstract.jpg';
import EngineeringTelemetry from './EngineeringTelemetry';
import Timeline from './Timeline';
import MaskedTitle from './MaskedTitle';

export default function About() {
  return (
    <div className="about-page-wrapper">
      {/* 1. Core Background & Personal Introduction */}
      <section id="about" className="container about-intro-section">
        <div className="about-grid">
          <div className="gsap-reveal">
            <MaskedTitle number="1." text="About Me" />
            <div className="divider" />
            <p className="text-gray about-text">
              I’m MD Minhaj Uddin, a Class 11 student at Gangni Pre Cadet and High School, working toward my HSC in 2028. Based in Meherpur, Bangladesh, I’m driven by curiosity about technology, computers, deep space and science. I enjoy gaming and digital creativity, and I’m at the beginning of my journey—learning the fundamentals, asking questions and exploring where my interests might lead.
            </p>
            <div className="font-mono text-gray skill-list text-sm">
              <p><span style={{ color: '#fff' }}></span> Computer & Technology Exploration</p>
              <p><span style={{ color: '#fff' }}></span> Deep Space, Science & Curiosity</p>
              <p><span style={{ color: '#fff' }}></span> Gaming & Digital Creativity</p>
              <p><span style={{ color: '#fff' }}></span> Class 11 Studies • HSC 2028</p>
            </div>
          </div>

          <div className="abstract-box hoverable gsap-reveal">
            <div className="about-photo-wrapper">
              <img
                src={aboutVisual}
                alt="Abstract cosmic artwork"
                className="about-photo-img"
                loading="eager"
              />
            </div>
          </div>
        </div>

        {/* Current Activity & Interests */}
        <EngineeringTelemetry />
      </section>

      {/* 2. Interactive Learning Journey (Auto-looping + Move Buttons) */}
      <Timeline />
    </div>
  );
}


