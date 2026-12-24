from pathlib import Path
from PIL import Image,ImageDraw
from math import cos,sin,pi,radians
import json,uuid,base64,zipfile,os,sys
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from materials import paint,sheet_icon
os.chdir(Path(__file__).parent)
def path(f):
    p=Path(f)
    p.parent.mkdir(parents=True,exist_ok=True)
    return p
def save(f,d): path(f).write_bytes((json.dumps(d,indent=2)+'\n').encode('utf-8'))
def uid(s): return str(uuid.uuid5(uuid.NAMESPACE_URL,'workshop.mechanical_press/'+s))
name='mechanical_press'
id='workshop:'+name
geo='geometry.workshop.'+name
stem='previews/'+name+'-'
atlas=Image.new('RGBA',(128,128))
brush=ImageDraw.Draw(atlas)
slots={}
bones=[]
def group(n,x=0,y=0,z=0):
    bones.append(dict(name=n,pivot=[x,y,z],cubes=[]))
def cube(m,x,y,z,w,h,d,a=0,*,inflate=0):
    key=m,w,h,d
    slots[key]=None
    c=dict(origin=[x-w/2,y-h/2,z-d/2],size=[w,h,d],uv=key)
    if inflate: c['inflate']=inflate
    if a:
        # Rotate the center once. A cube-local pivot keeps the oriented
        # box used for depth checks identical to the rendered tooth.
        px,py,_=bones[-1]['pivot']
        co,si=cos(radians(-a)),sin(radians(-a))
        x,y=round(px+(x-px)*co-(y-py)*si,7),round(py+(x-px)*si+(y-py)*co,7)
        c.update(origin=[x-w/2,y-h/2,z-d/2],pivot=[x,y,z],rotation=[0,0,a])
    bones[-1]['cubes'].append(c)
group('frame')
cube(5,0,1.5,0,24,3,16)
cube(0,0,3,0,22,2,14)
cube(4,0,4.5,0,14,1,12)
for s in [-1,1]:
    x=s*9
    cube(2,x,10,0,4,16,8)
    cube(3,x,20,4,3,22,3)
    for y in [4,15,29]:
        cube(0,x,y,2 if y==29 else 0,5,3,8 if y==29 else 11,inflate=.24 if y==15 else 0)
        if y==15: cube(4,x,y,-6,2,2,1)
    cube(0,x,9,-4.5,4,1,1)
    cube(0,x,2,0,5,3,17,inflate=.24)
cube(3,0,24,1,21,12,6,inflate=-.24)
cube(0,0,24,-1.95,19,11,1)
cube(2,-9,23,-2,3,10,1,inflate=.24)
cube(0,-9,23,-3,3,2,1)
cube(2,0,25,4,15,10,2)
cube(0,0,30.5,2,24,3,9,inflate=.24)
cube(2,0,32.5,2,20,1,7)
cube(0,0,17,1,19,2,6,inflate=.24)
for side in [-1,1]:
    cube(4,side*7,17,-2.5,3,1,1)
    cube(0,side*11.5,9,0,1,7,4)
    for y in [7,11]: cube(4,side*12.5,y,0,1,1,1)

cube(0,0,16,-4.5,6,1,5)
for side in [-1,1]:
    cube(0,side*3,16,-9,2,2,4)
cube(1,0,16,-7.5,5,1,1)
for x in [0,9]: cube(4,x,24,-1.75 if x else -2,2,2,2)
cube(0,0,24,5.25,8,8,2,inflate=.24)
cube(1,0,24,6.5,5,5,1)
cube(4,0,24,7.5,3,3,1)
for x in [-6,6]:
    for y in [21,23,25,27]: cube(0,x,y,5.5,3,1,1)
