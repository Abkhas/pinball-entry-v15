// BLUENOTE collisions. The round posts capping the guide ends: a ball
// rolling off a guide meets a post, not a sharp corner. Walls themselves are
// collided per substep inside physics.moveBall; riding balls skip the table
// entirely — the rail owns them until the exit.
import { collideCircle } from './physics.js';
import { POSTS } from './walls.js';

export function collidePosts(b) {
  if (b.rail) return;
  for (const p of POSTS) collideCircle(b, p.x, p.y, p.r, 0.4);
}
