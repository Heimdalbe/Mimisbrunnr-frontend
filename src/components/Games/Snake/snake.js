export const snakeTick = 140;

export const directions = {
  ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowDown: [0, 1], ArrowLeft: [-1, 0],
};

const same = (a, b) => a[0] === b[0] && a[1] === b[1];

export function createGame(width = 20, height = 16) {
  const x = Math.floor(width / 3), y = Math.floor(height / 2);
  return {
    width, height, snake: [[x, y], [x - 1, y], [x - 2, y]],
    trail: [[x - 3, y], [x - 4, y]], direction: [1, 0], nextDirection: null,
    food: [Math.min(width - 2, x + 4), y], score: 0, status: 'ready',
  };
}

export function turn(game, direction) {
  if (!direction || same(direction, game.direction.map((v) => -v))
    || same(direction, game.nextDirection ?? game.direction)) return game;
  return { ...game, nextDirection: direction };
}

export function nextMove(game) {
  const head = game.snake[0].map((v, i) => v + game.direction[i]);
  const eating = Boolean(game.food && same(head, game.food));
  const body = eating ? game.snake : game.snake.slice(0, -1);
  const blocked = head[0] < 0 || head[0] >= game.width || head[1] < 0 || head[1] >= game.height
    || body.some((p) => same(p, head));
  return { head, eating, body, blocked };
}

export function step(game, random = Math.random) {
  if (game.status !== 'running') return game;
  const { head, eating, body, blocked } = nextMove(game);
  if (blocked) return { ...game, status: 'over' };
  const snake = [head, ...body];
  const trail = eating ? game.trail : [game.snake.at(-1), game.trail[0]];
  const next = {
    ...game, snake, trail, direction: game.nextDirection ?? game.direction, nextDirection: null,
    score: game.score + Number(eating),
  };
  if (!eating) return next;
  const free = [];
  const occupied = new Set(snake.map(([x, y]) => y * game.width + x));
  for (let y = 0; y < game.height; y++) {
    for (let x = 0; x < game.width; x++) {
      if (!occupied.has(y * game.width + x)) free.push([x, y]);
    }
  }
  return { ...next, food: free.length ? free[Math.floor(random() * free.length)] : null,
    status: free.length ? 'running' : 'won' };
}
