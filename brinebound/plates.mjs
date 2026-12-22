// Structured surfaces for the machines and karts. Creatures use the wave painter in paint.mjs. Built things
// need edges, seams, bolts and lenses that sit where a shipwright would put them, so each style here answers
// one texel from its place on the face. Two equal boxes in one style always look alike, which keeps mirrored
// parts symmetric and lets the atlas share their islands.
//
// A style gets the texel x, y, the face size W, H, its side (top, bottom, front, back, x-, x+) and the base tone
// for that side. It returns a color ramp and a tone from 0 (darkest) to 5 (lightest).
const {abs,floor,hypot,max,min,round,sin}=Math
const hash=(...v)=>{const n=sin(v.reduce((s,a,i)=>s+a*[127.1,311.7,74.7,191.9][i%4],17.3))*43758.5453;return n-floor(n)}
// A few irregular two to four texel clusters per face. They read as wear, not as noise.
const memo=new Map()
function clusters(W,H,seed,area=24){
 const key=[W,H,seed,area].join()
 if(memo.has(key))return memo.get(key)
 const map=new Int8Array(W*H),n=round((W-2)*(H-2)/area)
 for(let i=0;i<n;i++){
  const w=min(W-2,2+floor(hash(i,seed,1)*3)),h=min(H-2,1+floor(hash(i,seed,2)*2.4)),tone=i%2?-1:1
  const X=1+floor(hash(i,seed,3)*(W-1-w)),Y=1+floor(hash(i,seed,4)*(H-1-h)),cut=floor(hash(i,seed,5)*4)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   if(w>2&&h>1&&x===(cut%2?w-1:0)&&y===(cut>1?h-1:0))continue
   map[(Y+y)*W+X+x]=tone
  }
 }
 memo.set(key,map)
 return map
}
const sides={top:1,bottom:2,front:3,back:4,'x-':5,'x+':5}
const wear=(f,area)=>clusters(f.W,f.H,sides[f.side],area)[f.y*f.W+f.x]
// Bevel: the upper and left edges catch light, the lower and right edges fall away.
const bevel=({x,y,W,H})=>y===0&&H>1?1.5:x===0&&W>1?1:y===H-1&&H>2?-1:x===W-1&&W>2?-1:0
// Bolt heads sit in the corners, one texel in from the frame on wide panels.
function bolt({x,y,W,H}){
 if(W<5||H<5)return 0
 const i=W>=9&&H>=9?2:1,cx=x===i||x===W-1-i
 return cx&&(y===i||y===H-1-i)?1:cx&&(y===i+1||y===H-i)?-1:0
}
const ring=({x,y,W,H})=>hypot(x-(W-1)/2,y-(H-1)/2)/(max(W,H)/2)
// Long parts carry their pattern along the long side.
const along=({x,y,W,H})=>W>=H?[x,W,y,H]:[y,H,x,W]
const flat=f=>min(f.W,f.H)<3

