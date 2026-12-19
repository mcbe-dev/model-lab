// Fatal damage starts the scripted death instead of the vanilla flop, and a dying body ignores every later hit.
export const alive={test:'bool_property',domain:'modelling:dying',operator:'!=',value:true}
export function sensor(components){
 const own=components['minecraft:damage_sensor']?.triggers??[]
 components['minecraft:damage_sensor']={triggers:[
  {on_damage:{filters:{all_of:[{test:'has_damage',value:'fatal'},alive]},event:'modelling:death'},deals_damage:'no'},
  {on_damage:{filters:{test:'bool_property',domain:'modelling:dying',value:true}},deals_damage:'no'},
  ...[].concat(own)
 ]}
 return components
}
// Only a living creature can start an attack, a cast or its death.
export const living=events=>Object.fromEntries(Object.entries(events).map(([k,e])=>[k,k==='modelling:remove'||k==='modelling:reset'?e:{sequence:[{filters:alive,...e}]}]))
// Hovering bodies drop to the floor so the rift always opens on the ground.
export const grounded={'minecraft:physics':{has_gravity:true,has_collision:true}}
