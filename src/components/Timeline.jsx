import { useState, useEffect, useRef, useCallback } from 'react';
import { useAudio } from '../hooks/useAudio';
import {
  WebArchitectureCanvas,
  ChatUpSocketStreamCanvas,
  RoastingAITokenStreamCanvas,
  EdgeResumeATSParserCanvas
} from './TimelineVisualizers';
import MaskedTitle from './MaskedTitle';

export default function Timeline() {
  const { playHoverSound, playClickSound } = useAudio();
  const [activeEpochIndex, setActiveEpochIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const epochs = [
    {
      epoch: '01',
      date: '2026 – 2027 • CLASS 11',
      stageLabel: 'STAGE 01',
      category: 'THE BEGINNING',
      dockLabel: 'FOUNDATIONS',
      title: 'School, Science & First Questions',
      headline: 'Class 11 • Building a Foundation for HSC 2028',
      summary:
        'I’m currently in Class 11, building my academic foundation for HSC 2028. Alongside my studies, I’m nurturing a growing curiosity about computers, technology and how things work.',
      metrics: [
        { label: 'Current Stage', value: 'Class 11' },
        { label: 'Next Milestone', value: 'HSC 2028' },
        { label: 'Focus', value: 'Science & Basics' }
      ],
      techStack: ['Class 11 Studies', 'Science', 'Computer Basics', 'Curiosity', 'Study Habits', 'HSC 2028'],
      Visualizer: WebArchitectureCanvas
    },
    {
      epoch: '02',
      date: 'ONGOING • EVERYDAY LEARNING',
      stageLabel: 'STAGE 02',
      category: 'TECHNOLOGY',
      dockLabel: 'COMPUTERS',
      title: 'Discovering Computers & Technology',
      headline: 'Understanding the Tools That Shape My World',
      summary:
        'I’m exploring the basics of computers, software and the internet. Rather than rushing into advanced topics, I’m focusing on understanding the fundamentals and how technology fits into everyday life.',
      metrics: [
        { label: 'Focus', value: 'Fundamentals' },
        { label: 'Approach', value: 'Step by Step' },
        { label: 'Status', value: 'Exploring' }
      ],
      techStack: ['Computer Hardware', 'Software Basics', 'Internet', 'Digital Literacy', 'Logical Thinking', 'Questions'],
      Visualizer: ChatUpSocketStreamCanvas
    },
    {
      epoch: '03',
      date: 'ONGOING • CURIOSITY',
      stageLabel: 'STAGE 03',
      category: 'DEEP SPACE & SCIENCE',
      dockLabel: 'UNIVERSE',
      title: 'Looking Up at the Universe',
      headline: 'Deep Space, Science & Big Questions',
      summary:
        'Deep space and science fascinate me. I enjoy learning about stars, planets, black holes and the laws that govern the universe, and I’m building the knowledge to keep asking better questions.',
      metrics: [
        { label: 'Interest', value: 'Deep Space' },
        { label: 'Mindset', value: 'Curious' },
        { label: 'Mode', value: 'Always Learning' }
      ],
      techStack: ['Astronomy', 'Physics Curiosity', 'Cosmology', 'Scientific Thinking', 'Observation', 'Wonder'],
      Visualizer: RoastingAITokenStreamCanvas
    },
    {
      epoch: '04',
      date: '2027 – 2028 • HSC',
      stageLabel: 'STAGE 04',
      category: 'THE ROAD AHEAD',
      dockLabel: 'FUTURE',
      title: 'HSC 2028 & an Open Future',
      headline: 'Building Foundations for What Comes Next',
      summary:
        'My immediate goal is to complete HSC 2028 with a strong foundation. Beyond that, I’m keeping an open mind—continuing to explore technology, science, gaming and digital creativity, and discovering where my interests can grow.',
      metrics: [
        { label: 'Next Milestone', value: 'HSC 2028' },
        { label: 'Direction', value: 'Open & Curious' },
        { label: 'Approach', value: 'Steady Growth' }
      ],
      techStack: ['HSC 2028', 'Lifelong Learning', 'Technology', 'Science', 'Creativity', 'Possibilities'],
      Visualizer: EdgeResumeATSParserCanvas
    }
  ];

  // Auto-running loop across 4 stages (pauses on hover so user can read)
  useEffect(() => {
    // Keep touch users in control of the stage so there is time to read it.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveEpochIndex((prev) => (prev + 1) % epochs.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [isPaused, epochs.length]);

  // Move button controls (loops infinitely in both directions)
  const handleNext = useCallback(() => {
    playClickSound();
    setActiveEpochIndex((prev) => (prev + 1) % epochs.length);
  }, [epochs.length, playClickSound]);

  const handlePrev = useCallback(() => {
    playClickSound();
    setActiveEpochIndex((prev) => (prev - 1 + epochs.length) % epochs.length);
  }, [epochs.length, playClickSound]);

  const goToEpoch = useCallback((targetIndex) => {
    if (targetIndex < 0 || targetIndex >= epochs.length) return;
    playClickSound();
    setActiveEpochIndex(targetIndex);
  }, [epochs.length, playClickSound]);

  // Keyboard Arrow navigation for accessibility
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <section className="container timeline-section" id="experience">
      {/* Aligned Section Header matching #about, #work, #skills */}
      <div className="timeline-header">
        <div className="gsap-reveal">
          <MaskedTitle text="My Learning Journey" />
          <div className="divider" />
        </div>
        <div className="timeline-header-meta font-mono">
          <div className="timeline-meta-pill">
            <span className={`meta-pulse-dot ${isPaused ? 'is-paused' : ''}`} />
            <span className="meta-pill-text">
              STAGE 0{activeEpochIndex + 1}/04 • {isPaused ? 'INTERACTIVE' : 'AUTO-RUNNING'}
            </span>
          </div>
          <div className="timeline-jump-strip">
            {epochs.map((ep, i) => (
              <button
                key={ep.epoch}
                type="button"
                onClick={() => goToEpoch(i)}
                onMouseEnter={playHoverSound}
                className={`timeline-jump-pill hoverable ${activeEpochIndex === i ? 'is-active' : ''}`}
                aria-label={`Jump to stage 0${i + 1}`}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Stage Slider with Side Navigation Arrows & Auto-running Loop */}
      <div
        className="timeline-stage-wrapper"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button
          type="button"
          className="timeline-side-arrow timeline-arrow-prev hoverable font-mono"
          onClick={handlePrev}
          onMouseEnter={playHoverSound}
          aria-label="Previous phase"
          title="Previous stage"
        >
          ‹
        </button>

        <div className="timeline-carousel-shell">
          <div
            className="timeline-cards-track"
            style={{ transform: `translateX(-${activeEpochIndex * 100}%)` }}
          >
            {epochs.map((item, idx) => {
              const Visualizer = item.Visualizer;
              const isActive = activeEpochIndex === idx;

              return (
                <div
                  key={item.epoch}
                  className={`timeline-card-slide ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => {
                    if (!isActive) playHoverSound();
                  }}
                >
                  {/* Stage Container Card */}
                  <div className="timeline-stage-card hoverable">
                    {/* Left Pane: Narrative & Technical Telemetry */}
                    <div className="timeline-narrative-pane">
                      <div className="stage-topbar font-mono">
                        <div className="stage-topbar-left">
                          <span className="stage-badge uppercase">{item.category}</span>
                          <span className="stage-date uppercase">{item.date}</span>
                        </div>
                        <span className="stage-step-tag text-gray">{item.stageLabel}</span>
                      </div>

                      <div className="stage-title-wrap">
                        <h3 className="stage-title uppercase text-glow">{item.title}</h3>
                        <div className="stage-headline font-mono text-gray uppercase">{item.headline}</div>
                      </div>

                      <p className="stage-summary text-gray">{item.summary}</p>

                      {/* Telemetry Metrics Grid */}
                      <div className="stage-metrics-grid font-mono">
                        {item.metrics.map((m, mIdx) => (
                          <div key={mIdx} className="stage-metric-box">
                            <span className="metric-lbl text-gray">{m.label}</span>
                            <span className="metric-val">{m.value}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack Pills matching .skill-pill */}
                      <div className="stage-tech-pills font-mono">
                        {item.techStack.map((tech, tIdx) => (
                          <span key={tIdx} className="stage-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right Pane: 2D Live Visualizer Canvas */}
                    <div className="timeline-simulation-pane">
                      <div className="terminal-canvas-wrapper">
                        <Visualizer isActive={isActive} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="timeline-side-arrow timeline-arrow-next hoverable font-mono"
          onClick={handleNext}
          onMouseEnter={playHoverSound}
          aria-label="Next phase"
          title="Next stage"
        >
          ›
        </button>
      </div>
    </section>
  );
}
