function poseAt(route, offset) {
  const index = Math.min(Math.floor(offset + 0.5), route.length - 1);
  const [x, y] = route[index];
  const [aheadX, aheadY] = route[index - 1];
  const [behindX, behindY] = route[index + 1] ?? [2 * x - aheadX, 2 * y - aheadY];
  const t = index + 0.5 - offset;
  const fromX = (behindX - x) * (1 - t) * 0.5;
  const fromY = (behindY - y) * (1 - t) * 0.5;
  const toX = (aheadX - x) * t * 0.5;
  const toY = (aheadY - y) * t * 0.5;
  const length = Math.hypot(toX - fromX, toY - fromY);

  return {
    x: x + 0.5 + fromX * (1 - t) + toX * t,
    y: y + 0.5 + fromY * (1 - t) + toY * t,
    dx: (toX - fromX) / length,
    dy: (toY - fromY) / length,
  };
}

function neckPose(start, end, t) {
  const reach = Math.min(0.45, Math.hypot(end.x - start.x, end.y - start.y) / 3);
  const a = start;
  const b = { x: start.x - start.dx * reach, y: start.y - start.dy * reach };
  const c = { x: end.x + end.dx * reach, y: end.y + end.dy * reach };
  const d = end;
  const u = 1 - t;
  const dx = u * u * (a.x - b.x) + 2 * u * t * (b.x - c.x) + t * t * (c.x - d.x);
  const dy = u * u * (a.y - b.y) + 2 * u * t * (b.y - c.y) + t * t * (c.y - d.y);
  const length = Math.hypot(dx, dy);

  return {
    x: u ** 3 * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t ** 3 * d.x,
    y: u ** 3 * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t ** 3 * d.y,
    dx: length ? dx / length : end.dx,
    dy: length ? dy / length : end.dy,
  };
}

const coordinate = (value) => Math.round(value * 1000) / 1000;
const edgePoint = ({ x, y, dx, dy, radius }, edge) =>
  `${coordinate(x - dy * radius * edge)},${coordinate(y + dx * radius * edge)}`;

function ribbon(points, inner, outer) {
  const edges = points.map((point) => edgePoint(point, inner));
  for (let i = points.length - 1; i >= 0; i--) edges.push(edgePoint(points[i], outer));
  return `M${edges.join('L')}Z`;
}

export function dragonFrame(snake, direction) {
  const [dx, dy] = direction;
  const neckOffset = 1;
  const tailOffset = snake.length - 0.5;
  const head = { x: snake[0][0] + 0.5 - dx * neckOffset, y: snake[0][1] + 0.5 - dy * neckOffset, dx, dy };
  const neckRadius = 0.257;
  const neck = { ...head, x: head.x + 0.045 * head.dx, y: head.y + 0.045 * head.dy, radius: neckRadius };
  const points = [neck];
  const bands = [];

  const bandLength = 0.78;
  const bandCount = Math.ceil((tailOffset - neckOffset) / bandLength);
  for (let i = 0; i < bandCount; i++) {
    const start = neckOffset + i * bandLength;
    const end = Math.min(start + bandLength, tailOffset);
    const divisions = Math.ceil((end - start) / 0.16);
    const band = [];
    const endPose = poseAt(snake, end);
    for (let j = 0; j <= divisions; j++) {
      const t = j / divisions;
      const offset = start + (end - start) * t;
      const radius = neckRadius * Math.sin(Math.min(1, (tailOffset - offset) / 1.15) * Math.PI / 2);
      band.push({ ...(i === 0 ? neckPose(head, endPose, t) : poseAt(snake, offset)), radius });
    }
    points.push(...band.slice(i ? 1 : 0));
    if (i % 2) bands.push(ribbon(band, 0, 1));
  }

  return {
    body: ribbon(points, -1, 1),
    belly: ribbon(points, 0, 1),
    bands: bands.join(''),
    head: `translate(${head.x} ${head.y}) rotate(${Math.atan2(head.dy, head.dx) * 180 / Math.PI})`,
  };
}
