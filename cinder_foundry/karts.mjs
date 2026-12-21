import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'

// Racing karts for the foundry yard. They are machines: every motion comes from
// wheels, springs, a steering linkage or a deployable part, never from a body that moves
// like an animal. Each one leaves an open seat for the rider.

// Motion previews look from behind so the booster and the drift sparks stay in view.
const vehicle = {role: 'Vehicle', yaw: .72, pitch: .24, motionYaw: 2.3}

// A tire is four bars crossed at 45 degrees, so it reads round while it spins. The diagonal
// bars sit half a unit inside the sidewall so no two faces share a plane. The ivory spoke
// shows the spin and stays inside the tread on every turn.
function tire(box, x, y, z, w, size, out, k = Math.round(size * .3)) {
 box('slate', x, y, z, w, size, k)
 box('slate', x, y, z, w, k, size)
 for (const pitch of [45, -45]) box('slate', x, y, z, w - 1, k, size, {pitch})
 box('ivory', x, y, z, w + 1, 1, size - 3)
 box('plate', x + out * (w / 2 + .5), y, z, 1, k, k)
}

// Exhaust stack: a copper collar, an iron cap and three puffs that rise from it.
function stack(bone, box, tag, x, y, z, parent) {
 bone('exhaust_' + tag, x, y, z, parent)
 box('copper', x, y, z, 3, 3, 3)
 box('iron', x, y + 2.5, z, 2, 2, 2)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + tag + '_' + i, x, y + 3.65, z, 'exhaust_' + tag)
  box('smoke', x, y + 5, z, 3 - i, 3 - i, 3 - i)
 }
}

// Tire smoke and drift sparks rest inside the rear tire, so they stay hidden until the
// drift layer carries them out behind the wheel.
function driftKit(bone, box, x, y, z, parent = 'heart') {
 for (const s of sides) {
  for (let i = 0; i < 3; i++) {
   bone('smoke_tire_' + side(s) + '_' + i, s * x, y, z, parent)
   box('smoke', s * x, y, z, 2, 2, 2)
  }
  ;['lava', 'gold', 'lamp'].forEach((paint, i) => {
   bone('ember_spark_' + side(s) + '_' + (i + 1), s * x, y, z, parent)
   box(paint, s * x, y, z, 1, 1, 1)
  })
 }
}

// The booster sleeps inside the engine. Boost slides it out of the back; nitro slides it
// out, then extends the sleeve and swings two canisters out of the engine sides.
function booster(bone, box, {x = 0, y, z, parent = 'body', canister, small = false}) {
 bone('booster', x, y, z, parent)
 box('steel', x, y, z, ...small ? [4, 2, 4] : [6, 4, 5])
 box('iron', x, y, z + 1.5, ...small ? [3, 2, 1] : [5, 5, 1])
 bone('booster_ext', x, y, z + 1, 'booster')
 box('guard', x, y, z + 1, ...small ? [2, 1, 2] : [4, 3, 2])
 ;(small ? [['lava', 2, 1, 2], ['lava', 1, 1, 3], ['gold', 1, 1, 2], ['gold', 1, 1, 1]] : [['lava', 3, 3, 3], ['lava', 2, 2, 3], ['gold', 2, 2, 2], ['gold', 1, 1, 2]]).forEach(([paint, w, h, d], i) => {
  bone('ember_flame_' + i, x, y, z + .5, 'booster')
  box(paint, x, y, z + .5, w, h, d)
 })
 const [cx, cy, cz, w, h, d] = canister
 for (const s of sides) {
  bone('nitro_' + side(s), s * cx, cy, cz, parent)
  box('stripes', s * cx, cy, cz, w, h, d)
  box('lava', s * cx, cy, cz + d / 2 + .5, 1, 1, 1)
 }
}

