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

export function bodyPoseAt(route, offset) {
  const index = Math.round(offset);
  const [x, y] = route[index];
  const [aheadX, aheadY] = route[index - 1];
  const [behindX, behindY] = route[index + 1];
  const incomingX = x - behindX, incomingY = y - behindY;
  const outgoingX = aheadX - x, outgoingY = aheadY - y;
  const local = offset - index;
  const radius = 0.45;

  if (Math.abs(local) >= radius || (incomingX === outgoingX && incomingY === outgoingY)) {
    const dx = local < 0 ? outgoingX : incomingX;
    const dy = local < 0 ? outgoingY : incomingY;
    return { x: x + 0.5 - local * dx, y: y + 0.5 - local * dy, dx, dy };
  }

  const angle = (radius - local) / (2 * radius) * Math.PI / 2;
  const sin = Math.sin(angle), cos = Math.cos(angle);
  return {
    x: x + 0.5 - incomingX * radius * (1 - sin) + outgoingX * radius * (1 - cos),
    y: y + 0.5 - incomingY * radius * (1 - sin) + outgoingY * radius * (1 - cos),
    dx: incomingX * cos + outgoingX * sin,
    dy: incomingY * cos + outgoingY * sin,
  };
}

function neckPose(head, join, t) {
  const reach = Math.min(0.34, Math.hypot(join.x - head.x, join.y - head.y) / 3);
  const first = { x: head.x - head.dx * reach, y: head.y - head.dy * reach };
  const second = { x: join.x + join.dx * reach, y: join.y + join.dy * reach };
  const u = 1 - t;
  const dx = u * u * (head.x - first.x) + 2 * u * t * (first.x - second.x) + t * t * (second.x - join.x);
  const dy = u * u * (head.y - first.y) + 2 * u * t * (first.y - second.y) + t * t * (second.y - join.y);
  const length = Math.hypot(dx, dy);
  return {
    x: u ** 3 * head.x + 3 * u * u * t * first.x + 3 * u * t * t * second.x + t ** 3 * join.x,
    y: u ** 3 * head.y + 3 * u * u * t * first.y + 3 * u * t * t * second.y + t ** 3 * join.y,
    dx: length ? dx / length : join.dx,
    dy: length ? dy / length : join.dy,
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
  const neckOffset = frontOffset + 0.9;
  const headingPoint = poseAt(route, frontOffset + 1.1);
  const angle = Math.atan2(front.y - headingPoint.y, front.x - headingPoint.x);
  const dx = Math.cos(angle), dy = Math.sin(angle);
  const headReach = 0.77;
  const head = { x: front.x - headReach * dx, y: front.y - headReach * dy, dx, dy };
  const neckLength = 0.6;
  const join = bodyPoseAt(route, neckOffset + neckLength);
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
      const point = offset - neckOffset < neckLength
        ? neckPose(head, join, (offset - neckOffset) / neckLength)
        : bodyPoseAt(route, offset);
      const radius = neckRadius * Math.sin(Math.min(1, (tailOffset - offset) / 1.15) * Math.PI / 2);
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
