"""Generate four finishes and a four-frame bubbling flask for SkyGear."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import numpy as np
import json, os, sys, shutil, re
os.chdir(Path(__file__).parent)
sys.dont_write_bytecode=True
sys.path.insert(0,'../_skygear')
from preview import draw,source,gif
repo=Path(sys.argv[1] if len(sys.argv)>1 else '../../../SkyGear-upgrades').resolve()
rp=repo/'assets/resourcepack/skygear'
tiles=rp/'textures/blocks'
stem='skygear_essence_extractor'
out=Path('previews')
out.mkdir(exist_ok=True)
trims=['42271d 77402a b45c33 d78349 f4b675','36343b 5d6069 838a90 b0b9ba e3e4d6','693919 9f5a1b da8d22 e1aa41 f8d578','113f50 126976 16a5a9 4abdb7 97e1da']
inks=dict(zip('0123456789abcdefghijklmnopqr',('16161c 27252a 353338 464344 595456 77716b 9c9688 d0c5ac '
'35211c 513123 6b422b 915936 b37a41 e5a659 '
'10252c 173e48 236363 378184 68a499 b1cec0 eef9df '
'0a524c 068775 0bb88b 4ee5a6 b4ffca ffed89 f5783c').split()))
def paint(rows,tier):
    palette={**inks,**dict(zip('ABCDE',trims[tier].split()))}
    assert len(rows)==16 and all(len(r)==16 for r in rows),[(len(r),r) for r in rows if len(r)!=16]
    im=Image.new('RGBA',(16,16))
    im.putdata([tuple(bytes.fromhex(palette[c]))+(255,) for r in rows for c in r])
    return im
front=[
'3445554554555443',
'5E4DDDCBBCCDD4E5',
'3A1222CDDC2221A3',
'2B1eeABCCBAee1B2',
'3C1eeefkjfeee1C3',
'4D1eeefkjfeee1D4',
'3C1eefkjjifee1C3',
'3B1efkjffijfe1B3',
'2B1fkigeegijf1B2',
'3C1fjigggghjf1C3',
'3D1fihhhhhijf1D3',
'3C1efiiiiiife1C3',
'2B112ffffff211B2',
'4E4BCCDDDDCCB4E4',
'3222234444322223',
'1222112222112221']
side=[
'3445554554555443',
'5E4DDDCBBCCDD4E5',
'3A188988998881A3',
'2B19abaaaaab91B2',
'3C1a9BCDDCB9a1C3',
'4D1aC422224Ba1D4',
'3C1aD2B44B2Ca1C3',
'3B1aC2CggC2Ba1B3',
'2B1aB2DhiD2Ba1B2',
'3C1aB2C44C2Ca1C3',
'3D1aB422224Da1D3',
'3C1a9BCCDDB9a1C3',
'2B198989899891B2',
'4E4BCCDDDDCCB4E4',
'3222234444322223',
'1222112222112221']
back=[
'3445554554555443',
'5E4DDDCBBCCDD4E5',
'3A122222222221A3',
'2B1a9aabba9aa1B2',
'3C1a45555554a1C3',
'4D1a30000003a1D4',
'3C1a34444443a1C3',
'3B1a30000003a1B3',
'2B1a34444443a1B2',
'3C1a30000003a1C3',
'3D1a34444443a1D3',
'3C1a21111112a1C3',
'2B198998898991B2',
'4E4BCCDDDDCCB4E4',
'3222234444322223',
'1222112222112221']
up=[
'3445554554555443',
'5E4DDDCBBCCDD4E5',
'3411111111111143',
'4C19aba99aab91C4',
'5D1a9BDEEDB9a1D5',
'4C1aB322223Ba1C4',
'4B19C2fhhf2C91B4',
'5B1aD2hiih2Da1B5',
'4C1aD2hjih2Da1C4',
'4D19C2fhhf2C91D4',
'5D1aB322223Ba1D5',
'4C1a9BCDCCB9a1C4',
'4B19aabba99a91B4',
'3411111111111143',
'5E4DDDCBBCCDD4E5',
'3445554554555443']
down=['1222222222222221','2E4CCCCDDCCCC4E2']+['2419988899889142' if i%3 else '2318822222288132' for i in range(12)]+['2645555555555462','1222222222222221']
def working(frame):
    rows=[list(line) for line in front]
    rows[13][7]=rows[13][8]='q' if frame%2 else 'r'
    return rows
# Keep the full footprint at the lid and base. Recess the four walls.
cubes=[]
def box(x,y,z,w,h,d,skip=(),glass=False):
    uv={}
    for f in ('south','north','east','west','up','down'):
        if f in skip:continue
        if f in ('up','down'):
            u,v,U,V=x,z,w,d
        elif f in ('north','south'):
            u,v,U,V=(16-x-w if f=='south' else x),16-y-h,w,h
        else:
            u,v,U,V=(z if f=='east' else 16-z-d),16-y-h,d,h
        mat={'south':'front','north':'rear','up':'lid','down':'base'}.get(f,'wall')
        if glass and f=="south":mat="liquid"
        if glass and f!='south':
            mat='front'
            u,v,U,V=5,9,1,1
        uv[f]=dict(uv=[u,v],uv_size=[U,V],material_instance=mat)
    cubes.append(dict(origin=[x-8,y,z-8],size=[w,h,d],uv=uv))
box(0,0,0,16,3,16)
box(0,14,0,16,2,16)
box(1,3,1,14,11,14,('up','down'))
for x in (0,14):
    for z in (0,14):
        box(x,3,z,2,11,2,('up','down'))
# Raised stopper, glass neck, shoulder, chamber and lower collar.
for x,y,w,h in [(6,12,4,2),(7,10,2,2),(5,9,6,1),(4,5,8,4),(5,4,6,1),(6,3,4,1)]:
    box(x,y,15,w,h,1,('north',),y in (5,9,4,10))
for x,skip in [(0,'east'),(15,'west')]:
    for z,y,d,h in [(5,11,6,1),(4,5,1,6),(11,5,1,6),(5,4,6,1),(6,6,4,4)]:
        box(x,y,z,1,h,d,(skip,))
box(4,4,0,8,8,1,('south',))
bones=[dict(name='root',pivot=[0,0,0],cubes=cubes)]
desc=dict(identifier='geometry.skygear_laboratory',texture_width=16,texture_height=16,visible_bounds_width=2,visible_bounds_height=2,visible_bounds_offset=[0,.5,0])
geo=Path('RP/models/blocks/laboratory.geo.json')
geo.parent.mkdir(parents=True,exist_ok=True)
geo.write_bytes((json.dumps({'format_version':'1.12.0','minecraft:geometry':[dict(description=desc,bones=bones)]},indent=2)+'\n').encode())
shutil.copyfile(geo,rp/'models/blocks'/geo.name)
atlas=json.loads((rp/'textures/terrain_texture.json').read_bytes())['texture_data']
flips={f['atlas_tile']:f for f in json.loads((rp/'textures/flipbook_textures.json').read_bytes())}
def path(key):return rp/(atlas['skygear_laboratory_'+key]['textures']+'.png')
finishes=[]
for tier in range(4):
    suffix='' if not tier else '_t'+str(tier)
    paths={}
    for mat,face,rows in [('wall','side',side),('front','front',front),('rear','back',back),('lid','up',up),('base','down',down)]:
        file=path(face+suffix)
        assert not any(k.startswith('skygear_lava_generator_') and rp/(e['textures']+'.png')==file for k,e in atlas.items() if isinstance(e['textures'],str))
        paint(rows,tier).save(file)
        paths[mat]=file
    strip=Image.new('RGBA',(16,64))
    for i in range(4):strip.paste(paint(working(i),tier),(0,16*i))
    strip.save(path('front_on'+suffix))
    flip=flips['skygear_laboratory_front_on'+suffix]
    assert flip['ticks_per_frame']==4 and not flip['blend_frames']
    assert rp/(flip['flipbook_texture']+'.png')==path('front_on'+suffix)
    label=stem+suffix
    paths['liquid']=paths['front']
    source('laboratory',bones,paths,label)
    maps={k:np.array(Image.open(v)) for k,v in paths.items()}
    draw(bones,maps).save(out/(label+'-3d.png'))
    for view,y,p in [('front',180,0),('back',0,0),('left',90,0),('right',270,0),('top',180,90),('bottom',180,-90)]:
        draw(bones,maps,y,p,288).save(out/(label+'-'+view+'.png'))
    sheet=Image.new('RGBA',(80,16))
    for i,mat in enumerate(['front','wall','rear','lid','base']):sheet.paste(Image.fromarray(maps[mat]),(i*16,0))
    sheet.resize((800,160),0).save(out/(label+'-texture.png'))
    strip=Image.open(path('front_on'+suffix)).convert('RGBA')
    finishes.append((maps, np.array(strip),label))

# Read the recipe clocks and particle swatches used by this exact server.
go=repo/'content/skygear'
palette=(go/'sgitem/researchessence.go').read_text()
recipes=(go/'machinerecipe/lab.go').read_text()
colors={n.lower():tuple(map(int,[r,g,b])) for n,r,g,b in re.findall(r'Essence(\w+):\s*\{(\d+), (\d+), (\d+), 255\}',palette)}
lengths={n.lower():int(t) for n,t in re.findall(r'Kind: sgitem.Essence(\w+)\}, OutCount: \d+, Ticks: (\d+)',recipes)}
assert colors.keys()==lengths.keys() and len(colors)==5
def liquid(kind,level,phase=None):
    # The south glass faces use the same UV coordinates across all tiers.
    im=Image.new('RGBA',(16,16),(16,37,44,255))
    im.paste(paint(front,0).crop((4,4,12,12)),(4,4))
    rgb=np.array(colors[kind])
    def shade(n):
        return tuple(np.rint(rgb*(1+n) if n<0 else rgb+(255-rgb)*n).astype(int))+(255,)
    top=12-level
    for y in range(top,12):
        lo,hi=(6,9) if y in (6,11) else (5,10)
        for x in range(lo,hi+1):
            tone={lo:.25,hi:-.33,hi-1:-.14}.get(x,0)
            if y==top:tone+=.16
            if y==11 and level>1:tone-=.14
            im.putpixel((x,y),shade(tone))
    if phase is not None:
        im.putpixel((6+phase,top),shade(.74))
        if level>1:
            for x,p in [(7,phase),(9,(phase+2)%4)]:
                y=11-round(p*(level-1)/3)
                im.putpixel((x,y),shade(.68 if p<3 else .9))
    return im
def key(kind,level,active):
    return 'flask_'+kind+'_'+str(level)+('_on' if active else '')
atlas_file=rp/'textures/terrain_texture.json'
flip_file=rp/'textures/flipbook_textures.json'
doc=json.loads(atlas_file.read_bytes())
for kind in colors:
    for level in range(1,7):
        for on in [False,True]:
            name=key(kind,level,on)
            tile='skygear_'+name
            file='textures/blocks/'+name
            doc['texture_data'][tile]={'textures':file}
            if on:
                im=Image.new('RGBA',(16,64))
                for i in range(4):im.paste(liquid(kind,level,i),(0,16*i))
                flips[tile]=dict(atlas_tile=tile,blend_frames=False,flipbook_texture=file,ticks_per_frame=4)
            else:im=liquid(kind,level)
            im.save(rp/(file+'.png'))
def save(file,d):
    file.write_bytes((json.dumps(d,indent=2,ensure_ascii=False)+'\n').encode())
save(atlas_file,doc)
save(flip_file,list(flips.values()))
if 'assets-only' in sys.argv:sys.exit()
font=ImageFont.load_default(size=16)
def sample(tier,kind,level,phase,size):
    maps,heater,_=finishes[tier]
    maps=maps.copy()
    maps['front']=heater[phase*16:(phase+1)*16]
    maps['liquid']=np.array(Image.open(tiles/(key(kind,level,True)+'.png')))[phase*16:(phase+1)*16]
    return draw(bones,maps,yaw=201,pitch=16,size=size)
for tier,(_,_,label) in enumerate(finishes):
    gif(out,label+'-working',[sample(tier,'hunting',5,f,400) for f in range(4)],[200]*4)
for kind,ticks in lengths.items():
    assert ticks%4==0
    frames=[]
    # Sample the actual four-tick strip. Split a hold at any level boundary.
    progress=1
    while progress<=ticks:
        level=(progress*6+ticks-1)//ticks
        phase=((progress-1)//4)%4
        last=min(((progress-1)//4+1)*4,level*ticks//6)
        frame=sample(0,kind,level,phase,420)
        ink=ImageDraw.Draw(frame)
        ink.text((20,12),kind.upper(),font=font,fill='#eeeae2')
        stamp=f'{last*100//ticks}%'
        ink.text((400,12),stamp,font=font,fill='#eeeae2',anchor='ra')
        ink.rectangle((20,36,399,39),fill='#46494d')
        ink.rectangle((20,36,19+round(380*last/ticks),39),fill=colors[kind])
        frames.append((frame,(last-progress+1)*50))
        progress=last+1
    assert sum(d for _,d in frames)==ticks*50
    gif(out,'essence-'+kind,[f for f,_ in frames],[d for _,d in frames])
    ramp=Image.new('RGBA',(6*8,8))
    for i in range(6):
        tile=Image.open(tiles/(key(kind,i+1,False)+'.png'))
        ramp.paste(tile.crop((4,4,12,12)),(8*i,0))
    ramp.resize((576,96),0).save(out/('essence-'+kind+'-levels.png'))
    print(kind,ticks,len(frames))