// Riveted plate: a lit frame, a shadow line inside it, bolts and a few rust runs under the bolts.
const plate=(mat,rivet='bronze',stain='bronze')=>f=>{
 const {x,y,W,H,tone}=f
 if(flat(f)){const [a,n]=along(f);return [mat,tone+(a===0?1:a===n-1?-1:0)+(n>=7&&a%4===2?1:0)]}
 const b=bolt(f)
 if(b>0)return [rivet,min(5,tone+2)]
 const edge=x===0||y===0||x===W-1||y===H-1
 if(edge)return [mat,tone+bevel(f)]
 if(b<0)return [mat,tone-2]
 const i=W>=9&&H>=9?2:1
 if(stain&&f.side!=='top'&&f.side!=='bottom'&&(x===i||x===W-1-i)&&y>i+1&&y<=i+1+floor(1+3*hash(x,W,H))&&H>6)return [stain,1]
 // Tall and wide panels get one welded seam.
 const seam=W>12&&x===floor(W/2)||H>12&&y===floor(H/2)
 if(seam)return [mat,tone-2]
 if(W>=5&&H>=5&&(y===1||x===1))return [mat,tone-1]
 return [mat,tone+wear(f)]
}
// Enamel: a bright upper lip, a slanted glint and a chipped corner that shows the metal below.
const enamel=(mat,chip='dark')=>f=>{
 const {x,y,W,H,tone,side}=f
 if(flat(f)){const [a,n]=along(f);return [mat,tone+(a===0?2:a===1?1:a===n-1?-1:0)+(n>=8&&(a===floor(n*.6)||a===floor(n*.6)+1)?1:0)]}
 if(side==='top'&&bolt(f)>0)return ['foam',4]
 if(side==='top'&&bolt(f)<0)return ['dark',2]
 const corner=(x===W-1&&y===H-1)||(x===W-2&&y===H-1&&W>6)||(x===0&&y===H-1&&W>9)
 if(chip&&corner&&W*H>=20)return [chip,2]
 const slant=x+y,g=floor(W*.3)+1
 const glint=W>=5&&H>=4&&y>0&&y<H-1&&(slant===g+1||slant===g+2)?1:0
 return [mat,tone+bevel(f)+(glint||wear(f,34))]
}
// Brass trim: rivet heads along strips, a bevel and brushed lines on plates.
const brass=(mat='bronze')=>f=>{
 const {y,W,H,tone}=f,[a,n,b,m]=along(f)
 if(m<3){
  const head=n>=6&&a%4===(n%4===3?1:2)
  return [mat,head&&b===0?5:head?tone:tone+(a===0||b===0&&m===2?1:0)-(a===n-1?1:0)-(n>=6&&a%4===(n%4===3?2:3)?1:0)]
 }
 const v=bevel(f)
 if(v)return [mat,tone+v*1.4]
 return [mat,tone+(y%4===2&&hash(floor(f.x/3),y,W)>.4?-1:0)+wear(f,30)]
}
// Ring segments around a porthole: a lit outer lip, a shaded inner lip and one bolt head each.
const collar=f=>{
 const [a,n,b,m]=along(f)
 if(n<2||m!==2)return ['bronze',f.tone]
 return b===1&&a===floor((n-1)/2)?['gold',4]:['bronze',(b===0?4:2)-(a===n-1?1:0)]
}
// Screw blade: cast bronze with a bright leading edge and a dark root by the hub.
const screw=f=>{
 const {x,y,W,H}=f
 return ['bronze',y===H-1?1:x===0?5:x===W-1?2:(x+y)%3===0?3:4]
}
// Cast iron: quiet, dark, with a worn bright edge.
const iron=f=>flat(f)?['dark',f.tone+(along(f)[0]===0?1:0)]:['dark',f.tone+bevel(f)+wear(f,26)]
// Slatted grille inside a frame.
const grille=f=>{
 const {x,y,W,H,side}=f
 if(side==='top'||side==='bottom')return iron(f)
 if(W>=5&&(x===0||x===W-1))return ['bronze',x?1:3]
 return y%2?['dark',0]:['foam',y===0?3:2]
}
// Tire rubber turns with the wheel, so its shading is symmetric: worn lugs on the rim, a groove, a sidewall.
const rubber=f=>{
 const {x,y,W,H}=f
 if(f.side==='x-'||f.side==='x+'){
  const r=max(abs(x-(W-1)/2)*(W>=H?1:0),abs(y-(H-1)/2)*(H>=W?1:0)),R=(max(W,H)-1)/2
  const across=W>=H?abs(y-(H-1)/2):abs(x-(W-1)/2)
  return ['dark',r>R-.6?(across<.6?2:3):r>R-1.6?0:2]
 }
 // Rolling face: two lug rows beside a center groove, broken every other row.
 const [a,n,b]=W<=H?[x,W,y]:[y,H,x],mid=abs(a-(n-1)/2)
 return ['dark',mid<.6&&n>2?0:b%2?1:mid>(n-1)/2-.6?4:3]
}
// Wheel face: dark corners make the square plate read round, then a rim, spokes over dark gaps and a hub.
const hub=(rim='bronze',spoke='pearl')=>f=>{
 const {x,y,W,H,side}=f
 if(side!=='x-'&&side!=='x+')return [rim,1]
 const r=ring(f),a=abs(x-(W-1)/2),b=abs(y-(H-1)/2)
 if(r>1.02)return ['dark',2]
 if(r>.72)return [rim,a<.6||b<.6?5:3]
 if(max(a,b)<(W%2?.6:1.1)&&W>3)return ['gold',W%2?4:3+(x+y)%2]
 return a<.6||b<.6?[spoke,3]:['dark',0]
}
// Porthole lens: lemon glass with a hot middle, a reflection and dark glazing bars.
const lens=(bars=true)=>f=>{
 const {x,y,W,H,side}=f
 if(side!=='front'&&side!=='back'||W<3)return side==='front'||side==='back'?['light',4]:['dark',1]
 const r=ring(f),a=x-(W-1)/2,b=y-(H-1)/2
 if(r>1.06)return ['dark',0]
 if(bars&&W>=5&&W%2&&(a===0||b===0)&&r>.2)return ['dark',r>.8?1:2]
 if(a<0&&b<0&&r>.42&&r<.78)return ['light',5]
 return ['light',r>.84?1:r>.6?2:3+(r<.4?1:0)]
}
// Lamp glass on every side, brightest in the middle.
const lamp=f=>{
 const {x,y,W,H}=f,edge=min(x,W-1-x,y,H-1-y),[a,n]=along(f)
 return ['light',flat(f)?2+min(2,min(a,n-1-a)):min(5,2+edge*2-(y===H-1?1:0))]
}
// Warning stripes in ivory and near-black. Both flanks lean toward the front.
const hazard=f=>{
 const {y,W,H,side,tone}=f,x=side==='x-'?W-1-f.x:f.x,band=floor((x+y)/2)%2
 return [band?'dark':'pearl',(band?2:3)+(y===0&&H>1?1:0)-(y===H-1&&H>2?1:0)+(tone>2?0:tone-2)]
}
// Overlapping boat planks: a lit upper edge, a dark lap line, nails beside each butt joint.
const strake=(mat,lap=2,step=3)=>f=>{
 const {x,y,W,H,tone,side}=f
 if(H<3||side==='top'||side==='bottom')return [mat,tone+(x===0?1:0)-(x===W-1?1:0)-(W>6&&(y+1)%step===0&&H>3?1:0)]
 const row=floor(y/step),k=y%step,joint=(row*5+3)%8
 if(k===step-1)return [mat,tone-lap]
 if(W>7&&x%8===joint)return [mat,tone-1]
 if(W>7&&k===1&&x%8===(joint+1)%8)return ['bronze',2]
 return [mat,tone+(k===0?2:1)-(x===W-1?1:0)+min(0,wear(f,30))]
}
// Rope: turns wound side by side around the long axis, two texels and a groove to a turn.
const rope=f=>{
 const {x,y,W,H,tone,side}=f,[a,,b]=W>=H?[x,W,y]:[y,H,x],k=a%3
 return ['pearl',k===2?0:max(1,tone+(k===0?1:0)-((b+floor(a/3))%3===0?1:0)-(side==='top'?1:0))]
}
// A single hanging line: strands wind down it, two texels to a turn.
const line=f=>['pearl',max(0,f.tone+([0,1,-1,-2][(f.y+f.x*2)%4])-(f.side==='x-'?1:0))]
// Pressure gauge: ivory dial, dark ticks, a rose needle.
const gauge=f=>{
 const {x,y,W,H,side}=f
 if(side!=='front'&&side!=='back'&&side!=='top')return ['bronze',2]
 const r=ring(f),a=x-(W-1)/2,b=y-(H-1)/2
 if(r>.78)return ['bronze',b<0?5:3]
 if(abs(a)<.6&&abs(b)<.6)return ['dark',1]
 return a>0&&b<0&&abs(a+b)<.6?['rose',3]:['pearl',b<0?5:4]
}
// Buttoned upholstery with a piped edge.
const quilt=(mat)=>f=>{
 const {x,y,W,H,tone}=f
 if(flat(f))return [mat,tone+(along(f)[0]===0?1:0)]
 if(x===0||y===0||x===W-1||y===H-1)return [mat,tone+(y===0||x===0?2:0)]
 const X=(x-1)%3,Y=(y-1)%3
 if(X===1&&Y===1)return [mat,tone-2]
 return [mat,tone+(X===0&&Y===0?1:X===2&&Y===2?-1:0)]
}
// Turned timber: grain along the length and pale worn ends, as on helm spokes and handles.
const timber=f=>{
 const [a,n,b]=along(f)
 return ['oak',n>=4&&(a===0||a===n-1)?5:min(4,f.tone+1+(b%2?-1:0)+((a+b*3)%5===2?-1:0))]
}
// Spring steel: bright crest, dark underside, on every coil.
const coil=f=>{
 const {x,y,H,tone}=f
 return ['foam',max(0,min(5,tone+(y===0?1:y===H-1&&H>1?-1:0)+((x+y)%4===0?1:(x+y)%4===2?-1:0)))]
}
// Deck planks three texels wide, with dark caulked seams and staggered butt joints.
const deck=f=>{
 const {W,H,side,tone}=f,[a,n,b,m]=along(f)
 if(side!=='top'||m<4)return ['oak',tone+(a===0?1:a===n-1?-1:0)]
 const row=floor(b/3),k=b%3
 if(k===2&&b<m-1)return ['oak',1]
 if((a+row*4)%9===5)return ['oak',2]
 return ['oak',3+(k===0?1:0)+(hash(row,floor((a+row*4+4)/9),W+H)>.6?1:0)]
}
// Clinker planking for a lifeboat: long boards with a lap line, a little grain and one butt joint with its nail
// every fifteen texels.
const clinker=mat=>({x,y,W,H,tone,side})=>{
 if(side==='top'||side==='bottom'||H<3)return [mat,tone+(x===0?1:0)-(x===W-1&&W>2?1:0)]
 const row=floor(y/3),k=y%3,joint=(row*7+4)%15
 if(k===2||W>9&&x%15===joint)return [mat,tone]
 if(W>9&&k===1&&x%15===joint+1)return ['bronze',3]
 return [mat,tone+(k===0?2:1)-(k===1&&hash(floor(x/4),row,W)>.7?1:0)]
}
// Paddle float: an ivory board with two bolts, worn dark along the edge that meets the ground.
const float=({x,y,W,H,side})=>{
 if(side==='top')return ['dark',3+(x%2)]
 if(side==='bottom')return ['pearl',1]
 if(H<2||W<2)return ['pearl',2]
 return y===0?['dark',W>2&&x%2===0?4:3]:y===1&&W>2&&x===floor((W-1)/2)?['bronze',2]:['pearl',y===H-1?2:x===0?5:4]
}
// Rubber hose: a lit crest and a dark groove, over and over along its length. The suction hose shows pale wire ribs.
const hose=f=>{const [a,n,b]=along(f);return ['dark',max(0,(n>2&&a%2?1:3)+(b===0?1:0)+(f.tone>2?1:f.tone<2?-1:0))]}
const ribbed=({x,y,W,side,tone})=>side==='top'||side==='bottom'?['dark',1]:y%2?['dark',1]:['foam',tone-1+(x===0?1:0)-(x===W-1?1:0)]
// Gauge dial without a needle, for a needle that is its own bone.
const dial=f=>{
 const {x,y,W,H,side}=f
 if(side!=='front'&&side!=='back')return ['bronze',f.tone+1]
 const r=ring(f),b=y-(H-1)/2,a=x-(W-1)/2
 if(r>.95)return ['bronze',b<0?4:2]
 return b>0&&abs(a)<1.1&&r<.75?['dark',2]:r>.6&&(a===0||b===0)?['dark',3]:['pearl',b<0?5:4]
}
const styles={
 plate:plate('reef'),steel:plate('foam','dark',null),copper:plate('bronze','gold',null),
 enamel:enamel('rose'),ivory:enamel('pearl','bronze'),verdigris:enamel('reef','bronze'),
 brass:brass(),collar,gilt:brass('gold'),iron,grille,rubber,hub:hub(),lens:lens(),lamp,spot:lens(false),
 hazard,screw,strake:strake('pearl',1),wale:strake('reef'),rope,line,gauge,quilt:quilt('rose'),leather:quilt('dark'),timber,coil,deck,clinker:clinker('pearl'),float,hose,ribbed,dial,
 // Many-sided drums repeat one facet all round, so their enamel leaves out the chipped corner.
 lacquer:enamel('rose',null),cream:enamel('pearl',null)
}
// paint.mjs calls a style as a finish that sets its texels exactly, without the wave shading.
export const plates=Object.fromEntries(Object.entries(styles).map(([name,style])=>[name,f=>{
 const [mat,tone]=style({...f,tone:2+(f.side==='top'?1:f.side==='bottom'?-1:0)})
 return [mat,round(tone),true]
}]))
