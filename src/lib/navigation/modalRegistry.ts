// Global registry for modal/sheet close callbacks, driven by the Escape key
// handler in App.tsx. Components that render a dismissible overlay should push
// a close function while mounted, so Escape closes the topmost one.

const stack: Array<() => boolean> = [];

export const modalRegistry = {
  /** Register a close callback. Returns an unregister function for use in useEffect cleanup. */
  push(fn: () => boolean): () => void {
    stack.push(fn);
    return () => {
      const i = stack.lastIndexOf(fn);
      if (i !== -1) stack.splice(i, 1);
    };
  },

  /** Attempt to close the topmost registered overlay. Returns true if something was closed. */
  tryCloseTop(): boolean {
    for (let i = stack.length - 1; i >= 0; i--) {
      if (stack[i]()) return true;
    }
    return false;
  },
};
