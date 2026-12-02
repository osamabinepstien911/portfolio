import useTextScramble from '../hooks/useTextScramble';

function ScrambleLink({ href, children, className, ...props }) {
  const { displayText, onMouseEnter, onMouseLeave } = useTextScramble(children);
  return (
    <a 
      href={href} 
      className={className}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      {...props}
    >
      {displayText}
    </a>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner font-mono text-gray">
        <p>© 2026 BUILT BY MD MINHAJ. All systems operational.</p>
        <div className="social-links uppercase">
          <ScrambleLink href="https://github.com/osamabinepstien911" className="hoverable" target="_blank" rel="noopener noreferrer">Github</ScrambleLink>
          <ScrambleLink href="/about" className="hoverable">About</ScrambleLink>
          <ScrambleLink href="/contact" className="hoverable">Contact</ScrambleLink>
        </div>
      </div>
    </footer>
  );
}
