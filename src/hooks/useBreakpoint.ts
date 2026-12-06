import { useEffect, useState } from 'react';

export interface ViewportFlags {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isWideDesktop: boolean;
}

function getViewportFlags(): ViewportFlags {
  if (typeof window === 'undefined') {
    return { isMobile: false, isTablet: false, isDesktop: true, isWideDesktop: true };
  }
  const width = window.innerWidth;
  return {
    isMobile: width < 640,
    isTablet: width >= 640 && width < 1024,
    isDesktop: width >= 1024,
    isWideDesktop: width >= 1280,
  };
}

export function useBreakpoint(): ViewportFlags {
  const [viewport, setViewport] = useState<ViewportFlags>(getViewportFlags);

  useEffect(() => {
    const handleResize = () => {
      setViewport((prev) => {
        const next = getViewportFlags();
        if (
          prev.isMobile === next.isMobile &&
          prev.isTablet === next.isTablet &&
          prev.isDesktop === next.isDesktop &&
          prev.isWideDesktop === next.isWideDesktop
        ) {
          return prev;
        }
        return next;
      });
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return viewport;
}
