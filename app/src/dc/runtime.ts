// Small adapter that runs the mockup's screen logic classes (state, setState,
// renderVals, lifecycle hooks) inside React function components.
import { useEffect, useReducer, useRef } from 'react';
import { useNavigate } from 'react-router';
import { useApp, type AppApi } from '../store/AppStore';

export type DCProps = { app: AppApi; nav: (to: string) => void; [key: string]: any };

export class DCLogic {
  [key: string]: any;
  props: DCProps;
  state: any = {};
  __rerender?: () => void;
  constructor(props: DCProps) {
    this.props = props;
  }
  setState(patch: any) {
    this.state = { ...this.state, ...(typeof patch === 'function' ? patch(this.state, this.props) : patch) };
    this.__rerender?.();
  }
  renderVals(): Record<string, any> {
    return {};
  }
}

export function useDC(Klass: new (props: DCProps) => DCLogic, extra: Record<string, any> = {}) {
  const app = useApp();
  const navigate = useNavigate();
  const props: DCProps = { ...extra, app, nav: (to: string) => setTimeout(() => navigate(routeOf(to)), 140) };
  const [, force] = useReducer((x: number) => x + 1, 0);
  const ref = useRef<DCLogic | null>(null);
  if (!ref.current) {
    ref.current = new Klass(props);
    ref.current.__rerender = force;
  }
  const inst = ref.current;
  inst.props = props;
  useEffect(() => {
    inst.componentDidMount?.();
    return () => inst.componentWillUnmount?.();
  }, [inst]);
  return inst.renderVals();
}

/** "Library.dc.html" -> "/Library" */
export function routeOf(href: string) {
  return href.startsWith('/') ? href : '/' + href.replace(/\.dc\.html$/, '');
}

export const truthy = (v: unknown) => v === true || v === 'true' || (!!v && v !== 'false' && v !== 0);

/** Render a template hole: null/undefined become an empty string. */
export const s = (v: unknown) => (v == null ? '' : String(v));
