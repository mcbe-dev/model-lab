// Teahouse racing karts. They are machines: nothing here lifts a nose, breathes or looks around.
// Clips come in three groups that the game plays together:
//   base    idle, drive, reverse   one at a time, from speed and direction; wheel turns end on whole turns
//   layers  steer_*, drift_*, spark_*   added on top with weights that ease in and out
//   actions boost, nitro, spin and the rest   one at a time on top of base and layers, start and end at rest
// Every action ends at the rest pose (spins end on whole turns), so leaving it needs no correction.
import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'

export function kartMotions(products, h) {
 const {wave, smooth, hold, arc, bounce, unit} = h
 const {sin, cos, PI, max, min, round} = Math
 const ease = t => 1 - (1 - unit(t)) ** 2.4
 const out = {}
 for (const kart of products.filter(p => p.kart)) {
  const {id, bike, bones, front, rear, wheelTurns: [frontTurns, rearTurns]} = kart
  const pivot = name => bones.find(b => b.name === name).pivot
  const fronts = bones.filter(b => b.name.startsWith('wheel_front')).map(b => b.name)
  const rears = bones.filter(b => b.name.startsWith('wheel_rear')).map(b => b.name)
  const knuckles = bones.filter(b => b.name.startsWith('knuckle_')).map(b => b.name)
  const caseAt = pivot('smoke_0'), pipeAt = pivot('steam_0')
  const contacts = rears.map(name => {
   const [x, , z] = pivot(name)
   return [x, 1, z + rear.r * .7]
  })
  const nominal = 4, distance = rearTurns * 2 * PI * rear.r / 16
  const driveLength = round(distance / nominal * 20) / 20, reverseLength = 2 * driveLength
  const rate = length => 'q.anim_time + q.delta_time * math.clamp(q.ground_speed * ' + +(length / distance).toFixed(4) + ', 0.1, 4.0)'
  const roller = (p, turns) => {
   for (const name of fronts) p.turn(name, -360 * turns * frontTurns)
   for (const name of rears) p.turn(name, -360 * turns * rearTurns)
  }
  // Effect bones rest inside a housing; these move them from there to a world point plus a drift.
  const from = (p, name, rest, [x, y, z], amount = 1) => p.move(name, (x - rest[0]) * amount, (y - rest[1]) * amount, (z - rest[2]) * amount)
  function puffs(p, u, names, {cycles, strength = 1, travel: [x, y, z], spread = 1 / names.length, offset = 0}) {
   names.forEach((name, i) => {
    const phase = ((u * cycles + i * spread + offset) % 1 + 1) % 1
    p.move(name, x * phase, y * phase, z * phase)
    p.grow(name, strength * smooth((phase - .06) / .2) * (1 - smooth((phase - .55) / .39)))
   })
  }
  const tailpipe = ['steam_0', 'steam_1', 'steam_2'], whistle = ['steam_3', 'steam_4', 'steam_5']
  const blowback = bike ? [0, 3, 8] : [0, 6, 7]
  // Rotate the heart about a raised center instead of its ground pivot, so a roll does not swing the body through the floor.
  function rollAbout(p, angle, height) {
   const a = angle * PI / 180
   p.turn('heart', 0, 0, angle)
   p.move('heart', -height * sin(a), height * (1 - cos(a)), 0)
  }
  // A bike leans its whole chassis about the ground line; rising with the lean keeps the tire edge on the floor.
  const lean = (p, angle) => {
   p.turn('chassis', 0, 0, angle)
   p.move('chassis', 0, 1.8 * Math.abs(sin(angle * PI / 180)), 0)
  }
  const engine = (p, u, cycles, amount) => {
   p.move('body', 0, amount * wave(u, 0, cycles))
   p.turn('body', 0, 0, amount * 2 * wave(u, .25, cycles / 2))
  }
  function steer(p, s) {
   if (bike) {
    p.turn('fork', 0, -14 * s)
    lean(p, -16 * s)
   } else {
    for (const name of knuckles) p.turn(name, 0, -22 * s)
    p.turn('helm', 0, 0, -70 * s)
    p.turn('body', 0, 0, 2.5 * s)
   }
  }
  function drift(p, u, s) {
   if (bike) {
    p.turn('heart', 0, -18 * s)
    lean(p, -10 * s)
    p.turn('fork', 0, 22 * s)
   } else {
    p.turn('heart', 0, -24 * s)
    for (const name of knuckles) p.turn(name, 0, 34 * s)
    p.turn('helm', 0, 0, 100 * s)
    p.turn('body', 0, 0, 1.5 * s)
   }
   // Tire smoke: two puffs per rear wheel roll back from the contact patch and grow.
   for (let i = 0; i < 4; i++) {
    const contact = contacts[i % contacts.length], phase = ((u * 4 + i * .25) % 1 + 1) % 1
    const name = 'smoke_' + i
    from(p, name, caseAt, contact)
    p.move(name, s * 2 * phase, 5 * phase, 9 * phase)
    p.grow(name, 2.2 * smooth((phase - .04) / .16) * (1 - smooth((phase - .6) / .4)))
   }
  }
  function sparks(p, u, stage) {
   for (let k = 0; k < 4; k++) {
    const name = 'spark_' + (k + 4 * (stage - 1)), contact = contacts[k % contacts.length]
    const phase = ((u * 10 + k * .37) % 1 + 1) % 1
    from(p, name, caseAt, contact)
    p.move(name, ((k % 2) - .5) * 3 * phase, 3 * sin(PI * phase) + .5, 6 * phase)
    const size = stage === 1 ? 2.4 : 3
    p.grow(name, size, size, size * (1 + 1.5 * phase))
   }
  }
  // Hatch and bonnet both open with negative pitch: the hatch swings its foot back and up, the bonnet lifts its back edge.
  function deploy(p, open, slide) {
   p.turn('hatch', -105 * open)
   p.move('booster', 0, 0, 7.5 * slide)
  }
  function flames(p, u, names, amount, reach, size) {
   names.forEach((name, i) => {
    const flicker = 1 + .22 * wave(u, i * .31, 14 + 3 * i)
    p.move(name, 0, 0, (reach + 2.6 * i) * min(1, 3 * amount) + .5 * amount)
    p.grow(name, amount * size * flicker * (1 - .18 * i), amount * size * flicker * (1 - .18 * i), amount * size * (1.4 + .5 * i) * flicker)
   })
  }
  const flameA = ['flame_0', 'flame_1', 'flame_2'], flameB = ['flame_3', 'flame_4', 'flame_5']
  const pump = (u, at, width = .16) => arc((u - at) / width)

  const motion = {
   clips: [
    {key: 'idle', length: 2, loop: true, base: true},
    {key: 'drive', length: driveLength, loop: true, base: true, travel: true, rate: rate(driveLength)},
    {key: 'reverse', length: reverseLength, loop: true, base: true, rate: rate(reverseLength)},
    {key: 'steer_left', length: 2, loop: true, layer: true, under: ['drive']},
    {key: 'steer_right', length: 2, loop: true, layer: true, under: ['drive']},
    {key: 'drift_left', length: 2, loop: true, layer: true, under: ['drive', 'steer_left']},
    {key: 'drift_right', length: 2, loop: true, layer: true, under: ['drive', 'steer_right']},
    {key: 'spark_1', length: 2, loop: true, layer: true, under: ['drive', 'steer_left', 'drift_left']},
    {key: 'spark_2', length: 2, loop: true, layer: true, under: ['drive', 'steer_left', 'drift_left']},
    {key: 'rev', length: 2.4, trigger: true, under: ['idle']},
    {key: 'boost', length: 1.6, trigger: true, under: ['drive'], speed: 1.5},
    {key: 'nitro', length: 3.2, trigger: true, under: ['drive'], speed: 2.2},
    {key: 'ramp_jump', length: 1.4, trigger: true, under: ['drive']},
    {key: 'spin', length: 1.6, trigger: true, under: ['drive'], speed: 0},
    {key: 'slip', length: 1.4, trigger: true, under: ['drive'], speed: .5},
    {key: 'launch', length: 1.8, trigger: true, under: ['idle'], speed: 0},
    {key: 'bump', length: 1.2, trigger: true, under: ['idle'], speed: 0},
    {key: 'respawn', length: 1.8, trigger: true, under: ['idle'], speed: 0},
    {key: 'item', length: 1.6, trigger: true, under: ['drive']},
    {key: 'show_off', length: 3, trigger: true, under: ['idle'], speed: 0},
    {key: 'finish', length: 2.4, trigger: true, under: ['drive']},
    {key: 'hit', length: .5, under: ['idle']},
    {key: 'death', length: 2.4}
   ],
   idle(p, u) {
    engine(p, u, 8, .14)
    puffs(p, u, tailpipe, {cycles: 2, strength: .7, travel: bike ? [0, 3, 6] : [0, 8, 2]})
   },
   drive(p, u) {
    roller(p, u)
    engine(p, u, 2 * max(1, round(driveLength * 3)), .08)
    puffs(p, u, tailpipe, {cycles: max(1, round(driveLength * 1.5)), strength: .9, travel: blowback})
   },
   reverse(p, u) {
    roller(p, -u)
    engine(p, u, 2 * max(1, round(reverseLength * 2.5)), .1)
    puffs(p, u, tailpipe, {cycles: max(1, round(reverseLength)), strength: .8, travel: bike ? [0, 3, 4] : [0, 7, 3]})
   },
   steer_left: p => steer(p, 1),
   steer_right: p => steer(p, -1),
   drift_left: (p, u) => drift(p, u, 1),
   drift_right: (p, u) => drift(p, u, -1),
   spark_1: (p, u) => sparks(p, u, 1),
   spark_2: (p, u) => sparks(p, u, 2),
   // Start-line revving: three throttle blips shake the engine and pop the steam valve, then the rear wheels break loose.
   rev(p, u) {
    const blip = pump(u, .1, .14) + pump(u, .34, .14) + pump(u, .58, .2)
    engine(p, u, 24, .08 + .3 * blip)
    p.move('body', 0, -.4 * blip)
    puffs(p, u, whistle, {cycles: 3, strength: 1.2 * min(1, blip + .2) * (1 - smooth((u - .82) / .16)), travel: [0, 10, 1], offset: .9})
    for (const name of rears) p.turn(name, -720 * smooth((u - .78) / .22))
   },
   boost(p, u) {
    const open = hold(u, 0, .1, .9, 1), slide = hold(u, .06, .24, .76, .94), fire = hold(u, .22, .3, .7, .78)
    deploy(p, open, slide)
    flames(p, u, flameA, fire, 4, 2)
    p.move('body', 0, 0, .6 * fire)
    engine(p, u, 20, .12 * fire)
   },
   // Nitro runs the booster out first, then pushes the nitro core further and opens its fins: a second stage.
   nitro(p, u) {
    const open = hold(u, 0, .05, .95, 1), slide = hold(u, .03, .12, .88, .97), stage = hold(u, .13, .23, .77, .87)
    const small = hold(u, .11, .15, .2, .25), fire = hold(u, .22, .28, .74, .79)
    deploy(p, open, slide)
    p.move('nitro', 0, 0, 5 * stage)
    for (const s of sides) {
     p.move('fin_' + side(s), s * 2 * stage, 0, 0)
     p.turn('fin_' + side(s), 0, s * 60 * stage)
    }
    flames(p, u, flameA, small + .6 * fire, 4, 1.4)
    flames(p, u, flameB, fire, 4, 2.2)
    p.move('body', 0, 0, .5 * small + 1 * fire)
    engine(p, u, 40, .1 + .12 * fire)
   },
   // A ramp hop: the suspension loads, the kart leaves the ground level, the wheels drop on their springs and it lands.
   ramp_jump(p, u) {
    const load = bounce(u, .06, .06), air = (u - .12) / .5, land = bounce(u, .66, .07)
    p.move('heart', 0, 12 * arc(air) + 1.2 * arc((u - .72) / .14))
    p.move('body', 0, -.8 * load + 1 * hold(u, .14, .22, .52, .6) - 1.2 * land)
   },
   // Banana: two whole turns that slow down, the body leaning out of the spin.
   spin(p, u) {
    p.turn('heart', 0, 720 * ease(u / .86))
    const tilt = hold(u, 0, .1, .66, .9)
    if (bike) lean(p, 12 * tilt)
    else p.turn('body', 0, 0, 3.5 * tilt + 1.2 * bounce(u, .9, .06))
   },
   // Oil slick: the rear steps out left and right, each swing smaller, with the wheels catching it.
   slip(p, u) {
    const decay = (1 - unit(u)) ** 1.4, swing = sin(2 * PI * 2.5 * u) * decay
    p.turn('heart', 0, 24 * swing)
    p.move('heart', 1.5 * sin(2 * PI * 1.25 * u) * decay, 0, 0)
    if (bike) {
     lean(p, 8 * swing)
     p.turn('fork', 0, -16 * swing)
    } else {
     p.turn('body', 0, 0, 2.5 * swing)
     for (const name of knuckles) p.turn(name, 0, -18 * swing)
     p.turn('helm', 0, 0, 50 * swing)
    }
   },
   // Struck by an item: thrown up, one full barrel roll in the air, a hard landing on the springs.
   launch(p, u) {
    const air = u / .56
    p.move('heart', 0, 18 * arc(air) + 1.4 * arc((u - .6) / .14))
    rollAbout(p, 360 * smooth(air), 9)
    p.move('body', 0, -.9 * bounce(u, .6, .07) - .4 * bounce(u, .78, .05))
    p.turn('body', 0, 0, 3 * wave(u, .6, 3) * hold(u, .56, .6, .7, .95))
   },
   // Wall: stopped dead, knocked back, nose dips on the springs and the panels rattle.
   bump(p, u) {
    const hitAt = bounce(u, .06, .06), back = hold(u, 0, .1, .14, .72)
    p.move('heart', 0, 0, 3.5 * back)
    p.turn('body', -2 * hitAt - .7 * bounce(u, .24, .08))
    p.move('body', 0, -.6 * hitAt)
    const rattle = wave(u, 0, 8) * (1 - smooth(u / .6))
    p.turn('body', 0, 0, 1.6 * rattle)
    p.turn('hatch', -6 * max(0, rattle))
    p.turn('bonnet', -8 * max(0, -rattle))
    puffs(p, u, whistle, {cycles: 1, strength: 1.3 * hold(u, 0, .05, .3, .7), travel: [0, 9, 3]})
   },
   // Respawn: dropped back onto the track from above, two bounces on the springs.
   respawn(p, u) {
    const fall = unit(u / .3)
    p.move('heart', 0, 22 * (1 - fall * fall) + 3 * arc((u - .3) / .2) + .8 * arc((u - .52) / .12))
    p.move('body', 0, -1.2 * bounce(u, .31, .06) - .6 * bounce(u, .51, .05))
    puffs(p, u, whistle, {cycles: 1, strength: 1.4 * hold(u, .28, .34, .5, .8), travel: [0, 8, 0], offset: -.28})
   },
   // Item: the bonnet lifts, the brass launcher rises, fires with a recoil, sinks back and the bonnet shuts.
   item(p, u) {
    const open = hold(u, 0, .12, .8, .92), rise = hold(u, .1, .24, .64, .8), kick = bounce(u, .43, .05)
    p.turn('bonnet', -75 * open)
    p.move('launcher', 0, (bike ? 4 : 5) * rise - 1.2 * kick)
    p.turn('launcher', 12 * rise)
    p.move('body', 0, -.5 * kick)
   },
   // Show-off: three hydraulic pumps, a flourish of the steering wheel and a quick tease of the booster.
   show_off(p, u) {
    const pumps = pump(u, .06) + pump(u, .26) + pump(u, .46)
    p.move('body', 0, 2.4 * pumps)
    if (bike) p.turn('fork', 0, 12 * sin(2 * PI * smooth((u - .05) / .6)))
    else p.turn('helm', 0, 0, 360 * smooth((u - .08) / .5))
    const tease = hold(u, .66, .74, .86, .96)
    deploy(p, tease, .4 * hold(u, .7, .76, .84, .92))
    flames(p, u, flameA, hold(u, .76, .78, .82, .84), 2, 1)
    engine(p, u, 30, .05 + .15 * tease)
   },
   // Finish: three long blasts on the steam whistle, the springs bouncing with each one.
   finish(p, u) {
    const blasts = pump(u, .06, .2) + pump(u, .34, .2) + pump(u, .62, .24)
    p.move('body', 0, 1.1 * blasts)
    puffs(p, u, whistle, {cycles: 3, strength: 2 * blasts, travel: [0, 16, 2], spread: .12})
   },
   hit(p, u) {
    const k = h.recoil(u)
    if (bike) lean(p, 7 * k)
    else p.turn('body', 0, 0, 4 * k)
    p.move('body', 0, .6 * k)
    p.turn('heart', 0, 4 * k)
   },
   // Breakdown: the engine sputters out, the hatch flops open, the springs give and steam leaks away.
   death(p, u) {
    const sputter = 1 - smooth(u / .5), sag = smooth((u - .3) / .3)
    engine(p, u, 20, .25 * sputter)
    puffs(p, u, tailpipe, {cycles: 3, strength: sputter, travel: blowback})
    puffs(p, u, whistle, {cycles: 2, strength: 1.5 * hold(u, .3, .4, .7, .95), travel: [0, 10, 1]})
    p.turn('hatch', -40 * smooth((u - .25) / .18) + 8 * bounce(u, .48, .06))
    if (bike) {
     const tip = unit((u - .3) / .3) ** 2
     p.turn('chassis', 0, 0, 4 * wave(u, 0, 3) * (1 - smooth(u / .3)) - 78 * tip + 4 * bounce(u, .64, .06))
     p.turn('fork', 0, -28 * sag)
    } else {
     p.move('body', 0, -1 * sag)
     p.turn('body', 0, 0, -2 * sag)
     p.turn('knuckle_front_left', 0, 10 * sag, 12 * smooth((u - .45) / .2))
     p.turn('bonnet', -10 * smooth((u - .4) / .15) + 6 * bounce(u, .58, .05))
    }
    p.land()
   }
  }
  out[id] = motion
 }
 return out
}
