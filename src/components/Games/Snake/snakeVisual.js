import { nextMove } from './snake.js';

function curve(t) {
  const u = 1 - t;
  const lead = 0.28, exit = 0.65;
  return {
    x: 3 * lead * u * u * t,
    y: 3 * exit * u * t * t + t ** 3,
    dx: 3 * lead * u * (1 - 3 * t),
    dy: 6 * exit * u * t + 3 * (1 - exit) * t * t,
  };
}

const distances = [0];
for (let i = 1; i <= 32; i++) {
  const a = curve((i - 1) / 32);
  const b = curve(i / 32);
  distances.push(distances.at(-1) + Math.hypot(b.x - a.x, b.y - a.y));
}

function curveAt(progress) {
  const distance = progress * distances.at(-1);
  const index = Math.max(1, distances.findIndex((value) => value >= distance));
  const t = (index - 1 + (distance - distances[index - 1]) / (distances[index] - distances[index - 1])) / 32;
  return curve(t);
}

function poseAt(route, offset) {
  const index = Math.floor(offset);
  const [x, y] = route[index + 1];
  const [nextX, nextY] = route[index];
  const [prevX, prevY] = route[index + 2];
  const dx = nextX - x, dy = nextY - y;
  const incomingX = x - prevX, incomingY = y - prevY;
  const progress = 1 - (offset - index);

  if (dx === incomingX && dy === incomingY) {
    return { x: x + 0.5 + dx * progress, y: y + 0.5 + dy * progress, dx, dy };
  }

  const pose = curveAt(progress);
  const tangentX = incomingX * pose.dx + dx * pose.dy;
  const tangentY = incomingY * pose.dx + dy * pose.dy;
  const length = Math.hypot(tangentX, tangentY);
  return {
    x: x + 0.5 + incomingX * pose.x + dx * pose.y,
    y: y + 0.5 + incomingY * pose.x + dy * pose.y,
    dx: tangentX / length, dy: tangentY / length,
  };
}

export function createMotion(game) {
  const { head, eating, blocked } = nextMove(game);
  const moving = (game.status === 'running' || game.status === 'paused') && !blocked;
  const route = moving ? [head, ...game.snake, ...game.trail] : [...game.snake, ...game.trail];
  return { route, moving, growing: moving && eating, length: game.snake.length };
}

const coordinate = (value) => Math.round(value * 1000) / 1000;
const edgePoint = ({ x, y, dx, dy, radius }, edge) =>
  `${coordinate(x - dy * radius * edge)},${coordinate(y + dx * radius * edge)}`;

function ribbon(points, inner, outer) {
  const edges = points.map((point) => edgePoint(point, inner));
  for (let i = points.length - 1; i >= 0; i--) edges.push(edgePoint(points[i], outer));
  return `M${edges.join('L')}Z`;
}

export function dragonFrame({ route, moving, growing, length }, progress = 0) {
  const frontOffset = moving ? 1 - progress : 0;
  const tailOffset = frontOffset + length - 0.5 + Number(growing) * progress;
  const front = poseAt(route, frontOffset);
  const neckOffset = frontOffset + 1.1;
  const neckPoint = poseAt(route, neckOffset);
  const angle = Math.atan2(front.y - neckPoint.y, front.x - neckPoint.x);
  const dx = Math.cos(angle), dy = Math.sin(angle);
  const head = { x: front.x - dx, y: front.y - dy, dx, dy };
  const neckRadius = 0.257;
  const neck = { ...head, radius: neckRadius };
  const points = [{ ...neck, x: neck.x + 0.045 * neck.dx, y: neck.y + 0.045 * neck.dy }];
  const bands = [];

  const bandLength = 0.78;
  const bandCount = Math.ceil((tailOffset - neckOffset) / bandLength);
  for (let i = 0; i < bandCount; i++) {
    const start = neckOffset + i * bandLength;
    const end = Math.min(start + bandLength, tailOffset);
    const divisions = Math.ceil((end - start) / 0.1);
    const band = [];
    for (let j = 0; j <= divisions; j++) {
      const offset = start + (end - start) * j / divisions;
      const point = poseAt(route, offset);
      const radius = neckRadius * Math.sin(Math.min(1, (tailOffset - offset) / 1.15) * Math.PI / 2);
      if (i === 0 && offset - neckOffset < 0.6) {
        const blend = (offset - neckOffset) / 0.6;
        const delta = Math.atan2(point.dy, point.dx) - angle;
        const heading = angle + blend * Math.atan2(Math.sin(delta), Math.cos(delta));
        point.x += (head.x - neckPoint.x) * (1 - blend) ** 2;
        point.y += (head.y - neckPoint.y) * (1 - blend) ** 2;
        point.dx = Math.cos(heading);
        point.dy = Math.sin(heading);
      }
      band.push({ ...point, radius });
    }
    points.push(...band.slice(i ? 1 : 0));
    if (i % 2) bands.push(ribbon(band, 0, 1));
  }

  return {
    body: ribbon(points, -1, 1),
    belly: ribbon(points, 0, 1),
    bands: bands.join(''),
    head: `translate(${head.x} ${head.y}) rotate(${angle * 180 / Math.PI})`,
    front: [front.x, front.y],
  };
}
