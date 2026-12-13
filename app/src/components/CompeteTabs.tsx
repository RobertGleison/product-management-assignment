import { useNavigate } from 'react-router';
import { useApp } from '../store/AppStore';
import Segmented from './Segmented';

const VIEWS = [
  { id: 'feed', label: 'Activity' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'clubs', label: 'Clubs' },
  { id: 'trivia', label: 'Trivia' },
] as const;

/** Feed / Challenges / Events / Trivia switcher. Trivia is its own screen; the rest live in Compete. */
export default function CompeteTabs({ active }: { active: string }) {
  const app = useApp();
  const navigate = useNavigate();
  const items = VIEWS.map((v) => ({
    ...v,
    pick: () => {
      if (v.id === 'trivia') return navigate('/Trivia', { replace: true });
      if (v.id === 'clubs') return navigate('/Clubs', { replace: true });
      app.set((s) => ({ ...s, competeView: v.id }));
      if (active === 'trivia' || active === 'clubs') navigate('/Compete', { replace: true });
    },
  }));
  return <Segmented items={items} active={active} label="Groups" />;
}
