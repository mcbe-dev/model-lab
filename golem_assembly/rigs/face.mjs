// Describes one texel of a box in the box's own directions, so a pattern can run on around the corners.
export const faces=['right','front','left','back','top','bottom']
const floor=Math.floor
// Small repeatable patches of about two texels, offset like bricks. The value runs from 0 to 1.
export function patch(a,b,seed=0,size=2){
 const y=floor(b/size),x=floor((a+(y&1)*(size>>1))/size)
 let h=Math.imul(x*374761393+y*668265263+seed*1442695041|0,1274126177)
 h=Math.imul(h^h>>>13,1103515245)
 return ((h^h>>>16)>>>0)/4294967296
}
// side runs right, front, left, back, top, bottom. x and y count from the upper left texel of the face.
export function describe(side,x,y,w,h,{size:[W,H,D],origin:[a,b,c]}){
 const f={face:faces[side],side,x,y,w,h,W,H,D,wall:side<4,
  edge:Math.min(x,y,w-1-x,h-1-y),X:Math.abs(x+.5-w/2),Y:Math.abs(y+.5-h/2),
  // i runs from the creature's right to its left, j down from the top, k back from the front.
  i:side===0?0:side===2?W-1:side===3?W-1-x:x,
  j:side===4?0:side===5?H-1:y,
  k:side===0?D-1-x:side===2?x:side===1?0:side===3?D-1:side===4?D-1-y:y}
 // Texels that run on around the four walls, starting at the front.
 f.around=side===1?x:side===2?W+x:side===3?W+D+x:side===0?2*W+D+x:x
 // Place in the standing model. Boxes with their own turn keep their unturned grid.
 f.wx=Math.round(a+f.i);f.wy=Math.round(b+H-1-f.j);f.wz=Math.round(c+f.k)
 f.noise=(seed=0,size=2)=>f.wall?patch(f.around+W*7,y+H*3,seed,size):patch(x+W*5,y+D*3,seed+7,size)
 return f
}