export function addKarts(creature) {
 {
  const {bone, box} = creature('ingot_kart', {
   ...vehicle,
   story: 'The first kart the foundry built for the yard races. A furnace sits behind the seat and a hot grille glows in the nose, and the whole thing weighs less than one of the titan\'s ingots.',
   health: 40, collision: {width: 1.4, height: 1},
   kart: {kind: 'car', seat: [0, -.15, .1], nitro: [5, 1]}
  })
  bone('heart', 0, 5, 0, null)
  box('iron', 0, 2.5, 0, 14, 1, 26)
  for (const s of sides) {
   box('steel', s * 7.5, 4.5, -11, 3, 1, 1)
   box('steel', s * 7.75, 5, 11, 3, 1, 1)
  }
  box('stripes', 0, 4, -16, 16, 3, 2)
  box('plate', 0, 4, 16, 16, 2, 2)

  bone('body', 0, 6, 0)
  for (const s of sides) {
   box('guard', s * 7, 6.5, 1, 3, 5, 12)
   box('ivory', s * 7, 9.5, 1, 3, 1, 10)
  }
  box('red', 0, 6, -10, 10, 4, 8)
  box('grate', 0, 6.5, -14.5, 8, 5, 1)
  box('iron', 0, 8.5, -5.5, 8, 1, 3)
  box('steel', 0, 10, -7, 1, 2, 1)
  box('steel', 0, 11.5, -6, 1, 1, 3)
  box('slate', 0, 5, 2, 8, 2, 7)
  box('red', 0, 10, 6.5, 8, 8, 2, {pitch: 12})
  box('iron', 0, 9, 11.5, 12, 8, 7)
  box('guard', 0, 13.5, 11.5, 13, 1, 8)
  for (const s of sides) box('plate', s * 6.5, 9, 11.5, 1, 4, 4)
  stack(bone, box, 'stack', -3.5, 15.5, 12, 'body')
  booster(bone, box, {y: 9, z: 12, canister: [3.5, 11.5, 11, 2, 2, 5]})
  bone('hatch', 2.5, 14, 14.5, 'body')
  box('plate', 2.5, 14.5, 12, 4, 1, 5)
  bone('steering', 0, 11.5, -4, 'body')
  box('slate', 0, 13.5, -4, 6, 1, 1)
  box('slate', 0, 9.5, -4, 6, 1, 1)
  for (const s of sides) box('slate', s * 3, 11.5, -4, 1, 5, 1)
  box('red', 0, 11.5, -4, 2, 2, 1)
  box('steel', 0, 11.5, -4, 5, 1, 1)

  for (const s of sides) {
   bone('knuckle_front_' + side(s), s * 10, 4.5, -11)
   bone('wheel_front_' + side(s), s * 10, 4.5, -11, 'knuckle_front_' + side(s))
   tire(box, s * 10, 4.5, -11, 3, 9, s)
   bone('wheel_rear_' + side(s), s * 10.5, 5, 11)
   tire(box, s * 10.5, 5, 11, 4, 10, s)
  }
  driftKit(bone, box, 10.5, 5, 11)
 }

 {
  const {bone, box, drum} = creature('crucible_coupe', {
   ...vehicle,
   story: 'A heavy kart built around a cracked crucible. The pot still holds a puddle of melt under the hood, so it runs warm on the coldest night and leaves a glow on the track.',
   health: 46, collision: {width: 1.5, height: 1},
   kart: {kind: 'car', seat: [0, -.1, .15], nitro: [5, 1]}
  })
  bone('heart', 0, 5, 0, null)
  box('iron', 0, 2.5, 0, 15, 1, 28)
  for (const s of sides) {
   box('steel', s * 8.25, 4.5, -11, 3, 1, 1)
   box('steel', s * 8.25, 5, 12, 3, 1, 1)
  }
  box('plate', 0, 4, -17, 18, 2, 2)
  box('stripes', 0, 3.5, 17, 16, 3, 2)

  bone('body', 0, 6, 0)
  drum('red', 0, 7, -9.5, 12, 5, 3)
  box('iron', 0, 10, -9.5, 10, 1, 10)
  box('lava', 0, 10.2, -9.5, 6, 1, 6)
  box('grate', 0, 7, -16, 8, 4, 1)
  for (const s of sides) {
   box('guard', s * 7.5, 7, 2, 3, 6, 14)
   box('stripes', s * 7.5, 10.5, 2, 3, 1, 12)
  }
  box('slate', 0, 5, 3, 8, 2, 7)
  box('red', 0, 10.5, 7.5, 9, 9, 2, {pitch: 12})
  box('iron', 0, 9.5, 12.5, 13, 9, 7)
  box('guard', 0, 14.5, 12.5, 14, 1, 8)
  for (const s of sides) box('plate', s * 7, 9.5, 12.5, 1, 5, 5)
  for (const s of sides) stack(bone, box, side(s), s * 4, 16.5, 13.5, 'body')
  booster(bone, box, {y: 9, z: 13, canister: [4.5, 12.5, 12, 2, 2, 5]})
  bone('hatch', 0, 15, 15.5, 'body')
  box('plate', 0, 15.5, 13.5, 3, 1, 4)
  bone('steering', 0, 12, -3.5, 'body')
  box('slate', 0, 14, -3.5, 6, 1, 1)
  box('slate', 0, 10, -3.5, 6, 1, 1)
  for (const s of sides) box('slate', s * 3, 12, -3.5, 1, 5, 1)
  box('red', 0, 12, -3.5, 2, 2, 1)
  box('steel', 0, 12, -3.5, 5, 1, 1)
  box('steel', 0, 12, -5.5, 1, 1, 3)
  box('steel', 0, 11, -6.5, 1, 1, 1)

  for (const s of sides) {
   bone('knuckle_front_' + side(s), s * 11, 4.5, -11)
   bone('wheel_front_' + side(s), s * 11, 4.5, -11, 'knuckle_front_' + side(s))
   tire(box, s * 11, 4.5, -11, 4, 9, s)
   bone('wheel_rear_' + side(s), s * 11, 5, 12)
   tire(box, s * 11, 5, 12, 4, 10, s)
  }
  driftKit(bone, box, 11, 5, 12)
 }

 {
  const {bone, box} = creature('anvil_dragster', {
   ...vehicle,
   story: 'A long kart with an anvil horn for a nose and drive wheels as tall as a coal bin. Its three stacks bark in turn and the striped wing keeps the rear tires on the plates.',
   health: 50, collision: {width: 1.6, height: 1.2},
   kart: {kind: 'car', seat: [0, -.05, .2], nitro: [4, 1.5]}
  })
  bone('heart', 0, 6, 0, null)
  box('iron', 0, 3.5, -2, 10, 1, 30)
  box('steel', 0, 3.5, -15, 14, 1, 1)
  for (const s of sides) box('steel', s * 7.75, 7, 11, 3, 1, 1)
  box('plate', 0, 4.5, 17.5, 14, 2, 2)

  bone('body', 0, 7, 0)
  box('steel', 0, 6, -14, 6, 3, 10)
  box('steel', 0, 6, -21, 4, 2, 4)
  box('ivory', 0, 6, -24, 2, 2, 2)
  box('red', 0, 7.5, -7, 10, 4, 6)
  box('grate', 0, 7.5, -10.5, 8, 4, 1)
  for (const s of sides) {
   box('guard', s * 6, 7.5, 2, 2, 5, 12)
   box('ivory', s * 6, 10.5, 2, 2, 1, 10)
  }
  box('slate', 0, 6, 3, 8, 2, 7)
  box('red', 0, 11, 7.5, 8, 8, 2, {pitch: 12})
  box('iron', 0, 11, 12.5, 10, 10, 7)
  box('guard', 0, 16.5, 12.5, 11, 1, 8)
  ;[-3.5, 0, 3.5].forEach((x, i) => stack(bone, box, String(i), x, 18.5, 10.5, 'body'))
  bone('rear_wing', 0, 19.5, 15, 'body')
  for (const s of sides) box('steel', s * 4, 19.5, 15, 1, 5, 2)
  box('blade', 0, 22.5, 15, 16, 1, 4)
  booster(bone, box, {y: 10, z: 13, canister: [3, 13.5, 12, 2, 2, 5]})
  bone('hatch', 0, 17, 16, 'body')
  box('plate', 0, 17.5, 14.5, 3, 1, 3)
  bone('steering', 0, 12, -3, 'body')
  box('slate', 0, 14, -3, 6, 1, 1)
  box('slate', 0, 10, -3, 6, 1, 1)
  for (const s of sides) box('slate', s * 3, 12, -3, 1, 5, 1)
  box('red', 0, 12, -3, 2, 2, 1)
  box('steel', 0, 12, -3, 5, 1, 1)

  for (const s of sides) {
   bone('knuckle_front_' + side(s), s * 8, 3.5, -15)
   bone('wheel_front_' + side(s), s * 8, 3.5, -15, 'knuckle_front_' + side(s))
   tire(box, s * 8, 3.5, -15, 3, 7, s)
   bone('wheel_rear_' + side(s), s * 11.5, 7, 11)
   tire(box, s * 11.5, 7, 11, 5, 14, s)
  }
  driftKit(bone, box, 11.5, 7, 11)
 }

 {
  const {bone, box} = creature('piston_cycle', {
   ...vehicle,
   story: 'A racing cycle with a boiler for a tank and a piston that hammers under the seat. The tail hides a thruster that the yard riders swear is not allowed.',
   health: 30, collision: {width: .9, height: 1.2}, yaw: .9,
   kart: {kind: 'bike', seat: [0, .25, .25], nitro: [2.5, 0]}
  })
  // The heart turns the bike on the ground and the lean bone tips it about its own length.
  bone('heart', 0, 0, 0, null)
  bone('lean', 0, 0, 0)
  bone('body', 0, 6, 0, 'lean')
  box('iron', 0, 7.5, -.5, 4, 4, 9)
  box('iron', 0, 7.5, 1.5, 6, 6, 5)
  box('copper', 0, 4, 1.5, 3, 2, 4)
  box('red', 0, 12, -3, 6, 5, 9)
  box('stripes', 0, 14.8, -3, 4, 1, 7)
  box('slate', 0, 12.5, 4.5, 5, 2, 6)
  box('red', 0, 14, 11.5, 6, 3, 8)
  box('guard', 0, 15.7, 11, 4, 1, 5)
  for (const s of sides) box('copper', s * 3.5, 6, 7.5, 1, 1, 9)
  for (const s of sides) box('steel', s * 3, 9.5, 9, 1, 6, 1)
  for (const s of sides) for (let i = 0; i < 3; i++) {
   bone('smoke_' + side(s) + '_' + i, s * 3.5, 6, 12, 'lean')
   box('smoke', s * 3.5, 6, 12, 2, 2, 2)
  }
  booster(bone, box, {y: 14, z: 12, small: true, canister: [1.5, 14, 11.5, 1, 2, 4]})
  bone('hatch', 0, 15.5, 15, 'body')
  box('plate', 0, 16, 13.5, 3, 1, 3)

  bone('fork', 0, 14, -9, 'lean')
  box('lamp', 0, 15.5, -12.5, 5, 5, 2)
  box('red', 0, 15.5, -10.5, 7, 6, 2)
  box('steel', 0, 18.5, -9, 12, 1, 1)
  for (const s of sides) {
   box('slate', s * 6.5, 18.5, -9, 2, 1, 1)
   box('steel', s * 3, 9, -11, 1, 9, 1)
  }
  bone('wheel_front', 0, 6, -12, 'fork')
  tire(box, 0, 6, -12, 3, 12, 1, 3)
  bone('wheel_rear', 0, 6, 11, 'lean')
  tire(box, 0, 6, 11, 3, 12, 1, 3)
  driftKit(bone, box, 0, 6, 11, 'lean')
 }
}
