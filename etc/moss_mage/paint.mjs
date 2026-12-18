// Each row is a hand-painted run of texels. The digits index a material ramp.
export const ramps={
 p:'140e21 241633 35204a 462761 553175 704694 9364ae',
 m:'10251e 204529 327335 4c983e 74bc54 9bdc76 c6f2a8',
 g:'422126 763521 ad571f dc8825 f4b930 ffd967 fff2ae',
 t:'101e28 153334 1a514a 277265 38967e 69cca0 c0ffca',
 r:'6a1528 b42b19 e85615 ff9224 ffd34e fff793 fffedf',
 b:'14234e 193974 265b9c 348ac3 55c6e5 92eeff e7ffff',
 h:'145346 16834c 30b963 61db69 9afb80 cdff9a f6ffcc'
}
export const ink=(c,i)=>ramps[c].split(' ')[i]
const row=(rows,x,y)=>rows[y%rows.length][x%rows[y%rows.length].length]
// Overlapping leaf fans and broad woven folds keep the small faces readable.
const moss=[
 '333222333222','344323344323','455434455434','344333344333',
 '222333222333','323344323344','434455434455','333344333344']
const felt=['333444433322','334444333222','344443332223','444433322233','444333222334','443332223344']
const cloak=['1111111111','1222222221','2333223332','3443223443','3443223443']
const metal=['344555544333','233444433222','122333322111']
const scarf=['334455443322','223344332211']
const mask=['000000000000','000111110000','001211112100','012222222210','011122221110','001111111100','000211112000']
const stamp=['111010010111','010011010010','010010110010','010010010010']
const shield=['4556654','5233325','5315135','6346436','5214125','4123214','3411134']
export function paint(part,x,y,f,w,h,uv){
 const side=f<4,e=Math.min(x,w-1-x),a=Math.abs(x-(w-1)/2)
 const u=x+f*3
 const gold=i=>ink('g',i),jade=i=>ink('t',i)
 const cloth=+row(felt,u,y+f)
 const green=+row(moss,u+(part==='boot'?Math.floor(uv/8):0),y+(part==='boot'?Math.floor(uv/16):0))
 switch(part){
 case 'brim':{
  if(side)return +row(['233444333222333442'],u,0)
  const d=Math.min(e,y,15-y)
  if(f===5)return d===0?2:Math.max(1,cloth-2)
  if(d===0)return cloth+1
  if(d>=2)return Math.max(1,cloth-2)
  return cloth
 }
 case 'crown':
  if(!side)return f===4?cloth:Math.max(1,cloth-2)
  if(y===0)return Math.max(1,cloth-1)
  if(e===0)return gold(y===1?3:1)
  return gold(+row(metal,u,y-1))
 case 'fold':case 'bend':case 'tip':case 'hook':
  if(!side)return f===4?cloth+1:Math.max(1,cloth-2)
  if(part==='fold'&&f===1&&x===2&&y===1)return gold(4)
  return Math.min(5,Math.max(1,cloth+(y===h-1?-1:0)+(e===0?-1:0)+(x===w-2&&y===0?1:0)))
 case 'bell':return y?x?1:3:x?4:6
 case 'setting':return +row(['5654','4223','3212','2321'],x,y)
 case 'crystal':return +row(['64','32'],x,y)
 case 'neck':return green-2
 case 'moss':
  if(f===1&&a<5&&y>=1&&y<=6&&!(a>3&&[1,6].includes(y))){
   if(y===4&&a===.5)return ink('p',3)
   if(a===2.5&&y>=2&&y<=4||y===3&&a>=1.5&&a<=3.5)return gold(y===3&&a===2.5?6:y===4?3:4)
   return ink('p',+row(mask,x,y))
  }
  if(!side)return f===5?Math.max(1,green-3):green
  return Math.max(1,green-(y===0?2:y===1||y===7?1:0))
 case 'cloak':
  if(!side)return Math.max(1,cloth-2)
  if(f===1&&a<1.5+(y>5?1:0))return ink('m',Math.max(1,green-(y<3?2:0)))
  if(f===1&&a===(y>5?2.5:1.5))return jade(y<2?2:4)
  if(y===8)return e===0?1:2
  if(y===7)return gold(+row(['2334433222'],u,0))
  if(f===3&&(a===.5&&[1,5].includes(y)||a===1.5&&[2,4].includes(y)||a===2.5&&y===3))return gold(y===2?5:3)
  if(f===3&&a===.5&&y===3)return jade(5)
  if(e===1&&y===6)return gold(3)
  return +row(cloak,x,Math.min(y,4))-(y===6?1:0)
 case 'scarf':return side?+row(scarf,u,y):Math.max(1,+row(scarf,u,y)-(f===4?0:2))
 case 'clasp':return x===1&&y===1?jade(5):gold(+row(['564','423','231'],x,y))
 case 'boot':
  if(!side)return f===5?+row(['1111','1221','1121','0110'],x,y):Math.max(1,green-2)
  if(y===0)return Math.max(1,green-2)
  if(y===5)return e===0?0:1
  if(y===4)return f===1?+row(['1331'],x,0):green-2
  return green
 case 'charge':{
  if(!side){
   const r=Math.max(a,Math.abs(y-5.5))
   if(f===4&&r<2)return r<1?'201a27':'5f4134'
   if(x%4===0||y%4===0)return 2
   return x%4===1||y%4===1?5:4
  }
  if(y>=3&&y<=8){
   if(y>=4&&y<=7&&stamp[y-4][x]==='1')return y===7?'37293c':'221d30'
   return ['baab95','dfd5bf','fbf0d6','eee6d5'][y===8?0:y===3?1:(x+2*y)%7<3?2:3]
  }
  return +row(['355435543554','244324432443','233323332333','244324432443','244324432443','122212221222'],x,y<3?y:y-6)
 }
 case 'fuse':return '47312e'
 case 'spark':return f===4?6:f%2?5:3
 case 'flare':return +row(['2342','3563','2654','1232'],x,y)
 case 'shield':return side&&w===7?+row(shield,x,y):3
 case 'point':return e===0?4:2
 case 'end':return e===0?3:5
 case 'bar':return x===1?6:4
 default:
  if(part.startsWith('stem'))return part.endsWith('-1')?2:4
  if(part.startsWith('leaf'))return +row(['444','453','342','221'],x,y)
  if(part.startsWith('bud'))return y===0?6:4
  throw Error(part)
 }
}
export const sprite=[
 '....00000.......',
 '...0655430......',
 '...0g033430.....',
 '.....0423320....',
 '....0GGtggg0....',
 '.0004432333200..',
 '054433322233320.',
 '.0mmMMMMmmM0..g.',
 '.0M1G1111G10.ggG',
 '.0mGYG11GYG0.WkW',
 '.0M1g1111g10.ggg',
 '.0ttTtGGttT0....',
 '..0323gT3320....',
 '..0gGGggGgg0....',
 '..0Mm0000mM0....',
 '..000....000....'
]
export function spriteColor(s){
 if(/[0-6]/.test(s))return ink('p',+s)
 return ({m:ink('m',5),M:ink('m',3),G:ink('g',5),g:ink('g',3),Y:ink('g',6),t:ink('t',4),T:ink('t',2),W:'fff2df',k:'302432'})[s]
}
