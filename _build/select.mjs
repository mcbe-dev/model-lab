// Renderers retain their original command-line behavior outside the pipeline.
const plan=process.env.MODEL_RENDER?JSON.parse(process.env.MODEL_RENDER):null
export function wanted(key,id=plan?.solo){
 if(!plan)return true
 if(key==='scene')return plan.scene
 if(key.endsWith('.gif')){
  const file=key.split('/').at(-1)
  id=file.split('-')[0]
  key=file.slice(id.length+1,-4)
 }
 const keys=plan.products[id]
 return !!keys&&(key==='*'||keys.includes('*')||keys.includes(key))
}
