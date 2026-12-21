"""Build the SkyGear field machines from pixel tiles and axis-aligned parts."""
from itertools import combinations
import json
import math
import os
from pathlib import Path
import sys

import numpy as np
from PIL import Image

sys.dont_write_bytecode = True
from preview import draw, gif, source

ROOT = Path(__file__).resolve().parents[1]
PACK = (Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT.parents[1]/'SkyGear-upgrades')/'assets/resourcepack/skygear'
BLOCKS = PACK/'textures/blocks'
KINDS = ('item_vacuum', 'auto_miner', 'harvester')
TRIMS = ['49291e 83422a ba6335 e59150 ffc181', '35363f 575b66 868c98 bdc6c7 f2f2df',
         '74421e ab6319 df921b ffc642 fff18d', '0d4051 0e7180 12a4ae 47e2d4 affff4']
PALETTE = dict(zip('0123456789abcdefghijklmnoqrstuvwxyz', (
    '10121a 1f212a 30303b 454450 605f67 83838a acb0ac d3d9ce eff9e8 '
    '312027 542e22 78402a 985133 bd7840 e1a557 f5c477 '
    '0a2434 114252 156375 299eac 59dcdd b0ffff '
    '162e26 2c482b 446331 658a3c 91ad43 c1d55a '
    '874321 c9771f f2ab1b ffd653 fff49a b4362c f46334').split()))


def tile(rows,tier):
    assert len(rows)==16 and all(len(r)==16 for r in rows), rows
    colors={**PALETTE,**dict(zip('ABCDE',TRIMS[tier].split()))}
    im=Image.new('RGBA',(16,16))
    im.putdata([tuple(bytes.fromhex(colors[c]))+(255,) for row in rows for c in row])
    return im


def bottom(kind):
    rows=[list(r) for r in [
        '2333344334433332','3D222222222222D3','3211111111111123','3213444444443123',
        '3214CBBCCBBC4123','4214B211112B4124','4214B122221B4124','3214C123321C4123',
        '3214C123321C4123','4214B122221B4124','4214B211112B4124','3214CBBCCBBC4123',
        '3213444444443123','3211111111111123','3D222222222222D3','2333344334433332']]
    for i in (6,9):
        for j in (6,9):
            rows[i][j]=dict(item_vacuum='h',auto_miner='u',harvester='o')[kind]
    return rows


def vacuum(frame):
    # Four blades sweep one quarter-turn per loop, with a curved leading edge.
    rows=[list(r) for r in [
        '2445554554555442','3EDCDCCDCDCCDDE3','3C112344443211C3','2B123444444321B2',
        '2313444444443132','2314444444444132','3414444444444143','3314444444444133',
        '3314444444444133','3414444444444143','2314444444444132','2313444444443132',
        '2B123444444321B2','3C112344443211C3','3EDCDCCDCDCCDDE3','2333443443443332']]
    for y in range(2,14):
        for x in range(2,14):
            dx,dy=x-7.5,y-7.5
            r=math.hypot(dx,dy)
            a=(math.atan2(dy,dx)*2/math.pi-r*.09-(frame or 0)/4)%1
            if r<1.3: c='E' if y==7 else 'C'
            elif r<2: c='A'
            elif r<4.5:
                ramp='lkggij' if frame is not None else '76gg34'
                c=ramp[int(6*a)]
            elif r<5.45:c='1'
            elif r<6.25:c='6' if y<7 else '4'
            else:c='2'
            rows[y][x]=c
    return rows


