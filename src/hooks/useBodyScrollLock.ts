import { useEffect } from 'react';

let activeLocks = 0;
let lockedScrollY = 0;
let savedBodyStyles: {
  left: string;
  overflow: string;
  overscrollBehavior: string;
  paddingRight: string;
  position: string;
  right: string;
  top: string;
  width: string;
} | null = null;
let savedHtmlStyles: {
  overflow: string;
  overscrollBehavior: string;
} | null = null;

export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked || typeof document === 'undefined' || typeof window === 'undefined') {
      return;
    }

    const { body, documentElement } = document;

    if (activeLocks === 0) {
      lockedScrollY = window.scrollY;
      savedBodyStyles = {
        left: body.style.left,
        overflow: body.style.overflow,
        overscrollBehavior: body.style.overscrollBehavior,
        paddingRight: body.style.paddingRight,
        position: body.style.position,
        right: body.style.right,
        top: body.style.top,
        width: body.style.width,
      };
      savedHtmlStyles = {
        overflow: documentElement.style.overflow,
        overscrollBehavior: documentElement.style.overscrollBehavior,
      };

      const scrollbarWidth = window.innerWidth - documentElement.clientWidth;
      body.style.position = 'fixed';
      body.style.top = `-${lockedScrollY}px`;
      body.style.left = '0';
      body.style.right = '0';
      body.style.width = '100%';
      body.style.overflow = 'hidden';
      body.style.overscrollBehavior = 'none';
      if (scrollbarWidth > 0) {
        body.style.paddingRight = `${scrollbarWidth}px`;
      }
      documentElement.style.overflow = 'hidden';
      documentElement.style.overscrollBehavior = 'none';
    }

    activeLocks += 1;

    return () => {
      activeLocks = Math.max(0, activeLocks - 1);

      if (activeLocks === 0 && savedBodyStyles) {
        body.style.position = savedBodyStyles.position;
        body.style.top = savedBodyStyles.top;
        body.style.left = savedBodyStyles.left;
        body.style.right = savedBodyStyles.right;
        body.style.width = savedBodyStyles.width;
        body.style.overflow = savedBodyStyles.overflow;
        body.style.overscrollBehavior = savedBodyStyles.overscrollBehavior;
        body.style.paddingRight = savedBodyStyles.paddingRight;
        if (savedHtmlStyles) {
          documentElement.style.overflow = savedHtmlStyles.overflow;
          documentElement.style.overscrollBehavior = savedHtmlStyles.overscrollBehavior;
        }
        window.scrollTo(0, lockedScrollY);
        savedBodyStyles = null;
        savedHtmlStyles = null;
      }
    };
  }, [locked]);
}
