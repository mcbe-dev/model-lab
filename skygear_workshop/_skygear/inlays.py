"""Pack facet, tool, gemstone and filigree textures for the hand models."""
from PIL import Image
import math

# Shadow, reflected edge, body, highlight and glint.
STOCK={
'g':'462e21 83532b b78236 dba945 f4db7c',
'G':'69431f 98642a d29b40 ecc45f fff0a9',
's':'191626 333247 606178 969aaa dde6df',
'S':'28283c 505776 809ab3 c5e3e4 fffcef',
'w':'240f19 44202c 834238 b5653b e8ab63',
'W':'381d25 69372d ab5831 d08a44 ffd08c',
'd':'0c0b1a 191521 282739 404052 73768b',
'D':'30253d 533657 795377 aba4a8 f4dec6',
'2':'2d2738 5a5d6d 9096a0 afc6da d5ede5',
'3':'527695 789bb8 aad4df e8f4ea fffadb'}
GEMS={
'cold':'122541 12537d 1199c2 55e6ed befff9',
'ice':'173162 286db1 49b9dc a4f9ff fffef4',
'red':'3b1129 761931 c73449 ff6860 ffd8ac',
'violet':'210f41 46206e 8646cb df81f8 ffd9ff',
'green':'082f38 00644e 14ab68 5ef598 eaffb5',
'blue':'14143d 2e327d 365fcb 63b7ff b2faff',
'fire':'58172c b8321f fd7419 ffca36 fffbc7',
'silver':'26334c 486987 77a4b2 c0e9df fffce1',
'gold':'78401d b4701b e7a52a ffde62 fffff1'}
PAIRS=[('cold','red'),('red','gold'),('fire','red'),('blue','gold'),
       ('ice','silver'),('red','green'),('silver','cold'),('red','blue'),
       ('violet','gold'),('cold','green'),('green','red'),('green','violet'),('violet','green')]

