import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'

const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 const bundle=await build({bundle:true,write:false,stdin:{
  resolveDir:fileURLToPath(new URL('.',import.meta.url)),
  contents:`
   import * as T from 'three'
   import {createDepthMask,setPortalMask} from './occlusion.mjs'
   const renderer=new T.WebGLRenderer({stencil:true,antialias:true})
   renderer.setSize(64,64)
   const camera=new T.OrthographicCamera(-2,2,2,-2,.01,20)
   camera.position.set(0,-1,6)
   const scene=new T.Scene()
   const mask=createDepthMask()
   const actor=new T.Mesh(new T.BoxGeometry(1,2,.5),new T.MeshBasicMaterial({color:0x00ff00}))
   actor.position.y=-1
   const sprite=new T.Sprite(new T.SpriteMaterial({color:0xff0000,depthWrite:false}))
   sprite.position.set(0,-1,-2)
   scene.add(mask,actor,sprite)
   window.check=offscreen=>{
    const target=offscreen?new T.WebGLRenderTarget(64,64,{stencilBuffer:true,samples:4}):null
    const gl=renderer.getContext()
    function draw(clip,z,show){
     actor.position.z=z
     sprite.visible=show
     setPortalMask(mask,true,clip,2,2)
     renderer.setRenderTarget(target)
     renderer.render(scene,camera)
     const pixel=new Uint8Array(4)
     if(target)renderer.readRenderTargetPixels(target,32,32,1,1,pixel)
     else gl.readPixels(32,32,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
     return Array.from(pixel.slice(0,3))
    }
    return [draw('idle',0,true),draw('summon',0,false),draw('summon',0,true),draw('death',2,true),draw('idle',0,true)]
   }
  `
 }})
 await page.addScriptTag({content:bundle.outputFiles[0].text})
 for(const offscreen of [false,true]){
  const green=[0,255,0],red=[255,0,0],black=[0,0,0]
  assert.deepEqual(await page.evaluate(flag=>window.check(flag),offscreen),[green,black,red,green,green])
 }
 console.log('Depth mask, opaque actor and rear sprite passed on canvas and export target')
}finally{await browser.close()}
