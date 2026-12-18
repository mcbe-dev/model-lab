import assert from 'node:assert/strict'
import {hiddenFaces} from './faces.mjs'
import {changes} from './plan.mjs'
import {envelope} from './bounds.mjs'
const state={base:'a',clips:{idle:'a',walk:'a'},outputs:{'p-hit.gif':'ok'},prefix:'p-'}
const update=patch=>changes(state,{...state,...patch},'brinebound')
assert.deepEqual(update({}),[])
assert.deepEqual(update({base:'b'}),['*'])
assert.deepEqual(update({clips:{idle:'a',walk:'b'}}),['walk','all'])
assert.deepEqual(update({outputs:{'p-hit.gif':null}}),['hit'])
assert.deepEqual(update({clips:{idle:'c',walk:'a'}}),['idle','stills','all'])
assert.deepEqual(update({clips:{idle:'c'}}),['*'])
const bones=[{name:'root',pivot:[0,0,0],cubes:[]},{name:'body',parent:'root',pivot:[0,16,0],cubes:[{origin:[-1,15,-1],size:[2,2,2]}]}]
assert.deepEqual(envelope(bones,{}),{diameter:2,center:1})
assert.throws(()=>envelope(bones,{test:{bones:{body:{scale:[2,2,2]}}}}))
console.log('PASS render selection and rigid bounds')

const shell={origin:[0,0,0],size:[6,6,6],uv:[0,0]}
const small={origin:[1,1,-1],size:[2,2,2],uv:[0,0]}
const tex={width:24,height:12,data:Buffer.alloc(24*12*4,255)}
const group=[{cubes:[shell,small]}]
assert.deepEqual([...hiddenFaces(group,tex).get(small)],[8])
assert.equal(hiddenFaces([{cubes:[shell]},{cubes:[small]}],tex).size,0)
assert.equal(hiddenFaces(group,{...tex,data:Buffer.alloc(tex.data.length)}).size,0)
assert.deepEqual(changes({...state,frame:'x'},{...state,frame:'y',clips:{idle:'a',walk:'c'}},'aurora_caravan'),['*'])
console.log('PASS occlusion, transparency and shared cameras')
