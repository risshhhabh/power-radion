import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scrolls window to top on every route change.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  // useLayoutEffect ensures the scroll happens before the browser paints the new page,
  // preventing a flash of mid-page scroll position on route change.
  useLayoutEffect(() => {
    if (hash) {
      // Defer to allow the target element to be in the DOM
      setTimeout(() => {
        const el = document.getElementById(hash.replace('#', ''));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo(0, 0);
      }, 50);
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  // Belt-and-braces: also disable native browser scroll restoration so back/forward
  // navigations don't restore a stale position when our hash links jump around.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  return null;
};

export default ScrollToTop;
