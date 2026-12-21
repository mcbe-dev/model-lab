// Orthographic workshop set. All coordinates are in model texels.
const mod=(a,n)=>((a%n)+n)%n
function grain(x,y){
 const n=Math.sin(x*31.13+y*76.17)*43758.5
 return n-Math.floor(n)
}
function timber(x,y){
 const i=mod(x,16),j=mod(y,4),joint=mod(x+8*Math.floor(y/4),16)
 const l=joint===0?-22:j===0?-31:j===1?10:0
 const v=l+Math.floor(grain(Math.floor(x/3),y)*22)-10
 return [135+v,93+v*.85,51+v*.65]
}
function masonry(x,y){
 const j=mod(y,8),i=mod(x+8*Math.floor(y/8),16)
 const n=grain(Math.floor(x/2)+Math.floor(y/3),Math.floor(y/2))
 const v=(i===0||j===0)?-38:(i===1||j===7?15:0)+n*26-13
 return [116+v,113+v,105+v]
}
export function room(right,up,sy,cy,sp,cp){
 // Back wall at z=20. Invert the view basis for floor and wall.
 const front=(right*sy-20)/cy
 const h=16+(up+front*sp)/cp
 let rgb,k
 if(h<0){
  const f=(-16*cp-up)/sp
  const x=right*cy+f*sy,z=right*sy-f*cy
  const X=Math.floor(x),Z=Math.floor(z)
  rgb=Math.abs(x)<15?masonry(X,Z):timber(X,Z)
  k=.93-.4*Math.exp(-((x-3)**2/240+(z-2)**2/90))-.2*Math.exp(-((z-20)**2/20))
 }else{
  const x=(right-sy*20)/cy, X=Math.floor(x),Y=Math.floor(h),i=mod(X+24,48)
  const beam=i<6||Y<4||Y>=35&&Y<=39
  const window=i>=9&&i<39&&Y>=12&&Y<33
  if(beam)rgb=timber(Y,X)
  else if(window){
   const bar=mod(i-9,10)===0||mod(Y-12,10)===0||i===38
   const tree=Y<18+3*Math.sin(X*.8)+grain(X,0)*3
   rgb=bar?[76,54,35]:tree?[93,121,72]:[153+Y,185+Y,208+Y]
  }else if(Y===11&&i>7&&i<40) rgb=timber(X,Y)
  else rgb=masonry(X,Y)
  k=window?.94:.68
 }
 k*=1-.32*Math.min(1,(right/43)**2+(up/32)**2)
 return rgb.map(c=>Math.round(c*k))
}
