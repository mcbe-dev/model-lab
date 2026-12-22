import {unit, smooth} from '../beats.mjs'

const {sin, PI, min} = Math

// Beats of the kitchen machines. Bodies that fall drop with `p.land`, because no leg holds them up.
export const drop = t => unit(t) ** 2
export const recoil = u => sin(PI * min(1, u * 1.6) ** .7) * (u < .625 ? 1 : 0)
export const shutdown = length => ({key: 'death', length})

// Steam puffs grow from nothing, drift along `travel` and fade.
export function puffs(p, u, {cycles, strength = 1, travel: [x, y, z], spread = .33, offset = 0}) {
 for (let i = 0; i < 3; i++) {
  const name = 'steam_' + i, phase = ((u * cycles + i * spread + offset) % 1 + 1) % 1
  p.move(name, x * phase, y * phase, z * phase)
  p.grow(name, strength * smooth((phase - .06) / .2) * (1 - smooth((phase - .55) / .39)))
 }
}
