"""Export SkyGear block study and sample actual bone visibility steps."""
import base64, json, os, shutil, uuid, sys
from pathlib import Path
from PIL import Image
import numpy as np
os.chdir(Path(__file__).parent)
src=Path(sys.argv[1] if len(sys.argv)>1 else '../../../SkyGear-upgrades').resolve()
rp=src/'assets/resourcepack/skygear'
out=Path('previews')
out.mkdir(exist_ok=True)
geo=Path('RP/models/blocks/sieve.geo.json')
geo.parent.mkdir(exist_ok=True,parents=True)
shutil.copyfile(rp/'models/blocks/sieve.geo.json',geo)
shutil.copyfile(src/'third_party/licenses/ExNihiloFabrico-MIT.txt','ExNihiloFabrico-MIT.txt')
g=json.loads(geo.read_bytes())['minecraft:geometry'][0]
bones=g['bones']
assert [b['name'] for b in bones]==['root']+['content_'+str(i) for i in range(1,9)]
assert all(abs(b['cubes'][0]['size'][1]-(1+i*5/7))<.001 for i,b in enumerate(bones[1:]))
kinds=['sieve','auto_sieve','magic_sieve']
tiers='string flint iron gold diamond netherite'.split()
labels=['Hand','Automatic','Magic']
custom='dust crushed_deepslate crushed_netherrack crushed_blackstone crushed_end_stone'.split()
vanilla={'gravel':'847e80','sand':'ddce98','dirt':'865b3e','red_sand':'bd672f','soul_sand':'594336'}
loads=['gravel','sand','dirt','dust','red_sand','soul_sand',*custom[1:]]
atlas=json.loads((rp/'textures/terrain_texture.json').read_bytes())['texture_data']
def asset(name):
    return rp/(atlas['skygear_'+name]['textures']+'.png')
def tex(name):
    if name not in vanilla:return np.array(Image.open(asset(name)).convert('RGBA'))
    # Gallery swatches only. The live block uses the player's terrain pack.
    rgb=np.array(list(bytes.fromhex(vanilla[name])))
    rng=np.random.default_rng(loads.index(name))
    spread=9 if 'sand' in name and name!='soul_sand' else 21
    a=np.zeros((16,16,4),np.uint8)
    a[:,:,:3]=np.clip(rgb+rng.integers(-spread,spread,(16,16,1)),0,255)
    a[:,:,3]=255
    return a
def uid(s): return str(uuid.uuid5(uuid.NAMESPACE_DNS,'skygear.sieve.'+s))
def source(kind,tier,stem):
    names=[kind,'sieve_mesh_'+tier,'dust']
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
                assert min(u,v,u+W,v+H)>=0 and max(u,v,u+W,v+H)<=16.001
                mat=a.get('material_instance','*')
                faces[f]=dict(uv=[u,v,u+W,v+H],texture=['*','mesh','content'].index(mat),material_name=mat)
            for f in set(['north','south','east','west','up','down'])-faces.keys():
                faces[f]=dict(texture=None,uv=[0,0,0,0])
            key=n+'_'+str(j)
            children.append(uid(key))
            elements.append({'type':'cube','name':key,'uuid':uid(key),'from':[-x-w,y,z],'to':[-x,y+h,z+d],'origin':[0,0,0],'box_uv':False,'faces':faces,'visibility':n=='root'})
        groups.append(dict(name=n,uuid=uid(n),origin=[0,0,0],children=children,visibility=n=='root'))
    f=Path(stem+'.bbmodel')
    f.write_text(json.dumps(dict(meta=dict(format_version='4.10',model_format='bedrock_block',box_uv=False),name=kind,model_identifier='skygear_sieve',resolution=dict(width=16,height=16),elements=elements,outliner=groups,textures=textures)))
    for n,t in zip(names,json.loads(f.read_bytes())['textures']):
        assert base64.b64decode(t['source'].split(',')[1])==asset(n).read_bytes()
