import { useMemo, useState } from 'react';
import ProjectModal from './ProjectModal';
import MaskedTitle from './MaskedTitle';

import computer1 from '../assets/explore-computer-1.jpg';
import computer2 from '../assets/explore-computer-2.jpg';
import computer3 from '../assets/explore-computer-3.jpg';

import space1 from '../assets/explore-space-1.jpg';
import space2 from '../assets/explore-space-2.jpg';
import space3 from '../assets/explore-space-3.jpg';

import gaming1 from '../assets/explore-gaming-1.jpg';
import gaming2 from '../assets/explore-gaming-2.jpg';
import gaming3 from '../assets/explore-gaming-3.jpg';

export default function Work() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(null);

  const projects = useMemo(
    () => [
      {
        bgClass: 'bg-3',
        shortTitle: 'Computer & Technology',
        category: 'LEARNING • TECHNOLOGY • CURIOSITY',
        tagline: 'Exploring How Computers & Technology Work',
        description:
          'A personal learning journey into computers, software and the internet. I’m starting with the fundamentals—understanding hardware, operating systems and how technology shapes everyday life—before deciding where to go deeper.',
        problem:
          'Technology is everywhere, but it is easy to use it without understanding it. I want to know what is happening behind the screen rather than staying at the surface.',
        solution:
          'I’m approaching it from the ground up: learning core concepts, trying things myself and connecting each new idea to what I already know. No rush, just steady curiosity.',
        techStack: [
          'Computer Hardware',
          'Operating Systems',
          'Internet Basics',
          'Software Concepts',
          'Programming Curiosity',
          'Digital Literacy'
        ],
        features: [
          'Understanding hardware and software',
          'Learning how the internet connects us',
          'Building confidence with digital tools',
          'Asking questions and staying curious'
        ],
        architectureFlow: [
          { step: '01', title: 'Observe', tech: 'Curiosity', desc: 'Noticing how technology works around me' },
          { step: '02', title: 'Learn', tech: 'Basics', desc: 'Studying fundamental concepts step by step' },
          { step: '03', title: 'Practice', tech: 'Hands-On', desc: 'Trying things out and learning from mistakes' },
          { step: '04', title: 'Reflect', tech: 'Next Steps', desc: 'Deciding what to explore more deeply' }
        ],
        architectureDetails: [
          { title: 'Start With the Basics', desc: 'I’m focusing on strong fundamentals before chasing advanced topics.' },
          { title: 'Learn by Doing', desc: 'Small experiments and everyday use help new ideas stick.' },
          { title: 'Keep an Open Mind', desc: 'Technology is wide; I’m exploring before choosing a specialty.' }
        ],
        metrics: [
          { label: 'Stage', value: 'Beginner' },
          { label: 'Focus', value: 'Fundamentals' },
          { label: 'Pace', value: 'Steady' },
          { label: 'Goal', value: 'Understanding' }
        ],
        title: 'Computer & Technology',
        images: [computer1, computer2, computer3]
      },
      {
        bgClass: 'bg-1',
        shortTitle: 'Deep Space & Science',
        category: 'SCIENCE • ASTRONOMY • CURIOSITY',
        tagline: 'Exploring the Universe & How It Works',
        description:
          'A personal fascination with deep space, physics and the big questions. I enjoy reading and watching content about stars, planets, black holes and the structure of the universe, and I’m building the scientific foundation to understand more.',
        problem:
          'The universe is vast and complex; every answer opens new questions about space, time and matter. It can be hard to know where to begin.',
        solution:
          'I’m approaching it with steady reading, school science and curiosity—collecting ideas, asking questions and connecting them to what I learn in class.',
        techStack: [
          'Astronomy',
          'Deep Space',
          'Physics Basics',
          'Cosmology',
          'Scientific Thinking',
          'Observation'
        ],
        features: [
          'Following space and science topics',
          'Connecting classroom science to the universe',
          'Keeping a curious, questioning mindset',
          'Learning a little more each day'
        ],
        architectureFlow: [
          { step: '01', title: 'Look Up', tech: 'Wonder', desc: 'Starting with the questions that spark my curiosity' },
          { step: '02', title: 'Study', tech: 'Science', desc: 'Learning the principles behind the phenomena' },
          { step: '03', title: 'Question', tech: 'Thinking', desc: 'Asking what else could be true and why' },
          { step: '04', title: 'Explore', tech: 'Discovery', desc: 'Following the next question further into the unknown' }
        ],
        architectureDetails: [
          { title: 'Start With Wonder', desc: 'Curiosity is the engine; the more I learn, the more there is to explore.' },
          { title: 'Ground It in Science', desc: 'Classroom fundamentals give the big ideas a solid foundation.' },
          { title: 'Think Long-Term', desc: 'Understanding the universe is a lifelong journey, not a finish line.' }
        ],
        metrics: [
          { label: 'Interest', value: 'Deep Space' },
          { label: 'Approach', value: 'Curious' },
          { label: 'Stage', value: 'Exploring' },
          { label: 'Mindset', value: 'Questioning' }
        ],
        title: 'Deep Space & Science',
        images: [space1, space2, space3]
      },
      {
        bgClass: 'bg-2',
        shortTitle: 'Gaming & Digital Creativity',
        category: 'GAMING • CREATIVITY • EXPLORATION',
        tagline: 'Enjoying Games & Experimenting With Digital Creativity',
        description:
          'Gaming is one of the ways I unwind, learn and connect with others. Alongside it, I’m interested in digital creativity—how visuals, sound and interaction come together to make experiences feel alive.',
        problem:
          'It is easy to only consume games and digital content. I want to understand the creativity behind them too, not just experience the final product.',
        solution:
          'I’m exploring the creative side at my own pace—paying attention to design, trying ideas and learning how digital experiences are put together.',
        techStack: [
          'Gaming',
          'Digital Creativity',
          'Visual Design Interest',
          'Interactive Media',
          'Imagination',
          'Creative Exploration'
        ],
        features: [
          'Enjoying games across different genres',
          'Noticing how design shapes an experience',
          'Experimenting with creative digital tools',
          'Balancing play with learning'
        ],
        architectureFlow: [
          { step: '01', title: 'Play', tech: 'Enjoyment', desc: 'Experiencing games and digital worlds firsthand' },
          { step: '02', title: 'Notice', tech: 'Design', desc: 'Paying attention to how visuals and sound shape the experience' },
          { step: '03', title: 'Imagine', tech: 'Ideas', desc: 'Thinking about what I would create with the same tools' },
          { step: '04', title: 'Create', tech: 'Practice', desc: 'Trying small creative experiments at my own pace' }
        ],
        architectureDetails: [
          { title: 'Play With Purpose', desc: 'Games can be fun and a way to learn about design, strategy and people.' },
          { title: 'Notice the Craft', desc: 'The best experiences feel effortless because a lot of thought went into them.' },
          { title: 'Create at My Own Pace', desc: 'There is no deadline—just curiosity and the enjoyment of making something.' }
        ],
        metrics: [
          { label: 'Mode', value: 'Explorer' },
          { label: 'Focus', value: 'Creativity' },
          { label: 'Stage', value: 'Beginner' },
          { label: 'Spirit', value: 'Playful' }
        ],
        title: 'Gaming & Digital Creativity',
        images: [gaming1, gaming2, gaming3]
      }
    ],
    []
  );

  const activeProject = activeProjectIndex === null ? null : projects[activeProjectIndex];

  return (
    <section id="work" className="container work-page-section">
      <div className="gsap-reveal work-header">
        <MaskedTitle number="2." text="Featured Explorations" />
        <div className="divider" />
      </div>

      <div className="work-grid">
        {projects.map((proj, index) => (
          <div
            key={proj.title}
            className="project-card hoverable gsap-work-card"
            role="button"
            tabIndex={0}
            onClick={() => setActiveProjectIndex(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setActiveProjectIndex(index);
            }}
            aria-label={`Open exploration: ${proj.title}`}
          >
            <div className={`project-bg ${proj.bgClass}`} />
            <div className="project-overlay" />
            <div className="project-info">
              <p className="font-mono project-category text-gray uppercase">{proj.category}</p>
              <h3 className="project-title text-glow uppercase">{proj.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <ProjectModal
        open={activeProjectIndex !== null}
        onClose={() => setActiveProjectIndex(null)}
        project={activeProject}
      />
    </section>
  );
}