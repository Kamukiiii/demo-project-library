import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface NumberSearchingViewProps { phoneNumber: string; onBack: () => void; onComplete: () => void; }

const NumberSearchingView: React.FC<NumberSearchingViewProps> = ({ phoneNumber, onBack, onComplete }) => {
  const lines = useMemo(() => [
    '$ init lookup --demo',
    `> number: ${phoneNumber}`,
    '$ check_input()',
    '> digits received',
    '$ prepare_next_step()',
    '> demo flow ready',
  ], [phoneNumber]);
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [completedCount, setCompletedCount] = useState(0);
  const completionRef = useRef(onComplete);

  useEffect(() => { completionRef.current = onComplete; }, [onComplete]);

  useEffect(() => {
    let timeout: number;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setVisibleLines(lines);
      setCompletedCount(lines.length);
      timeout = window.setTimeout(() => completionRef.current(), 2200);
      return () => window.clearTimeout(timeout);
    }

    let lineIndex = 0;
    let characterIndex = 0;
    setVisibleLines([]);
    setCompletedCount(0);

    const typeNext = () => {
      if (lineIndex >= lines.length) {
        timeout = window.setTimeout(() => completionRef.current(), 650);
        return;
      }
      const line = lines[lineIndex];
      if (characterIndex < line.length) {
        characterIndex += 1;
        setVisibleLines([...lines.slice(0, lineIndex), line.slice(0, characterIndex)]);
        timeout = window.setTimeout(typeNext, 32);
      } else {
        lineIndex += 1;
        characterIndex = 0;
        setCompletedCount(lineIndex);
        timeout = window.setTimeout(typeNext, 310);
      }
    };
    timeout = window.setTimeout(typeNext, 280);
    return () => window.clearTimeout(timeout);
  }, [lines]);

  return <div className="lookup-transition circle-theme h-full flex flex-col">
    <header className="lookup-transition-header">
      <button type="button" className="lookup-transition-back" onClick={onBack} aria-label="Back"><ArrowLeft size={20} /></button>
      <span>02 / 04</span>
    </header>
    <section className="lookup-transition-main" aria-label="Demo lookup in progress">
      <p className="lookup-transition-label">CHECKING NUMBER</p>
      <div className="lookup-transition-lines" aria-hidden="true">
        {visibleLines.map((line, index) => <div className={`lookup-terminal-line ${line.startsWith('$') ? 'is-command' : 'is-output'}`} key={index}>{line}{index === visibleLines.length - 1 && completedCount < lines.length && <span className="lookup-terminal-caret" />}</div>)}
      </div>
      <span className="sr-only" aria-live="polite">{completedCount > 0 ? lines[completedCount - 1] : 'Preparing demo lookup'}</span>
    </section>
    <footer className="lookup-transition-footer">
      <div><span className="lookup-terminal-pulse" />{completedCount === lines.length ? 'Opening next step' : 'Running local preview'}</div>
      <p>Visual simulation only · No device connection or location check</p>
    </footer>
  </div>;
};
export default NumberSearchingView;