# Two pitch circles with a half-tooth offset at the contact point.
for x,n,r in [(0,12,6),(9,6,3)]:
    group('wheel' if not x else 'pinion',x,24,-4)
    for i in range(n):
        a=i*360/n
        cube(1 if not x else 4,x,24+r-.5,-4,1,2,3,a)
    for i in range(3):
        cube(1 if not x else 0,x,24,-3.75-i*.25,6 if not x else 2,9 if not x else 4,2,i*60)
    cube(0,x,24,-6.16,4 if not x else 3,4 if not x else 3,1)
    cube(4,x,24,-7.16,2,2,1)
    if not x:
        cube(4,0,27,-8,2,2,5)
        cube(1,0,27,-11,3,3,1)
        for a in [60,120,180,240,300]: cube(0,0,27,-6.16,1,1,1,a)
group('ram',0,27,-9)
for y in [25,29]: cube(0,0,y,-9,12,1,2)
for x in [-5,5]: cube(1,x,27,-9,2,3,2)
cube(4,0,19,-9,3,11,2)

cube(0,0,13.5,-5,6,1,11)
cube(1,0,13.5,-11,6,1,1)
cube(0,0,12.5,0,12,1,9)
cube(4,0,11.5,0,12,1,10)
# Shelf pack box UV nets. Identical profiles share the same material.
rows=[]
for key in sorted(slots,key=lambda k:-(k[2]+k[3])):
    m,w,h,d=key
    row=next((r for r in rows if r[0]+2*(w+d)<=128),None)
    if row is None:
        row=[0,sum(r[2] for r in rows),h+d]
        rows.append(row)
    u,v,_=row
    row[0]+=2*(w+d)
    assert v+h+d<=128
    slots[key]=[u,v]
    for face,(dx,dy,W,H) in enumerate([(d,0,w,d),(d+w,0,w,d),(0,d,d,h),(d,d,w,h),(d+w,d,d,h),(2*d+w,d,w,h)]):
        paint(brush,u+dx,v+dy,W,H,m,face,f"{key}/{face}")

print('UV height',sum(r[2] for r in rows))
tex=path('RP/textures/entity/'+name+'.png')
atlas.save(tex)
atlas.resize((640,640),0).save(path(stem+'texture.png'))
elements=[]
groups=[]
anim='animation.workshop.mechanical_press.press'
clip=dict(name=anim,uuid=uid(anim),loop='once',length=1.6,snapping=20,animators={})
tracks={}
def mirror(p): return [-p[0],*p[1:]]
for b in bones:
    n=b['name']
    g=dict(name=n,uuid=uid(n),origin=mirror(b['pivot']),children=[])
    groups.append(g)
    for i,c in enumerate(b['cubes']):
        c['uv']=slots[c['uv']]
        label=n+'_'+str(i)
        x,y,z=c['origin']
        w,h,d=c['size']
        elements.append(dict(name=label,type='cube',uuid=uid(label),to=[-x,y+h,z+d],origin=mirror(c.get('pivot',b['pivot'])),inflate=c.get('inflate',0),rotation=c.get('rotation',[0]*3),box_uv=True,uv_offset=c['uv'],faces={f:dict(texture=0,uv=[0,0,1,1]) for f in 'north south east west up down'.split()},**{'from':[-x-w,y,z]}))
        g['children'].append(uid(label))
    if n=='frame': continue
    ch='position' if n=='ram' else 'rotation'
    tracks[n]={ch:{}}
    keys=[]
    for i in range(33) if n=='ram' else range(0,33,4):
        t=i/20
        xyz=[0,round(3*cos(pi*i/16)-3,5),0] if n=='ram' else [0,0,i*360/32*(1 if n=='wheel' else -2)]
        tracks[n][ch][str(t)]=xyz
        keys.append(dict(channel=ch,time=t,uuid=uid(n+str(i)),interpolation='linear',data_points=[dict(zip('xyz',map(str,xyz)))]))
    clip['animators'][uid(n)]=dict(name=n,type='bone',keyframes=keys)