def coating(key,c,part,face,x,y,w,h,n):
    u=(x+.5)/w
    v=(y+.5)/h
    edge=min(x,w-1-x,y,h-1-y)
    horizontal=w>=h
    along,across=(x,y) if horizontal else (y,x)
    side=face in ('east','west')
    if c in 'gGsS23':
        # One broad reflection, leaving the middle of a metal surface quiet.
        b=2
        if u<.26 or v<.22:b=3
        if v>.78 or u>.85:b=1
        if c=='3':b=3+int(u+v<.65)
        if c in 'sS' and u+v<.4:b=4
        if part=='chain':b=2 if c=='g' else 3
        if part=='edge' and not side:b=2+int(u<.55)+int(.21<v<.38)
        if key=='frost_boomerang':b=3
        if key=='lightning_staff' and c=='G':
            b=4 if x==0 else 3 if y==0 or x+y==3 else 1 if x==w-1 else 2
        if key=='hourglass_charm' and c=='G' and horizontal and h>=3:
            b=1 if v>.75 else 3 if v<.25 else 2
    elif c in 'wWdD':
        b=[1,2,2,2,3,2,2][(across+along//5+n)%7]
        if w>=4 and x in (0,w-1):b=1
        if w>=4 and x==1:b=3
        if h>=7 and w<=h and part in ('grip','shaft'):
            b=[0,3,2,2,1][(y+x//3)%5]
        if part=='stock' and edge==0:b=1
    else:
        # Chunky stepped facets, a cool base and one small glint.
        b=2+int(u+.8*v<.8)-int(u+v>1.31)
        if u-v>.33:b+=1
        if v-u>.55:b-=1
        if (x+y)==(w+h)//3 and y<=h//2:b+=1
        if min(w,h)>4 and edge==0:b=1 if x>0 and y>0 else 3
        if c in 'AB':b+=1
        if key=='magnifier' and part=='lens':
            b=3 if x+y in (5,6,15) else 2 if x+y<15 else 1
            if x==0 or y==0:b=1
        if key=='spin_blade' and part=='edge':
            b=1 if x==0 or x==w-1 else 2 if x<w//2 else 3
            if c=='A':b=3 if v<.68 else 2
            if .22<v<.35 and u<.7:b+=1
        if key=='frost_boomerang':
            b=(1 if u>.70 else 3 if u<.23 else 2) if w>=h else (1 if v<.35 else 3 if v>.75 else 2)
            if not side and n in (1,9) and .23<u<.6 and .3<v<.6:b=4
        if key=='flame_ring' and c in 'aA':
            b=1+int(2*v)+int(u+v>.95)+int(u>.65 and v>.25) if not side else 1+int(2*v)
            if x==0:b-=1
        if key=='life_charm' and c=='a':
            b=1 if x==0 else 2 if u<.7 else 3
            if x==w-1:b=1
            if n%3==1 and x in (2,3) and y==0:b=4
        if key=='hourglass_charm':
            if c=='a':b=3 if x<2 or x==w-2 else 2 if u<.55 else 1
            if c=='B':b=3 if (x+y+n*2)%7<2 else 2 if x>1 else 1
        if key=='fairy_board' and w>=12 and h>=15:
            b=1+int(x+y<w+3)
            if (x in (4,w-5) and y%5==2) or (x in (w//2,w//2-1) and 3<y<9):b=3
            if edge==0:b=0
            if edge==1 or (x in (3,w-4) and y in (3,h-4)):b=3
            if (x+y)%14==0 and edge>3:b+=1
        if key=='wind_boots' and w>6 and h>6:
            b=1 if edge==0 else 2 if y%5 else 3
            if x<3:b+=1
        if key=='dimension_stone':
            b=[1,2,3,2,1][int(u*5)]
            if w>12 and u<.38 and v<.55:b+=1
            if y==h-1:b-=1
    if face=='down':b-=1
    if face=='up' and edge>0:b+=1
    if side and b>1:b-=1
    return min(4,max(0,b))

def unwrap(key,index,bones):
    palette=STOCK.copy()
    for chars,ramp in zip(('aA0','bB1'),PAIRS[index]):
        for c in chars:palette[c]=GEMS[ramp]
    colors={c:[tuple(bytes.fromhex(x))+(255,) for x in v.split()] for c,v in palette.items()}
    # Opposing faces of equal size share an island only within the same material and part.
    islands={}
    for bone in bones:
        for n,cube in enumerate(bone['cubes']):
            c=cube.pop('pigment')
            w,h,d=cube['size']
            for face,uv in cube['uv'].items():
                a,b=(w,h) if face in ('north','south') else (d,h) if face in ('east','west') else (w,d)
                group={'north':'south','west':'east','down':'up'}.get(face,face)
                islands.setdefault((bone['name'],c,group,a,b),[]).append((n,face,uv))
    def layout(density):
        chunks=[]
        for spec in islands:
            a,b=spec[-2:]
            w,h=[max(2,round(v*density)) for v in (a,b)]
            chunks.append((w,h,spec))
        skyline=[0]*64
        packed=[]
        for w,h,spec in sorted(chunks,key=lambda v:(-v[1],-v[0])):
            top,left=min((max(skyline[x:x+w]),x) for x in range(65-w))
            if top+h>64:return None
            skyline[left:left+w]=[top+h]*w
            packed.append((left,top,w,h,spec))
        return packed
    for density in (2,1.75,1.5):
        packed=layout(density)
        if packed:break
    assert packed,key
    tex=Image.new('RGBA',(64,64),(22,17,32,255))
    for left,top,w,h,spec in packed:
        part,c,group,_,_=spec
        n=islands[spec][0][0]
        for x in range(w):
            for y in range(h):
                v=coating(key,c,part,group,x,y,w,h,n)
                tex.putpixel((left+x,top+y),colors[c][v])
        for _,face,uv in islands[spec]:
            uv.update(uv=[left,top],uv_size=[w,h])
    return tex
