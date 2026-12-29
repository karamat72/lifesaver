import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export { useAppContext } from '../context/AppContext';

export function useScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
}
