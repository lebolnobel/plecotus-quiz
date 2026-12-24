import * as React from 'react';

/**
 * Give the focus back to the element which had it when the modal opened.
 *
 * The opener is captured during the render: `autoFocus` (or any focus done in
 * an effect) moves the focus inside the modal before the effects run.
 */
const useRestoreFocus = (isOpen: boolean): void => {
  const opener = React.useRef<HTMLElement | null>(null);

  if (isOpen && opener.current === null && typeof document !== 'undefined') {
    opener.current = document.activeElement as HTMLElement | null;
  }

  const isMounted = React.useRef(false);

  React.useEffect(() => {
    if (!isOpen) return;

    isMounted.current = true;

    return () => {
      isMounted.current = false;

      // Deferred: in development, StrictMode runs a cleanup and mounts the
      // effect again right away. Only restore when the modal is really closed.
      setTimeout(() => {
        if (isMounted.current) return;

        const element = opener.current;
        opener.current = null;

        // Don't steal the focus if it already moved somewhere else
        const active = document.activeElement;
        if (active && active !== document.body) return;

        if (element && element !== document.body && element.isConnected) {
          element.focus({ preventScroll: true });
        }
      });
    };
  }, [isOpen]);
};

export default useRestoreFocus;
