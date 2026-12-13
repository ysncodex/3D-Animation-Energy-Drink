import { useCallback, useEffect, useRef, useState } from 'react';
import type { TouchEvent } from 'react';
import { SCENE_COUNT } from '../config/layouts';
import type { Scene } from '../types';

const LOCK_MS = 1200;
const SWIPE_PX = 50;
const NEXT_KEYS = ['ArrowDown', 'ArrowRight', 'PageDown'];
const PREV_KEYS = ['ArrowUp', 'ArrowLeft', 'PageUp'];

/** Current scene plus wheel, keyboard and swipe controls. */
export function useSceneNavigation() {
  const [scene, setScene] = useState<Scene>(0);
  const busy = useRef(false);
  const touchStart = useRef(0);

  const step = useCallback((direction: number) => {
    if (busy.current) return;
    busy.current = true;
    setScene((current) => ((current + direction + SCENE_COUNT) % SCENE_COUNT) as Scene);
    setTimeout(() => (busy.current = false), LOCK_MS);
  }, []);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => Math.abs(e.deltaY) > 20 && step(Math.sign(e.deltaY));
    const onKey = (e: KeyboardEvent) => {
      if (NEXT_KEYS.includes(e.key)) step(1);
      if (PREV_KEYS.includes(e.key)) step(-1);
    };
    window.addEventListener('wheel', onWheel);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
    };
  }, [step]);

  const swipeHandlers = {
    onTouchStart: (e: TouchEvent) => (touchStart.current = e.touches[0].clientY),
    onTouchEnd: (e: TouchEvent) => {
      const distance = touchStart.current - e.changedTouches[0].clientY;
      if (Math.abs(distance) > SWIPE_PX) step(Math.sign(distance));
    },
  };

  return { scene, setScene, step, swipeHandlers };
}
