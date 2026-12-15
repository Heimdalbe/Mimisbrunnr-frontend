import { useLayoutEffect, useRef } from 'react';
import { snakeTick } from './snake';
import { createMotion, dragonFrame } from './snakeVisual';
import headImage from './head.svg';

export default function SnakeDragon({ game, onStep }) {
  const { snake, trail, direction, food, width, height, status } = game;
  const body = useRef(null);
  const belly = useRef(null);
  const bands = useRef(null);
  const head = useRef(null);
  const clock = useRef(null);

  useLayoutEffect(() => {
    const previous = clock.current;
    const progress = previous?.snake === snake ? previous.progress : 0;
    const running = status === 'running';
    const now = performance.now();
    const start = previous?.snake !== snake && previous?.status === 'running' && running
      ? Math.max(previous.end, now - snakeTick / 8)
      : now - progress * snakeTick;
    const current = { snake, status, progress, end: start + snakeTick };
    clock.current = current;
    const motion = createMotion({ snake, trail, direction, food, width, height, status });
    let request;

    function paint(now) {
      const progress = running ? Math.min(1, (now - start) / snakeTick) : current.progress;
      current.progress = progress;
      const frame = dragonFrame(motion, progress);
      body.current.setAttribute('d', frame.body);
      belly.current.setAttribute('d', frame.belly);
      bands.current.setAttribute('d', frame.bands);
      head.current.setAttribute('transform', frame.head);

      if (!running) return;
      if (!motion.moving || progress >= 1) onStep();
      else request = requestAnimationFrame(paint);
    }

    paint(performance.now());
    return () => cancelAnimationFrame(request);
  }, [snake, trail, direction, food, width, height, status, onStep]);

  return <g aria-hidden="true">
    <path ref={body} fill="#016634" />
    <path ref={belly} fill="#038c38" />
    <path ref={bands} fill="#37a936" />
    <g ref={head}>
      <image href={headImage} x="-.186624" y="-.740064" width="1.936" height="1.312" />
    </g>
  </g>;
}
