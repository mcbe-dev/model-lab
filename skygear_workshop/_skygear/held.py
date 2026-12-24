"""Build modeled SkyGear hand props, attachables and pixel inventory renders."""
import sys
sys.dont_write_bytecode=True
from workshop import ETC, RP, PAL, save, draw, source, Path, Image, np, json, os
from sprites import icon as inventory_icon
from inlays import unwrap

NAMES=['spin_blade','crossbow','flame_ring','lightning_staff','frost_boomerang',
       'life_charm','wind_boots','magnet_ring','hourglass_charm','magnifier',
       'regen_necklace','fairy_board','dimension_stone']
IDS=['relic_'+name if i<11 else name for i,name in enumerate(NAMES)]
def parts(k):
    shapes={}
    # The player skeleton overrides a child named body on worn attachables.
    part='prop_frame'
    def box(x,y,z,w,h,d,c):
        assert min(w,h,d)>0
        uv={face:{} for face in ('north','south','east','west','up','down')}
        shapes.setdefault(part,[]).append(dict(origin=[x-w/2,y,z-d/2],size=[w,h,d],pigment=c,uv=uv))
    def band(y,w,h,d,c):box(0,y,0,w,h,d,c)
    def gem(x,y,z,c='a',scale=1):
        for i,w in enumerate([1,3,3,1]):
            box(x,y+i*scale,z,w*scale,scale,(2 if w==1 else 3)*scale,c)
        box(x-.4*scale,y+2*scale,z+1.5*scale+max(.125*scale,.125),.75*scale,.75*scale,max(.25*scale,.25),'3')
    def hoop(y,r,c,depth=2):
        a=r-2
        for i in (-1,1):
            box(i*(r-.75),y+2,0,1.5,2*r-4,depth,c)
            for j in (0,2*r-2):
                box(i*(r-1.25),y+j+.5,0,1.5,1,depth,c)
                box(i*(r-1.5),y+j+(1.5 if not j else 0),0,1,0.5,depth,c)
        for j in (y,y+2*r-1.5):band(j,2*a,1.5,depth,c)
    if k=='spin_blade':
        part='grip'
        band(0,3,1,2,'g')
        band(1.1,2,3.9,2,'w')
        for y in (1,3):band(y,2.5,.5,2.5,'b')
        part='swept_guard'
        band(5,8,1,2,'g')
        for i in (-1,1):
            box(i*4,6,0,2,2,1.5,'G')
            box(i*5,7,0,1,2,1,'S')
        gem(0,4.6,1.8,'b',.7)
        part='edge'
        band(6,2,10,1.5,'a')
        for i in (-1,1):
            box(i*1.75,6,0,1.5,7,1,'S')
            box(i*1.5,13,0,1,2,1,'S')
        band(16,1.5,1,1,'S')
        band(17,.75,1,.75,'S')
        box(0,9,.875,1,6,.25,'A')
    elif k=='crossbow':
        part='stock'
        box(0,0,-2,2,4,2,'w')
        box(0,4,0,3,2,14,'w')
        box(0,6,0,2,.5,13,'s')
        box(0,6.5,-3,3,2,4,'d')
        box(0,8.5,-3,2,.5,3,'g')
        for i in (-1,1):
            box(i*1.75,5,-3,.5,3,3,'g')
            box(i*2.125,7,-3,.25,1,1,'A')
        part='limbs'
        for i in (-1,1):
            for j,z in enumerate([5,4,3,1]):
                box(i*(2.5+j*2),4,z,2,2,3,'s' if j==2 else 'W')
            box(i*8.5,4,-1.25,2,2,1.5,'s')
            box(i*5.25,5.15,-2.25,6.5,.5,.5,'3')
        part='bolt'
        box(0,6.5,3,1,1,8,'W')
        box(0,6.5,7.5,2,1,1,'S')
        box(0,6.5,8.5,1,1,1,'S')
    elif k=='flame_ring':
        hoop(1,5,'g')
        part='fire'
        for i in (-1,1):
            box(i*5,7,0,1.5,3,2.5,'a')
            box(i*5.5,10,0,1,2,1,'A')
            box(i*2,11,0,2,2,2,'a')
            box(i*3,13,0,1,1,1,'A')
        band(11,2,4,3,'a')
        box(.5,15,0,1,1,1,'A')
        gem(0,8.35,2.1,'b',.9)
    elif k=='lightning_staff':
        part='shaft'
        band(0,2.5,1,2.5,'g')
        band(1,1.5,11,1.5,'d')
        for y in (2,6,10):band(y,2,1,2,'g')
        part='prongs'
        band(12,5,1,2,'g')
        for i in (-1,1):
            box(3*i,13,0,2,2,2,'s')
            box(4*i,15,0,1.5,3,2,'g')
            box(3.5*i,18,0,1,1,1,'G')
        gem(0,13,0,'a',1.5)
        for x,y in [(-1,15),(0,16),(-.5,17),(.5,18),(1.5,19),(2,20),(2.5,21)]:
            box(x,y+.1,2.84,2,1,.4,'G')
    elif k=='frost_boomerang':
        part='arms'
        # The two blades meet on a solid wrapped elbow.
        band(4,4,4,2,'s')
        for j,(x,w) in enumerate([(0,4),(.5,4),(1,3),(1.5,2)]):
            box(x,8+2*j,0,w,2,1.5,'a')
            box(x-w/2+.5,8+2*j,.95,1,2,.4,'S')
        box(2,16,0,1,1,1,'A')
        for j,(y,h) in enumerate([(4,4),(3,4),(2,3),(1,3),(1,2)]):
            box(3+2*j,y,0,2,h,1.5,'a')
            box(3+2*j,y,.95,2,1,.4,'S')
        box(12.5,1,0,1,1,1,'A')
        gem(0,4.5,1.25,'a',.8)
    elif k=='life_charm':
        part='heart'
        for j,w in enumerate((2,4,6,8,10,10,10)):
            band(2+j,w,1,3,'g')
        for i in (-1,1):
            box(2.5*i,9,0,4,1,3,'G')
            box(2.5*i,10,0,3,1,2,'g')
            box(2*i,8,1.75,3,1,.5,'A')
        for j,w in enumerate((2,4,6,8,8)):
            box(0,3+j,2,w,1,1,'a')
        box(0,5,2.75,1,3,.5,'3')
        for i in (-1,1):box(i,6,2.75,1,1,.5,'3')
        hoop(10,2.5,'g',1)
    elif k=='wind_boots':
        band(9,1,1,1,'g')
        for i in (-1,1):
            part='left' if i<0 else 'right'
            x=3*i
            box(x,1,1.5,5,1,8,'d')
            box(x,2,1.5,5,2,8,'b')
            box(x,4,0,5,6,5,'a')
            box(x,4,3.5,5,1,2,'S')
            box(x,10,0,5.5,1,5.5,'g')
            box(x,11,0,3.5,.25,3.5,'d')
            for y in (6,8):box(x,y,2.75,4,1,.5,'g')
            for j in range(3):
                box(x+i*(3+j),6+j*1.5,-1-1.5*j,1,2.5,4,'3' if j%2==0 else 'S')
    elif k=='magnet_ring':
        part='iron_band'
        hoop(1,5,'s',3)
        for i,c in [(-1,'a'),(1,'b')]:
            box(4.25*i,4,0,2,4,3.5,c)
            box(3*i,10,0,3.5,2,3.5,c)
            box(2*i,12,0,2,2,3,'S')
        part='polarity'
        gem(0,0,1.5,'S',.75)
    elif k=='hourglass_charm':
        for y in (1,13):
            band(y,10,1,6,'g')
            band(y+1,8,1,5,'G')
        for i in (-1,1):
            for j in (-1,1):
                box(4*i,3,j*2,1,10,1,'w')
                box(4*i,7,j*2,1.5,1,1.5,'G')
        part='glass'
        for j,w in enumerate((6,6,5,4,2,2,4,5,6,6)):
            band(3+j,w,1,min(w,4),'B' if j<2 or j in (6,7) else 'a')
        box(0,6,2.25,.5,4,.5,'B')
        box(0,5,2.25,3,1,.5,'B')
    elif k=='magnifier':
        part='grip'
        band(0,3,1,2,'g')
        band(1,2,4,2,'w')
        band(5,3,1,2.5,'G')
        part='lens'
        hoop(6,5,'g',2)
        box(0,7.5,0,6,7,.5,'a')
        for i in (-1,1):box(3.25*i,8,0,.5,6,.5,'a')
        for x,y,w in [(-1,13,2),(-2.5,12,1),(-2.5,11,1),(1.5,9,2)]:
            box(x,y,.375,w,1,.25,'3')
    elif k=='regen_necklace':
        part='chain'
        band(14,7,1,1,'g')
        for i in (-1,1):
            for j,x in enumerate((1,2,3,4,5,5,5,4,3)):
                box(i*x,5+j,0,1.75,1,1.2,'g' if j%2 else 'G')
        part='rose'
        band(1,3,4,2,'g')
        for i in (-1,1):
            box(i*2,2,0,1,3,2,'G')
            box(i*3.5,4,0,2,1,1,'a')
            box(i*4.5,5,0,2,1,1,'A')
        gem(0,.4,2,'b',1.35)
        band(0,1,1,1,'A')
    elif k=='fairy_board':
        part='slate'
        band(1,10,13,1.5,'w')
        box(0,2,1,8,11,.5,'a')
        for i in (-1,1):
            box(i*5.5,2,0,1,11,2,'g')
            for y in (1,12):box(i*4,y+.25,1.15,1.5,1.5,1,'G')
            box(i*3,6,1.5,1,5,.5,'g')
            for j in range(3):
                box(i*(1+j),10+j,1.6,1,1,.7,'A')
                box(i*(1+j),5-j,1.6,1,1,.7,'A')
        part='seal'
        gem(0,5.25,2,'b',1.3)
        box(0,14,0,4,1,2,'g')
        box(0,15,0,2,1,1,'A')
    elif k=='dimension_stone':
        part='crystal'
        for y,w,d,h in [(1,2,2,1),(2,4,3,2),(4,6,5,2),(6,8,6,5),(11,6,5,2),(13,4,3,2),(15,2,2,1)]:
            band(y,w,h,d,'a' if y<11 else 'A')
        part='emerald_eye'
        box(0,5,3.5,2,7,1,'g')
        for i in (-1,1):
            box(i*2,6,3.5,2,5,1,'G')
            box(i*3.5,7,3.5,1,3,1,'g')
            box(i*4.5,7,0,1,3,6,'g')
            box(i*4.5,10,0,1,1,2,'B')
        gem(0,6,4.5,'b',1.25)
    assert shapes
    return [dict(name=n,pivot=[0,0,0],cubes=cs) for n,cs in shapes.items()]

