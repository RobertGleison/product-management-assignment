import { useEffect, useRef, useState } from 'react';
import icon from '../assets/readchamp-icon.png';
import './Intro.css';

/** Launch animation: the icon scales in and floats over a warm glow, then fades into the app. Tap to skip. */
export default function Intro({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const completed = useRef(false);

  // The intro now matches the boot copy pixel for pixel, so remove it.
  useEffect(() => document.getElementById('boot')?.remove(), []);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setLeaving(true), 1700);
    const finishTimer = setTimeout(() => {
      if (!completed.current) {
        completed.current = true;
        onDone();
      }
    }, 2000);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [onDone]);

  const skip = () => {
    if (completed.current) return;
    completed.current = true;
    setLeaving(true);
    setTimeout(onDone, 300);
  };

  return (
    <div className={`intro ${leaving ? 'intro-out' : ''}`} onClick={skip}>
      <div className="intro-glow" />
      <img src={icon} alt="" className="intro-icon" />
    </div>
  );
}