def draw(kind,tier,load='dust',fill=0,yaw=32,pitch=29,size=480):
    maps={'*':tex(kind),'mesh':tex('sieve_mesh_'+tier if tier else 'sieve_nomesh'),'content':tex(load)}
    a,t=np.radians([yaw,pitch])
    s,c=np.sin(a),np.cos(a)
    S,C=np.sin(t),np.cos(t)
    R=np.array([[c,0,s],[s*S,-C,-c*S],[s*C,S,-c*C]])
    yy,xx=np.ogrid[-.5:.5:size*1j,-.5:.5:size*1j]
    l=56-36*np.hypot(xx,yy)
    if 0<pitch<60:l-=24*np.exp(-xx**2/.068-(yy-.23)**2/.01)
    im=np.clip(l[:,:,None]+[0,4,8],0,255).astype(np.uint8)
    depth=np.full((size,size),-np.inf)
    for bone in [bones[0]]+([bones[fill]] if fill else []):
        for cube in bone['cubes']:
            corners=np.array([[i&1,i>>1&1,i>>2&1] for i in range(8)])
            q=(corners*cube['size']+cube['origin']-[0,6.7,0])@R.T
            q[:,:2]=size/2+q[:,:2]*size/26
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
                rgba=tile[((v+d*t)*len(tile)/16).astype(int).clip(0,len(tile)-1),((u+w*r)*len(tile)/16).astype(int).clip(0,len(tile)-1)]
                mask=(r>=0)&(t>=0)&(r<=1)&(t<=1)&(Z>depth[patch])&(rgba[:,:,3]>0)
                depth[patch][mask]=Z[mask]
                im[patch][mask]=np.minimum(255,light*rgba[:,:,:3][mask])
    return Image.fromarray(im)
def gif(stem,frames,duration):
    file=out/(stem+'.gif')
    frames[0].save(file,save_all=True,append_images=frames[1:],loop=0,duration=duration,disposal=2)
    with Image.open(file) as im:
        assert im.n_frames==len(frames)
        for i in range(len(frames)):
            im.seek(i)
            assert im.info['duration']==duration[i]
planes=[c for c in bones[0]['cubes'] if any(f.get('material_instance')=='mesh' for f in c['uv'].values())]
assert len(planes)==1 and planes[0]['size']==[14,0,14] and planes[0]['origin'][1]==9.75 and set(planes[0]['uv'])=={'up','down'}
icons=[]
for tier in tiers:
    icon=Image.open(rp/'textures/items'/('mesh_'+tier+'.png')).convert('RGBA')
    tile=tex('sieve_mesh_'+tier)
    mask=tile[:,:,3]>0
    assert mask.sum()==96 and np.array_equal(np.array(icon)[mask],tile[mask])
    icon.resize((256,256),0).save(out/('mesh-'+tier+'-icon.png'))
    Image.fromarray(tile).resize((256,256),0).save(out/('mesh-'+tier+'-texture.png'))
    draw('sieve',tier,yaw=29,pitch=38,size=448).save(out/('mesh-'+tier+'-3d.png'))
    icons.append(icon.resize((192,192),0))
gif('mesh-icons',icons,[800]*len(tiers))
for i,(kind,tier) in enumerate(zip(kinds,['string','gold','diamond'])):
    stem='skygear_'+kind
    source(kind,tier,stem)
    draw(kind,tier).save(out/(stem+'-3d.png'))
    Image.open(asset(kind)).resize((256,256),0).save(out/(stem+'-texture.png'))
    for view,y,p in [('front',0,0),('back',180,0),('left',-90,0),('right',90,0),('top',0,90),('bottom',0,-90)]:
        draw(kind,tier,yaw=y,pitch=p,size=320).save(out/(stem+'-'+view+'.png'))
    if 'quick' in sys.argv:continue
    gif(stem+'-meshes',[draw(kind,m,size=320) for m in [None,*tiers]],[800]*7)
    frames=[]
    for load in loads:
        frames.extend(draw(kind,tier,load,fill,size=280) for fill in range(8,-1,-1))
    gif(stem+'-all',frames,([350]+[150]*7+[350])*len(loads))