save(name+'.bbmodel',dict(meta=dict(format_version='4.10',model_format='bedrock',box_uv=True),name=name,model_identifier='workshop.'+name,visible_box=[4,4,1],resolution=dict(width=128,height=128),elements=elements,outliner=groups,textures=[dict(name=tex.name,id='0',uuid=uid('tex'),mode='bitmap',source='data:image/png;base64,'+base64.b64encode(tex.read_bytes()).decode())],animations=[clip]))
save('RP/models/entity/press.geo.json',{'format_version':'1.16.0','minecraft:geometry':[dict(description=dict(identifier=geo,texture_width=128,texture_height=128,visible_bounds_width=4,visible_bounds_height=4,visible_bounds_offset=[0,1,0]),bones=bones)]})
save('RP/animations/press.json',dict(format_version='1.8.0',animations={anim:dict(animation_length=1.6,loop=False,bones=tracks)}))
ctrl='controller.animation.workshop.press'
save('RP/entity/press.json',{'format_version':'1.10.0','minecraft:client_entity':{'description':dict(identifier=id,materials=dict(default='entity_alphatest'),textures=dict(default='textures/entity/'+name),geometry=dict(default=geo),animations=dict(press=anim,drive=ctrl),scripts=dict(animate=['drive']),render_controllers=['controller.render.default'],spawn_egg=dict(base_color='#494745',overlay_color='#ba833e'))}})
save('RP/animation_controllers/drive.json',dict(format_version='1.10.0',animation_controllers={ctrl:dict(initial_state='ready',states=dict(ready=dict(transitions=[dict(working='q.variant == 1')]),working=dict(animations=['press'],transitions=[dict(ready='q.variant == 0')])))}))
sheet='workshop:iron_sheet'
loot='loot_tables/press.json'
save('BP/'+loot,dict(pools=[dict(rolls=1,entries=[dict(type='item',name=sheet,weight=1)])]))
save('BP/items/iron_sheet.json',{'format_version':'1.21.90','minecraft:item':dict(description=dict(identifier=sheet),components={'minecraft:icon':'workshop_iron_sheet','minecraft:display_name':{'value':'Iron Sheet'}})})
save('RP/textures/item_texture.json',dict(resource_pack_name='Workshop',texture_name='atlas.items',texture_data=dict(workshop_iron_sheet=dict(textures='textures/items/iron_sheet'))))
icon=sheet_icon()
icon.save(path('RP/textures/items/iron_sheet.png'))
icon.resize((256,256),0).save(stem+'icon.png')
busy='workshop:running'
start='workshop:start'
stop='workshop:stop'
interaction=dict(on_interact=dict(filters=dict(test='has_equipment',subject='other',domain='hand',value='minecraft:iron_ingot'),target='self',event=start),cooldown=2,use_item=True,spawn_items=dict(table=loot,y_offset=.4),interact_text='Press iron')
save('BP/entities/press.json',{'format_version':'1.21.90','minecraft:entity':dict(
    description=dict(identifier=id,is_spawnable=True,is_summonable=True,is_experimental=False),
    components={'minecraft:collision_box':dict(width=1.45,height=2),'minecraft:physics':dict(has_gravity=False,has_collision=True),'minecraft:persistent':{},'minecraft:pushable':dict(is_pushable=False,is_pushable_by_piston=False),'minecraft:interact':dict(interactions=[interaction])},
    component_groups={busy:{'minecraft:variant':dict(value=1),'minecraft:timer':dict(time=1.8,looping=False,time_down_event=dict(event=stop,target='self'))}},
    events={start:{'add':dict(component_groups=[busy])},stop:{'remove':dict(component_groups=[busy])}})})
version=[1,0,1]
for p in ['BP','RP']:
    manifest=dict(format_version=2,header=dict(name='Workshop Press '+p,description='Hand-fed iron sheet press',uuid=uid(p),version=version,min_engine_version=[1,21,90]),modules=[dict(type='data' if p=='BP' else 'resources',uuid=uid(p+'module'),version=version)])
    if p=='BP': manifest['dependencies']=[dict(uuid=uid('RP'),version=version)]
    save(p+'/manifest.json',manifest)
with zipfile.ZipFile(name+'.mcaddon','w',zipfile.ZIP_DEFLATED) as pack:
    for folder in ['BP','RP']:
        for f in Path(folder).rglob('*'):
            if f.is_file(): pack.writestr(zipfile.ZipInfo(f.as_posix()),f.read_bytes(),zipfile.ZIP_DEFLATED)
