"""Build the static SkyGear research desk and its editable Bedrock source."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
sys.dont_write_bytecode = True
here = Path(__file__).resolve().parent
sys.path.insert(0,str(here.parent/'_skygear'))
from preview import source, draw
import os
os.chdir(here)
repo = Path(sys.argv[1] if len(sys.argv)>1 else '../../../SkyGear-upgrades').resolve()
rp = repo/'assets/resourcepack/skygear'
name = 'research_table'
stem = 'skygear_'+name
out = Path('previews')
out.mkdir(exist_ok=True)
palette = dict(zip('0123456789abcdefghiABCDEFGHIJK', (
'24171a 39201c 522c20 693b25 8c4b2c ab6737 c88747 e9ae60 '
'7b411e c57d26 f9bf46 fff299 10292e 164445 22625c 388579 76b69b '
'851f30 cb3841 '
'6b4b36 a27547 c89c60 e1bb7b f6d99a ffeabb fff5d0 '
'202538 354671 527495 9ac1be').split()))
def paint(rows):
    assert len(rows)==16
    for row in rows: assert len(row)==16,row
    im=Image.new('RGBA',(16,16))
    im.putdata([tuple(bytes.fromhex(palette[c]))+(255,) for row in rows for c in row])
    return im

# End grain, brass straps, drawer and recessed book spines.
front=paint([
'1111111111111111',
'1111111111111111',
'6797666776667976',
'4595445554545954',
'2312222222222132',
'3526555555556253',
'4a34449bb94443a4',
'3423339889333243',
'4521111111111254',
'3500h0e0I0i00053',
'4505i0g0J0i0e054',
'3506a0e0a0a0f053',
'4505h0e0I0h0e054',
'2303h0d0H0h0d032',
'4655556655565564',
'2312222222222132'])
side=paint([
'1111111111111111',
'1111111111111111',
'6797667776667976',
'4595445554545954',
'2312222222222132',
'3525554444555253',
'4a34ccd99dcc43a4',
'3424cdaeeadc4243',
'4524daeggead4254',
'3524d9effe9d4253',
'4524cdaeeadc4254',
'3524ccd99dcc4253',
'4524333333334254',
'2315554444555132',
'4656555665565564',
'2312222222222132'])
lid=paint([
'5666656656656665',
'6a544444445445a6',
'652deeeeeeeed256',
'542efffeefefe245',
'542eeeeeeeeee245',
'652eeeddeeeee256',
'652eeeeeeeeee256',
'542eeeeeedded245',
'542deeeeeeeee245',
'652eefeeeeeee256',
'652eeeeeeeeee256',
'542eeeeeedeee245',
'542eeeeeeeeee245',
'652deeeeeeeed256',
'6a554455455455a6',
'5666566665566665'])
base=paint([
'2333333333333332',
'3455544444555543',
'3512222222222153',
'3425444555444243',
'3524444455445253',
'3423333333333243',
'3424455544444243',
'3524554444555253',
'3523333333333253',
'3424444555445243',
'3425555444555243',
'3523333333333253',
'3424544455544243',
'3512222222222153',
'3455445554455543',
'2333333333333332'])
# The two pages carry a schematic and handwritten lines. The bottom
# rows are swatches for the binding, paper edges, scroll and inkwell.
desk=paint([
'GFFFEEDFFFFG0000',
'FEAEEEDAAAEE0000',
'FAJAEEDEEEEF0000',
'FJEJEEDAAAEE0000',
'FAJAEEDEEEEF0000',
'FEAEEEDAAEAE0000',
'FEEEEDDEEEEE0000',
'EDDDDCiDDDDE0000',
'hhhhhhhihhhh0000',
'CCCDDCiDCCCD0000',
'DDDEEEDDDDDDAAAA',
'BCDEEFGhiHIK0000',
'CDDDihDDDC00JK00',
'DEFEihEFED00FG00',
'JKJHHHHH00KKGG00',
'IHIHHHHH00EECC00'])
images=dict(wall=side,front=front,lid=lid,base=base,desk=desk)
paths={}
for key,suffix in zip(images,['side','front','up','down','desk']):
    path=rp/'textures/blocks'/f'{name}_{suffix}.png'
    images[key].save(path)
    paths[key]=path

cubes=[]
def box(x,y,z,w,h,d,*,skin=None,top=None,spine=None,skip=()):
    assert all(0<=p<p+n<=16 for p,n in zip((x,y,z),(w,h,d)))
    uv={}
    for f in ('up','down','north','south','east','west'):
        if f in skip:continue
        mat={'up':'lid','down':'base','south':'front','north':'front'}.get(f,'wall')
        if f in ('up','down'):rect=x,z,w,d
        elif f in ('north','south'):rect=(16-x-w if f=='south' else x),16-y-h,w,h
        else:rect=(z if f=='east' else 16-z-d),16-y-h,d,h
        if skin:
            mat='desk'
            rect=skin
        if f=='up' and top:
            mat='desk'
            rect=top
        if spine and f!='down':
            mat='front'
            rect=(spine,14-h,1,h) if f!='up' else (spine,11,1,1)
        u,v,U,V=rect
        uv[f]=dict(uv=[u,v],uv_size=[U,V],material_instance=mat)
    cubes.append(dict(origin=[x-8,y,z-8],size=[w,h,d],uv=uv))
ends=('up','down')
box(0,12,0,16,2,16)
box(0,0,0,16,2,16)
for x in (0,13):
    for z in (0,13):
        box(x,2,z,3,10,3,skip=ends)
for x in (1,13):
    box(x,2,3,2,10,10,skip=ends+('north','south'))
box(3,8,1,10,4,14,skip=ends+('east','west'))
box(3,2,3,10,6,10,skip=ends+('east','west'))
for z in (0.5,14.5):
    box(6,9,z,4,1,1)
for x,w,h,u in [(3,1.5,4,3),(4.5,1.5,5,4),(6.25,2,5,6),(8.25,1.5,4,8),(10,1,5,10),(11,2,4,12)]:
    for z in (1.5,13):
        box(x,2,z,w,h,1.5,spine=u,skip=('down',))
# Leather cover, two page stacks, raised leaves, ribbon.
box(2,14,4,12,.5,10,skin=(0,8,6,1),skip=('down',))
for x,u in [(2,0),(8,6)]:
    box(x,14.5,5,6,1,8,skin=(0,9,6,1),top=(u,0,6,8),skip=('down',))
    box(x+1,15.5,5,4,.5,8,skin=(0,10,4,1),top=(u+1,0,4,8),skip=('down',))
box(8,14,14,1,.5,2,skin=(8,11,1,1),skip=('down',))
# Tied roll and square ink pot.
box(5,14,1,10,2,2,skin=(0,12,10,2),top=(0,12,10,2),skip=('down',))
box(1,14,1,3,1.5,3,skin=(0,14,3,2),skip=('down',))
box(1.5,15.5,1.5,2,.5,2,skin=(10,14,1,1),top=(3,14,2,2),skip=('down',))
bones=[dict(name='root',pivot=[0,0,0],cubes=cubes)]
source(name,bones,paths,stem)
desc=dict(identifier='geometry.'+stem,texture_width=16,texture_height=16,
          visible_bounds_width=2,visible_bounds_height=2,visible_bounds_offset=[0,.5,0])
geo={'format_version':'1.12.0','minecraft:geometry':[dict(description=desc,bones=bones)]}
data=(json.dumps(geo,indent=2)+'\n').encode()
for root in (rp,Path('RP')):
    path=root/'models/blocks/research_table.geo.json'
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_bytes(data)
maps={key:np.array(im) for key,im in images.items()}
for label,y,p in [('3d',210,32),('front',180,0),('back',0,0),('left',90,0),('right',270,0),('top',180,90),('bottom',180,-90)]:
    draw(bones,maps,y,p,540 if label=='3d' else 324).save(out/f'{stem}-{label}.png')
atlas=Image.new('RGBA',(16*len(images),16))
for i,im in enumerate(images.values()): atlas.paste(im,(16*i,0))
atlas.resize((960,192),Image.Resampling.NEAREST).save(out/f'{stem}-texture.png')
print(len(cubes),'cubes',len(images),'materials')
