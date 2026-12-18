// The pivot sits halfway between the shield rim and the tip.
export const wardPivotY=10.5
export function animateWard(put,bone,index,mode){
 const angle=[0,120,-120][index]
 const keys=[]
 function pose(time,scale,turn=0,radius=13,height=10){
  const yaw=angle+turn,a=yaw*Math.PI/180
  keys.push([time,[Math.sin(a)*radius,height-wardPivotY,-Math.cos(a)*radius],[0,-yaw,0],[scale,scale,scale]])
 }
 if(mode==='defense'){
  pose(0,0)
  pose(.4,0)
  pose(1,1)
  pose(2,1)
 }else if(mode==='defense_end'){
  pose(0,1)
  pose(.8,0)
 }else if(mode==='defense_idle'){
  // Keep yaw unwrapped so the last segment continues the same turn.
  for(let frame=0;frame<=40;frame++)pose(frame/20,1,frame*9)
 }else{
  for(let n=0;n<=16;n++){
   const t=n/8,wave=Math.sin(t*Math.PI)
   const pulse=Math.max(0,1-Math.abs(t-.75)*3)
   pose(t,1+.1*pulse,6*wave,13+pulse*1.5,10+.65*wave)
  }
 }
 for(const [j,c] of ['position','rotation','scale'].entries())put(bone,c,keys.map(k=>[k[0],k[j+1]]))
}
