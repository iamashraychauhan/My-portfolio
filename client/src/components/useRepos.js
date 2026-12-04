import { useEffect, useState } from 'react';
import { cached } from '../api';
import { featured, hiddenRepos } from '../data/profile';

// Loads repositories from the backend and puts featured ones first
export default function useRepos() {
  const [state, setState] = useState({ repos: [], loading: true, error: '' });

  useEffect(() => {
    let alive = true;
    cached('/github/repos')
      .then((list) => {
        if (!alive) return;
        const visible = list.filter((r) => !hiddenRepos.includes(r.name));
        const order = featured.map((f) => f.repo);
        visible.sort((a, b) => {
          const fa = order.indexOf(a.name), fb = order.indexOf(b.name);
          if (fa !== -1 || fb !== -1) return (fa === -1 ? 999 : fa) - (fb === -1 ? 999 : fb);
          return new Date(b.updatedAt) - new Date(a.updatedAt);
        });
        setState({ repos: visible, loading: false, error: '' });
      })
      .catch((e) => alive && setState({ repos: [], loading: false, error: e.message }));
    return () => {
      alive = false;
    };
  }, []);

  return state;
}

export const featureFor = (name) => featured.find((f) => f.repo === name);
