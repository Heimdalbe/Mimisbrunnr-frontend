import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, directions, turn, step } from './snake.js';
import { dragonFrame } from './snakeVisual.js';

const running = (width = 20, height = 16) => ({ ...createGame(width, height), status: 'running' });

test('food grows the dragon once and respawns on a free cell', () => {
  let game = running();
  for (let i = 0; i < 4; i++) game = step(game, () => 0);
  assert.equal(game.score, 1);
  assert.equal(game.snake.length, 4);
  assert.deepEqual(game.food, [0, 0]);
  assert.equal(new Set(game.snake.map(String)).has(String(game.food)), false);
});

test('the latest legal direction applies immediately without queuing or moving into the neck', () => {
  const game = running();
  assert.equal(turn(game, [-1, 0]), game);
  const up = turn(game, [0, -1]);
  assert.deepEqual(up.direction, [0, -1]);
  assert.equal(up.snake, game.snake);
  assert.equal(turn(up, [-1, 0]), up);
  const down = turn(up, [0, 1]);
  assert.deepEqual(step(down).snake[0], [6, 9]);
  const left = turn(step(down), [-1, 0]);
  assert.deepEqual(step(left).snake[0], [5, 9]);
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

test('the leading edge of the collision cell is just in front of the nose but behind the tongue', () => {
  const [x, y] = [6, 8];
  const nose = -0.186624 + (5387 - 4900) * 1.936 / 605;
  const tongue = -0.186624 + 1.936;

  for (const direction of Object.values(directions)) {
    const [dx, dy] = direction;
    const snake = [[x, y], [x - dx, y - dy], [x - 2 * dx, y - 2 * dy]];
    const frame = dragonFrame(snake, direction);
    const [, headX, headY, angle] = frame.head.match(/translate\(([^ ]+) ([^)]+)\) rotate\(([^)]+)\)/).map(Number);
    const offset = (headX - x - 0.5) * dx + (headY - y - 0.5) * dy;
    assert.equal(angle, Math.atan2(dy, dx) * 180 / Math.PI);
    assert.ok(0.5 - (offset + nose) > 0 && 0.5 - (offset + nose) < 0.15);
    assert.ok(offset + tongue > 0.5);
  }
});

test('the head faces the new direction before the next grid step and the body stays drawable', () => {
  let game = running();

  for (const direction of [null, null, null, null, [0, 1], [-1, 0], null, null, [0, -1], null, [1, 0]]) {
    game = turn(game, direction);
    for (const pose of [game, step(game, () => 0)]) {
      const frame = dragonFrame(pose.snake, pose.direction);
      assert.ok(!Object.values(frame).some((part) => /NaN|Infinity/.test(part)));
      assert.ok(frame.head.endsWith(`rotate(${Math.atan2(pose.direction[1], pose.direction[0]) * 180 / Math.PI})`));
    }
    game = step(game, () => 0);
  }

  assert.equal(game.score, 1);
  assert.equal(game.snake.length, 4);
});
