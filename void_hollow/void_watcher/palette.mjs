export const ivory='543950 815975 a87a92 cfa49f e9cbbb fff1cf'.split(' ')
export const rock=['090810','100d19','181421','201a2b','272136','342a46','463655']
export const membrane=['34163f','501f61','69277e']
export const gem=['401352','662078','872798','a633bd','ca39ec','ec55ff','fc97ff','ffdcff']
export const eye=[
'112233332211','134444444431','246654444432','246522222432',
'2352....2243','2342....2243','2342....2243','2342....2243',
'234222222443','234444444432','123344443321','111222222111']

// A recessed lozenge surrounded by a stepped bevel, centered on each plate.
export function shell(x,y,w,h,side,basalt=false){
 const X=Math.min(x,w-1-x),Y=Math.min(y,h-1-y)
 const edge=Math.min(X,Y),top=side===4
 const lit=x+y<(w+h)/2
 if(h===1)return rock[X===0?2:lit?5:4]
 if(w===1)return rock[y===0?5:y===h-1?1:3]
 if(edge===0){
  if(y===0)return rock[X===0?3:5]
  if(y===h-1)return rock[1]
  return rock[x===0?4:2]
 }
 const base=basalt||side===5?2:top?4:3
 const n=Math.min(w,h)
 if(n<8)return rock[lit?base+1:base]
 const r=Math.abs(x+.5-w/2)+Math.abs(y+.5-h/2)
 const radius=Math.floor(n/2)-1
 if(r<=radius-2)return rock[base-1]
 if(r<=radius)return rock[lit?4:1]
 if(n>=10&&edge===1)return rock[2]
 return rock[base]
}
