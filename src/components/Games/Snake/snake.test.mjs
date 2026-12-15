import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, directions, turn, step } from './snake.js';
import { bodyPoseAt, createMotion, dragonFrame } from './snakeVisual.js';

const running = (width = 20, height = 16) => ({ ...createGame(width, height), status: 'running' });

test('food grows the dragon once and respawns on a free cell', () => {
  let game = running();
  for (let i = 0; i < 4; i++) game = step(game, () => 0);
  assert.equal(game.score, 1);
  assert.equal(game.snake.length, 4);
  assert.deepEqual(game.food, [0, 0]);
  assert.equal(new Set(game.snake.map(String)).has(String(game.food)), false);
});

test('the latest legal direction applies at the next corner without queuing extra turns', () => {
  const game = running();
  assert.equal(turn(game, [-1, 0]), game);
  const up = turn(game, [0, -1]);
  assert.deepEqual(up.nextDirection, [0, -1]);
  assert.equal(up.snake, game.snake);
  assert.equal(turn(up, [-1, 0]), up);
  const down = turn(up, [0, 1]);
  const corner = step(down);
  assert.deepEqual(corner.snake[0], [7, 8]);
  assert.deepEqual(corner.direction, [0, 1]);
  assert.equal(corner.nextDirection, null);
  assert.deepEqual(step(corner).snake[0], [7, 9]);
  const left = turn(corner, [-1, 0]);
  assert.deepEqual(step(step(left)).snake[0], [6, 9]);
});

test('walls and the body end the round without moving outside the board', () => {
  let game = running(8, 8);
  for (let i = 0; i < 20; i++) game = step(game, () => 0);
  assert.equal(game.status, 'over');
  assert.ok(game.snake.every(([x, y]) => x >= 0 && x < 8 && y >= 0 && y < 8));
  game = { ...running(), snake: [[2, 2], [2, 3], [3, 3], [3, 2], [3, 1]], direction: [1, 0] };
  assert.equal(step(game).status, 'over');
});

test('moving into the vacating tail is allowed', () => {
  const game = { ...running(), snake: [[2, 2], [2, 3], [3, 3], [3, 2]], direction: [1, 0] };
  assert.equal(step(game).status, 'running');
});

test('filling the final free cell wins without attempting to place more food', () => {
  const game = { ...running(2, 2), snake: [[0, 0], [0, 1], [1, 1]], food: [1, 0], score: 0 };
  const won = step(game);
  assert.equal(won.status, 'won');
  assert.equal(won.score, 1);
  assert.equal(won.snake.length, 4);
  assert.equal(won.food, null);
});

test('pause and restart work on rectangular boards at both dimension limits', () => {
  for (const [width, height] of [[8, 40], [40, 8]]) {
    const fresh = createGame(width, height);
    assert.equal(fresh.width * fresh.height - fresh.snake.length, 317);
    assert.equal(fresh.score, 0);
    const paused = { ...fresh, status: 'paused' };
    assert.equal(step(paused), paused);
    assert.ok(fresh.snake.every(([x, y]) => x >= 0 && x < width && y >= 0 && y < height));
  }
});

test('the nose extends slightly beyond the collision cell for tolerance', () => {
  const [x, y] = [6, 8];
  const nose = -0.186624 + (5387 - 4900) * 1.936 / 605;
  const tongue = -0.186624 + 1.936;

  for (const direction of Object.values(directions)) {
    const [dx, dy] = direction;
    const snake = [[x, y], [x - dx, y - dy], [x - 2 * dx, y - 2 * dy]];
    const trail = [[x - 3 * dx, y - 3 * dy], [x - 4 * dx, y - 4 * dy]];
    const frame = dragonFrame(createMotion({ ...running(), snake, trail, direction, status: 'ready' }));
    const [, headX, headY, angle] = frame.head.match(/translate\(([^ ]+) ([^)]+)\) rotate\(([^)]+)\)/).map(Number);
    const offset = (headX - x - 0.5) * dx + (headY - y - 0.5) * dy;
    assert.equal(angle, Math.atan2(dy, dx) * 180 / Math.PI);
    assert.ok(offset + nose - 0.5 > 0.05 && offset + nose - 0.5 < 0.15);
    assert.ok(offset + tongue > 0.5);
  }
});

test('the body follows a rounded quarter-circle inside a corner without an outward kink', () => {
  const route = [[2, 1], [2, 2], [1, 2], [0, 2]];
  const start = bodyPoseAt(route, 1.45);
  const end = bodyPoseAt(route, 0.55);
  assert.ok(Math.abs(start.dx - 1) < 0.001 && Math.abs(start.dy) < 0.001);
  assert.ok(Math.abs(end.dx) < 0.001 && Math.abs(end.dy + 1) < 0.001);
  for (let i = 0; i <= 20; i++) {
    const point = bodyPoseAt(route, 1.45 - 0.9 * i / 20);
    assert.ok(point.x <= 2.5 && point.y <= 2.5);
    assert.ok(Math.abs(Math.hypot(point.x - 2.05, point.y - 2.05) - 0.45) < 0.001);
  }
});

function headPose(frame) {
  return frame.head.match(/translate\(([^ ]+) ([^)]+)\) rotate\(([^)]+)\)/).slice(1).map(Number);
}

function assertSamePose(first, second) {
  assert.deepEqual(first.front, second.front);
  for (const key of ['body', 'belly', 'bands', 'head']) {
    const a = first[key].match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
    const b = second[key].match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
    assert.equal(a.length, b.length);
    assert.ok(a.every((value, index) => Math.abs(value - b[index]) < 0.002), key);
  }
}

test('straight motion crosses cells continuously and food is eaten at the end of a step', () => {
  const game = { ...running(), food: [7, 8] };
  const motion = createMotion(game);
  assert.deepEqual(dragonFrame(motion, 0).front, [6.5, 8.5]);
  assert.deepEqual(dragonFrame(motion, 0.5).front, [7, 8.5]);
  assert.deepEqual(dragonFrame(motion, 1).front, [7.5, 8.5]);
  assert.equal(game.score, 0);
  const next = step(game, () => 0);
  assert.equal(next.score, 1);
  assertSamePose(dragonFrame(motion, 1), dragonFrame(createMotion(next), 0));
});

test('quick consecutive turns keep the head, neck and body continuous across grid steps', () => {
  let game = running();

  for (const direction of [null, null, null, [0, 1], [-1, 0], [0, -1], [-1, 0], [0, 1], [1, 0], [0, 1]]) {
    game = turn(game, direction);
    const motion = createMotion(game);
    let previous = dragonFrame(motion);
    for (let i = 1; i <= 20; i++) {
      const frame = dragonFrame(motion, i / 20);
      const [x, y, angle] = headPose(frame);
      const [px, py, previousAngle] = headPose(previous);
      assert.ok(Math.hypot(x - px, y - py) < 0.1);
      assert.ok(Math.abs(((angle - previousAngle + 540) % 360) - 180) < 8);
      assert.ok(Math.abs(Math.hypot(frame.front[0] - x, frame.front[1] - y) - 0.77) < 0.001);
      assert.ok(!/NaN|Infinity/.test(frame.body + frame.belly + frame.bands));
      previous = frame;
    }
    const next = step(game, () => 0);
    assert.equal(next.status, 'running');
    const start = dragonFrame(createMotion(next));
    assertSamePose(start, previous);
    game = next;
  }

  assert.equal(game.score, 1);
  assert.equal(game.snake.length, 4);
});