def miner(frame):
    rows=[list(r) for r in [
        '3444555445554443','3DBCDDDCCDDDCBD3','3B111122221111B3','231uv11uv11uv132',
        '2322211111122232','3D12BCCDCCCB21D3','4C113455554311C4','3B103455554301B3',
        '3B103455554301B3','4C103455554301C4','3B103455554301B3','3B103455554301B3',
        '4C102345543201C4','3D111233332111D3','3B22CBBBBBBC22B3','2322333333332232']]
    for x in range(3,13):
        rows[2][x]='1ww1'[(x+1)%4]
        rows[3][x]='1uv1'[(x+2)%4]
    for y in range(6,13):
        for x in range(4,12):
            phase=(y+x//2-(frame or 0))%4
            rows[y][x]=['56788765','45677654','11233211','23344322'][phase][x-4]
    if frame is not None:
        for x in (2,13):
            rows[2][x]='z'
            rows[3][x]='v'
    return rows


def harvester(frame):
    rows=[list(r) for r in [
        'bdeeeedeedeeeeeb','cCCDCCDDDDCCDCCc','bcqmnnnoonnnmqcb','acmnooovvooonmca',
        'bcnoovovvovooncb','bdmoovvvvvvoomdb','bcmnoovvvvoonmcb','acqmnoovvoonmqca',
        'bCDCCBBCDBBCCDCb','bd999999999999db','acccccccccccccca','bdedfdefdefdefdb',
        'acbbbbbbbbbbbbca','bC135735735731Cb','bD125625625621Db','9aa9999999999aa9']]
    for y,row in enumerate(['monwvmom','oqvoovqo','qovwvooq','oqvouvqo','novvwvon','nmmuummn'],2):
        rows[y][4:12]=row
    for x in range(3,13):
        t=(x-(frame or 0))%4
        for y,pat in [(10,'bde9'),(11,'cdfe'),(12,'abb9')]:
            rows[y][x]=pat[t]
        if frame is not None:
            rows[13][x]='4567'[t]
            rows[14][x]='2345'[t]
    return rows


TOPS = {
'item_vacuum':[
'2444555445554442','4ECCCCDDDDCCCCE4','4C222333333222C4','4C213444444312C4',
'5C234111111432C5','5D341ij11ji143D5','4D341higghi143D4','4D344555555443D4',
'4D343444444343D4','4D341higghi143D4','5D341ij11ji143D5','5C234111111432C5',
'4C213444444312C4','4C222333333222C4','4ECCCCDDDDCCCCE4','2444555445554442'],
'auto_miner':[
'3444544444454443','4EBCDDCCCCDDCBE4','4B111122221111B4','4C155444444551C4',
'5D154122221451D5','4D144BCDDCB144D4','4C142C3663C241C4','4C142D6336D241C4',
'4C142D6336D241C4','4C142C3663C241C4','4D144BCDDCB144D4','5D154122221451D5',
'4C155444444551C4','4B111122221111B4','4EBCDDCCCCDDCBE4','3444544444454443'],
'harvester':[
'bcddeeddddeeddcb','cEDDDCCDDCCDDDEc','dD999999999999Dd','dD9mnoqrrqonm9Dd',
'eD9modouuvonm9De','dC9nuovvwwvun9Cd','dC9ouvuwvuvvo9Cd','dD9nvvvuuvuvn9Dd',
'dD9nuvuvvvvun9Dd','dC9ovwvuvuvuo9Cd','dC9nvvuwvvoun9Cd','eD9monvvuoqqm9De',
'dD9mnorqroonm9Dd','dD999999999999Dd','cEDDDCCDDCCDDDEc','bcddeeddddeeddcb']}


def geometry(kind):
    cubes=[]
    def box(x,y,z,w,h,d,*,plain=None,skip=(),cap=None):
        assert all(0<=p<p+n<=16 for p,n in zip((x,y,z),(w,h,d)))
        uv={}
        for f in ('north','south','east','west','up','down'):
            if f in skip:continue
            mat={'up':'lid','down':'base'}.get(f,'wall')
            if f in ('up','down'): rect=x,z,w,d
            elif f in ('north','south'):rect=(x if f=='north' else 16-x-w),16-y-h,w,h
            else:rect=(z if f=='east' else 16-z-d),16-y-h,d,h
            if plain and f not in ('up','down'):
                mat,rect='wall',(0,4,1,1)
            if cap and f=='up':
                mat,rect='wall',(*cap,1,1)
            u,v,U,V=rect
            uv[f]=dict(uv=[u,v],uv_size=[U,V],material_instance=mat)
        cubes.append(dict(origin=[x-8,y,z-8],size=[w,h,d],uv=uv))

    ends=('up','down')
    def posts(y,h,w):
        for x in (0,16-w):
            for z in (0,16-w):
                box(x,y,z,w,h,w,skip=ends)

    def four(y,h,a,b,depth,inset,**kwargs):
        # One matching rail on each side.
        for z in (inset,16-inset-depth):
            box(a,y,z,b-a,h,depth,**kwargs)
            box(z,y,a,depth,h,b-a,**kwargs)

    if kind=='item_vacuum':
        box(0,0,0,16,2,16)
        box(0,14,0,16,1,16)
        box(2,15,2,12,1,12,skip=('down',))
        posts(2,12,2)
        box(2,2,2,12,12,12,skip=ends)
        four(12,2,4,12,2,0)
        four(2,2,4,12,2,0)
        for a in (2,12):
            four(4,8,a,a+2,2,0)
        for a in (3,12):
            four(3,1,a,a+1,1,1)
            four(12,1,a,a+1,1,1)

    elif kind=='auto_miner':
        box(0,0,0,16,2,16)
        box(0,12,0,16,3,16)
        box(3,15,3,10,1,10,skip=('down',))
        posts(2,10,2)
        for x in (2,12):
            for z in (2,12):
                box(x,2,z,2,8,2,skip=("down",))
        box(3,10,3,10,2,10,skip=('up',))
        box(4,8,4,8,2,8,skip=('up',))
        box(5,5,5,6,3,6,skip=('up',))
        box(6,3,6,4,2,4,skip=('up',))
        box(7,2,7,2,1,2,skip=ends)
        for a in (0,13):
            for z in (0,13):
                box(a,15,z,3,1,3,skip=('down',))
    else:
        box(0,0,0,16,1,16)
        posts(1,13,2)
        box(0,14,0,16,1,16)
        for z in (0,14):
            box(0,15,z,16,1,2,skip=('down',))
            box(z,15,2,2,1,12,skip=('down','north','south'))
        for x,z,w,d in [(4,5,3,6),(7,4,3,8),(10,6,2,4)]:
            box(x,15,z,w,.5,d,skip=('down',))
        box(2,8,2,12,6,12,skip=('up',))
        four(7,1,2,14,1,0)
        four(8,6,4,12,1,1)
        box(3,1,3,10,7,10,skip=('down',),plain=True)
        four(3,3,3,13,2,1)
        for a in (3,5,7,9,11):
            four(1,2,a,a+1,2,0,cap=(4,13))
    for a,b in combinations(cubes,2):
        axes=zip(a['origin'],a['size'],b['origin'],b['size'])
        assert any(x+w<=y or y+h<=x for x,w,y,h in axes), (kind,a,b)
    return [dict(name='root',pivot=[0,0,0],cubes=cubes)]

def build(kind, paint):
    stem='skygear_'+kind
    project=ROOT/stem
    project.mkdir(exist_ok=True)
    os.chdir(project)
    out=Path('previews')
    out.mkdir(exist_ok=True)
    bones=geometry(kind)
    desc=dict(identifier='geometry.'+stem,texture_width=16,texture_height=16,
              visible_bounds_width=2,visible_bounds_height=2,visible_bounds_offset=[0,.5,0])
    data=(json.dumps({'format_version':'1.12.0','minecraft:geometry':[dict(description=desc,bones=bones)]},indent=2)+'\n').encode()
    for root in (PACK,Path('RP')):
        path=root/'models/blocks'/f'{kind}.geo.json'
        path.parent.mkdir(parents=True,exist_ok=True)
        path.write_bytes(data)
    for tier in range(4):
        suffix=f'_t{tier}' if tier else ''
        label=stem+suffix
        paths={}
        images={'wall':tile(paint(None),tier),'lid':tile(TOPS[kind],tier),'base':tile(bottom(kind),tier)}
        for mat,face in zip(images,['side','up','down']):
            dest=BLOCKS/f'{kind}_{face}{suffix}.png'
            images[mat].save(dest)
            paths[mat]=dest
        frames=[tile(paint(i),tier) for i in range(4)]
        assert len({im.tobytes() for im in frames})==4
        strip=Image.new('RGBA',(16,64))
        for i,im in enumerate(frames):strip.paste(im,(0,16*i))
        strip.save(BLOCKS/f'{kind}_side_on{suffix}.png')
        source(kind,bones,paths,label)
        atlas=Image.new('RGBA',(48,16))
        for i,im in enumerate(images.values()):atlas.paste(im,(16*i,0))
        atlas.resize((576,192),Image.Resampling.NEAREST).save(out/f'{label}-texture.png')
        maps={mat:np.asarray(im) for mat,im in images.items()}
        draw(bones,maps,211,23,468).save(out/f'{label}-3d.png')
        if not tier:
            for view,y,p in [('front',180,0),('back',0,0),('left',90,0),('right',270,0),('top',180,90),('bottom',180,-90)]:
                draw(bones,maps,y,p,288).save(out/f'{label}-{view}.png')
        anim=[draw(bones,dict(maps,wall=np.asarray(im)),211,20,408) for im in frames]
        gif(out,label+'-working',anim,[200]*4)
    print(kind,len(bones[0]['cubes']),'cubes',flush=True)


if __name__=='__main__':
    for kind,paint in zip(KINDS,[vacuum,miner,harvester]):
        build(kind,paint)