def item_assets(index):
    key,k=IDS[index],NAMES[index]
    label='skygear_'+key
    out=ETC/label/'previews'
    out.mkdir(parents=True,exist_ok=True)
    os.chdir(out.parent)

    bones=parts(k)
    im=unwrap(k,index,bones)
    texture='textures/entity/'+key
    icon='textures/items/'+key
    material=RP/(texture+'.png')
    material.parent.mkdir(parents=True,exist_ok=True)
    im.save(material)
    im.resize((256,256),Image.Resampling.NEAREST).save(out/(label+'-texture.png'))
    cs=[c for b in bones for c in b['cubes']]
    low=np.min([c['origin'] for c in cs],axis=0)
    high=np.max([np.add(c['origin'],c['size']) for c in cs],axis=0)
    center=(low+high)/2
    grip=[0,dict(crossbow=2,spin_blade=3,lightning_staff=5,magnifier=3,wind_boots=6,frost_boomerang=6).get(k,4),-2 if k=='crossbow' else 0]
    source(key,bones,{'*':material},label,64)
    file=Path(label+'.bbmodel')
    project=json.loads(file.read_bytes())
    project['meta']['model_format']='bedrock'
    project['textures'][0]['name']=key+'.png'
    for element in project['elements']:
        for face in element['faces'].values():face.pop('material_name',None)
    import uuid
    root=dict(name='grip_root',uuid=str(uuid.uuid5(uuid.NAMESPACE_DNS,label)),origin=grip,
              binding='q.item_slot_to_bone_name(c.item_slot)',children=project['outliner'])
    project['outliner']=[root]
    file.write_bytes(json.dumps(project).encode())
    binding=dict(name='grip_root',pivot=grip,binding=root['binding'])
    for bone in bones:bone['parent']='grip_root'
    desc=dict(identifier='geometry.'+label,texture_width=64,texture_height=64,visible_bounds_width=3,visible_bounds_height=3,visible_bounds_offset=[0,.5,0])
    geometry={'format_version':'1.16.0','minecraft:geometry':[dict(description=desc,bones=[binding]+bones)]}
    pose='animation.skygear.'+key+'.hold'
    size=round(min(1.0,12/max(high-low)),3)
    # Bedrock binds the root to the arm. Offset the grip separately for each camera.
    fp={
        'crossbow':[90,0,0], 'frost_boomerang':[180,90,0],
        'fairy_board':[130,0,0], 'flame_ring':[130,0,0],
        'magnifier':[160,0,0], 'spin_blade':[180,0,20], 'wind_boots':[160,0,0],
    }.get(k,[170,0,0])
    tp=[0,180,0] if k in ('crossbow','fairy_board') else [0,0,0]
    def camera(a,b):return [f'c.is_first_person ? {x} : {y}' if x!=y else y for x,y in zip(a,b)]
    # The paired boots span both sides of the pivot and need extra edge clearance.
    factor=0.68 if k=='wind_boots' else 1.08
    trans=dict(position=camera([0,14,3],[-2,17,-4]),rotation=camera(fp,tp),
               scale=f'c.is_first_person ? {round(size*factor,3)} : {size}')
    hold={'format_version':'1.10.0','animations':{pose:dict(loop=True,bones=dict(grip_root=trans))}}
    attach=dict(identifier='skygear:'+key,geometry=dict(default=desc['identifier']),
                materials=dict(default='entity_alphatest',enchanted='entity_alphatest_glint'),
                textures=dict(default=texture,enchanted='textures/misc/enchanted_item_glint'),
                render_controllers=['controller.render.item_default'],animations=dict(hold=pose),scripts=dict(animate=['hold']))
    maps={'*':np.asarray(im)}
    yaw,pitch=(213,35) if k=='crossbow' else (157,17)
    span=max(high-low)*1.38
    for v,y,p in [('3d',yaw,pitch),('front',180,0),('back',0,0),('left',90,0),('right',270,0),('top',180,90),('bottom',180,-90)]:
        draw(bones,maps,y,p,368 if v=='3d' else 240,uv_scale=64,center=center,span=span).save(out/f'{label}-{v}.png')
    ink=inventory_icon(k)
    ink.resize((192,192),Image.Resampling.NEAREST).save(out/f'{label}-icon.png')
    for dest in [Path('RP'),RP]:
        save(dest/f'models/entity/{key}.geo.json',geometry)
        save(dest/f'animations/{key}.animation.json',hold)
        save(dest/f'attachables/{key}.json',{'format_version':'1.10.0','minecraft:attachable':dict(description=attach)})
        for path,img in [(texture,im),(icon,ink)]:
            p=dest/(path+'.png')
            p.parent.mkdir(parents=True,exist_ok=True)
            img.save(p)
    print(key,len(cs),ink.getbbox())

if __name__=='__main__':
    for i in range(len(IDS)):item_assets(i)
