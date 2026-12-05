/**
 * Mutable 60fps state shared between Lenis/DOM listeners and React Three Fiber's useFrame.
 * Using a plain mutable object avoids React re-renders during scroll and pointer movement.
 */
export const sceneState = {
  /** Normalized scroll progress from 0 (top) to 1 (bottom) */
  scrollProgress: 0,
  /** Current scroll velocity from Lenis */
  scrollVelocity: 0,
  /** Normalized pointer X in [-1, 1] */
  pointerX: 0,
  /** Normalized pointer Y in [-1, 1] */
  pointerY: 0,
  /** Active section index (0: Hero, 1: Skills, 2: Experience, 3: Projects, 4: Education) */
  activeSectionIndex: 0,
};
