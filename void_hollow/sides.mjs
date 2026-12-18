// Bedrock 1.26.71.1 does not draw bones whose names contain a hyphen.
export const side=s=>s<0?'right':'left'
// Positive X and Z angles in an animation file turn against the axes of the geometry file.
export const radians=rotation=>rotation.map((v,i)=>v*(i===1?1:-1)*Math.PI/180)
export const sign=name=>({right:-1,left:1})[name]??Number(name)
