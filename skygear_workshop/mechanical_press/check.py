from pathlib import Path
import os,json,base64,zipfile,math
from PIL import Image
os.chdir(Path(__file__).parent)
def read(f): return json.loads(Path(f).read_bytes())
name='mechanical_press'
with zipfile.ZipFile(name+'.mcaddon') as archive:
    files={f.as_posix() for p in ['BP','RP'] for f in Path(p).rglob('*') if f.is_file()}
    assert set(archive.namelist())==files
    for f in files:
        assert archive.read(f)==Path(f).read_bytes()
        if f.endswith('.json'): read(f)
bp,rp=[read(f+'/manifest.json') for f in ['BP','RP']]
assert bp['dependencies'][0]=={k:rp['header'][k] for k in ['uuid','version']}
assert len({part['uuid'] for pack in [bp,rp] for part in [pack['header'],*pack['modules']]})==4
entity=read('BP/entities/press.json')['minecraft:entity']
client=read('RP/entity/press.json')['minecraft:client_entity']['description']
assert entity['description']['identifier']==client['identifier']=='workshop:mechanical_press'
action=entity['components']['minecraft:interact']['interactions'][0]
assert action['on_interact']['filters']['value']=='minecraft:iron_ingot' and action['use_item']
event=entity['events'][action['on_interact']['event']]
group=event['add']['component_groups'][0]
timer=entity['component_groups'][group]['minecraft:timer']
assert entity['events'][timer['time_down_event']['event']]['remove']==event['add']
assert action['cooldown']>timer['time']>1.6
loot=read('BP/'+action['spawn_items']['table'])['pools'][0]
item=read('BP/items/iron_sheet.json')['minecraft:item']
assert loot['entries'][0]['name']==item['description']['identifier']=='workshop:iron_sheet'
key=item['components']['minecraft:icon']
assert Path('RP/'+read('RP/textures/item_texture.json')['texture_data'][key]['textures']+'.png').exists()
model=read(name+'.bbmodel')
geo=read('RP/models/entity/press.geo.json')['minecraft:geometry'][0]
assert client['geometry']['default']==geo['description']['identifier']=='geometry.'+model['model_identifier']
assert base64.b64decode(model['textures'][0]['source'].split(',')[1])==Path('RP/'+client['textures']['default']+'.png').read_bytes()
ctrl=read('RP/animation_controllers/drive.json')['animation_controllers'][client['animations']['drive']]
assert ctrl['states']['working']['animations']==['press']
clip=read('RP/animations/press.json')['animations'][client['animations']['press']]
bones={b['name']:b for b in geo['bones']}
assert set(clip['bones'])==set(bones)-{'frame'}
assert len(model['elements'])==sum(len(b['cubes']) for b in bones.values())
for b in bones.values():
    for c in b['cubes']:
        u,v=c['uv']
        w,h,d=c['size']
        assert min(w,h,d)>0 and u+2*(w+d)<=128 and v+h+d<=128
# Oriented rectangle separation on both wheels' local axes.
def boxes(n,angle):
    x,y,z=bones[n]['pivot']
    for c in bones[n]['cubes']:
        a=math.radians(-angle-c.get('rotation',[0]*3)[2])
        co,si=math.cos(a),math.sin(a)
        w,h,d=c['size']
        X,Y,Z=c['origin']
        dx,dy=X+w/2-x,Y+h/2-y
        C,S=math.cos(math.radians(-angle)),math.sin(math.radians(-angle))
        yield (x+C*dx-S*dy,y+S*dx+C*dy,[(co,si,w/2),(-si,co,h/2)],Z,Z+d)
def separate(A,B):
    x,y,axes,z,end=A
    X,Y,other,Z,E=B
    if z>=E or Z>=end:return True
    for a,b,_ in axes+other:
        if abs((X-x)*a+(Y-y)*b)>=sum(abs(a*i+b*j)*r for i,j,r in axes+other)-1e-7:return True
    return False
for angle in range(360):
    for a in boxes('wheel',angle):
        for b in boxes('pinion',-2*angle):
            assert separate(a,b),(angle,a,b)
for i in range(33):
    t=str(i/20)
    drop=clip['bones']['ram']['position'][t][1]
    assert abs(drop+3-3*math.cos(i*math.pi/16))<.00001
    assert min(c['origin'][1] for c in bones['ram']['cubes'])+drop>=5
    if i%4==0:
        assert clip['bones']['wheel']['rotation'][t][2]==i*11.25
        assert clip['bones']['pinion']['rotation'][t][2]==-i*22.5
for key,count in [('press',32),('all',38)]:
    im=Image.open('previews/mechanical_press-'+key+'.gif')
    assert im.n_frames==count and im.info['loop']==0
    for i in range(count):
        im.seek(i)
        assert im.info['duration']==50
print('PASS archive, references, UV bounds, gear clearance, stroke, GIF timing')
