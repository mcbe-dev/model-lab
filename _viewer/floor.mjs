import * as T from 'three'

const block=16

export function createFloor(){
 const dark=[40,55,63,255],light=[56,74,81,255]
 const checks=new T.DataTexture(new Uint8Array([...dark,...light,...light,...dark]),2,2)
 checks.colorSpace=T.SRGBColorSpace
 checks.wrapS=checks.wrapT=T.RepeatWrapping
 checks.needsUpdate=true
 // Draw behind the rig so parts crossing ground level stay visible.
 const board=new T.Mesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:checks,depthWrite:false}))
 board.rotation.x=-Math.PI/2
 board.renderOrder=-1
 return board
}

export function fitFloor(board,span){
 // The central Bedrock block spans -8 to +8 on X and Z. Add two
 // squares on each side at a time so its color stays fixed as well.
 const tiles=1+4*Math.max(1,Math.ceil((span*1.2/block-1)/4))
 board.scale.setScalar(tiles*block)
 board.material.map.repeat.setScalar(tiles/2)
}
