import { dragonFrame } from './snakeVisual';
import headImage from './head.svg';

export default function SnakeDragon({ snake, direction }) {
  const frame = dragonFrame(snake, direction);
  return <g aria-hidden="true">
    <path d={frame.body} fill="#016634" />
    <path d={frame.belly} fill="#038c38" />
    <path d={frame.bands} fill="#37a936" />
    <g transform={frame.head}>
      <image href={headImage} x="-.186624" y="-.740064" width="1.936" height="1.312" />
    </g>
  </g>;
}
