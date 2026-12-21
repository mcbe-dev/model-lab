import base64,json,uuid
from pathlib import Path
from PIL import Image
import numpy as np
def uid(s): return str(uuid.uuid5(uuid.NAMESPACE_DNS,'skygear.research.'+s))
def source(kind,bones,paths,stem,resolution=16):
    names=list(paths)
    def asset(n):return paths[n]
    textures=[dict(id=str(i),uuid=uid(n),name=n+'.png',mode='bitmap',source='data:image/png;base64,'+base64.b64encode(asset(n).read_bytes()).decode()) for i,n in enumerate(names)]
    elements,groups=[],[]
    for bone in bones:
        n=bone['name']
        children=[]
        for j,c in enumerate(bone['cubes']):
            x,y,z=c['origin']
            w,h,d=c['size']
            faces={}
            for f,a in c['uv'].items():
                u,v=a['uv']
                W,H=a['uv_size']
                assert min(u,v,u+W,v+H)>=0 and max(u,v,u+W,v+H)<=resolution+.001
                mat=a.get('material_instance','*')
                faces[f]=dict(uv=[u,v,u+W,v+H],texture=names.index(mat),material_name=mat)
            for f in set(['north','south','east','west','up','down'])-faces.keys():
                faces[f]=dict(texture=None,uv=[0,0,0,0])
            key=n+'_'+str(j)
            children.append(uid(key))
            elements.append({'type':'cube','name':key,'uuid':uid(key),'from':[-x-w,y,z],'to':[-x,y+h,z+d],'origin':[0,0,0],'box_uv':False,'faces':faces,'visibility':True})
        groups.append(dict(name=n,uuid=uid(n),origin=[0,0,0],children=children,visibility=True))
    f=Path(stem+'.bbmodel')
    f.write_text(json.dumps(dict(meta=dict(format_version='4.10',model_format='bedrock_block',box_uv=False),name=kind,model_identifier='skygear_'+kind,resolution=dict(width=resolution,height=resolution),elements=elements,outliner=groups,textures=textures)))
    for n,t in zip(names,json.loads(f.read_bytes())['textures']):
        assert base64.b64decode(t['source'].split(',')[1])==asset(n).read_bytes()
def draw(bones,maps,yaw=212,pitch=26,size=480,*,center=(0,8,0),span=27,transparent=False,uv_scale=16):
    a,t=np.radians([yaw,pitch])
    s,c=np.sin(a),np.cos(a)
    S,C=np.sin(t),np.cos(t)
    R=np.array([[c,0,s],[s*S,-C,-c*S],[s*C,S,-c*C]])
    yy,xx=np.ogrid[-.5:.5:size*1j,-.5:.5:size*1j]
    l=56-36*np.hypot(xx,yy)
    if 0<pitch<60:l-=24*np.exp(-xx**2/.068-(yy-.23)**2/.01)
    im=np.clip(l[:,:,None]+[0,4,8],0,255).astype(np.uint8)
    depth=np.full((size,size),-np.inf)
    for bone in bones:
        for cube in bone['cubes']:
            corners=np.array([[i&1,i>>1&1,i>>2&1] for i in range(8)])
            q=(corners*cube['size']+cube['origin']-center)@R.T
            q[:,:2]=size/2+q[:,:2]*size/span
            for f,A,B,D,light,normal in [('north',2,3,0,1,[0,0,-1]),('south',7,6,5,.91,[0,0,1]),('west',6,2,4,.9,[-1,0,0]),('east',3,7,1,.78,[1,0,0]),('up',6,7,2,1.15,[0,1,0]),('down',0,1,4,.67,[0,-1,0])]:
                if f not in cube['uv'] or R[2]@normal<1e-6:continue
                x,y,z=q[A]
                a,b,e=q[B]-q[A]
                h,j,k=q[D]-q[A]
                det=a*j-b*h
                x1=max(0,int(x+min(a,0)+min(h,0)))
                x2=min(size,int(x+max(a,0)+max(h,0))+1)
                y1=max(0,int(y+min(b,0)+min(j,0)))
                y2=min(size,int(y+max(b,0)+max(j,0))+1)
                Y,X=np.ogrid[y1:y2,x1:x2]
                r=((X-x)*j-(Y-y)*h)/det
                t=((Y-y)*a-(X-x)*b)/det
                Z=z+e*r+k*t
                patch=np.s_[y1:y2,x1:x2]
                face=cube['uv'][f]
                tile=maps[face.get('material_instance','*')]
                u,v=face['uv']
                w,d=face['uv_size']
                rgba=tile[((v+d*t)*len(tile)/uv_scale).astype(int).clip(0,len(tile)-1),((u+w*r)*len(tile)/uv_scale).astype(int).clip(0,len(tile)-1)]
                mask=(r>=0)&(t>=0)&(r<=1)&(t<=1)&(Z>depth[patch])&(rgba[:,:,3]>0)
                depth[patch][mask]=Z[mask]
                im[patch][mask]=np.minimum(255,light*rgba[:,:,:3][mask])
    result=Image.fromarray(im)
    if transparent:result.putalpha(Image.fromarray(np.where(np.isfinite(depth),255,0).astype(np.uint8)))
    return result
def gif(out,stem,frames,duration):
    file=out/(stem+'.gif')
    frames[0].save(file,save_all=True,append_images=frames[1:],loop=0,duration=duration,disposal=2)
    with Image.open(file) as im:
        assert im.n_frames==len(frames)
        for i in range(len(frames)):
            im.seek(i)
            assert im.info['duration']==duration[i]
