"""SkyGear workshop. Run with a SkyGear checkout path, or use the sibling worktree."""
from pathlib import Path
from itertools import combinations
import json, math, os, sys
import numpy as np
from PIL import Image
sys.dont_write_bytecode = True
from preview import draw, source, gif
from finish import finish

ETC = Path(__file__).resolve().parents[1]
RP = (Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ETC.parents[1]/'SkyGear-upgrades')/'assets/resourcepack/skygear'
TILES = RP/'textures/blocks'
KINDS = 'crusher ore_washer auto_crafter tree_feller generator lava_generator hydro_generator solar_generator energy_cell tinker_table relic_table mob_simulator essence_collector fluid_tank'.split()
crusher,washer,crafter,feller,burner,lava,hydro,solar,cell,bench,altar,sim,collector,tank = KINDS
FRONT = {crusher,washer,crafter,sim}
STATIC = {bench,altar,collector,tank}
TRIMS = ['543427 854d31 aa6942 cf925e efbb7e','32353f 555968 888d96 c2c8c8 f2f4e4',
         '76431e a65e17 e59b20 ffc747 fff8a7','0c3d4a 086876 149da4 47ded1 b0fff6']
# The accents form five-step ramps. Uppercase A-E always denote tier material.
PAL = {}
for keys,values in [
 ('0123456789','171719 252529 343437 484849 5c5b59 747371 92918a b8b9b2 d4d6cc f9f4da'),
 ('abcde','432c1d 654528 976437 b77f43 dba760'),('fghij','65211f b4341c ee641a ffb426 fff491'),
 ('klmno','0d263b 15496a 1c80aa 49c7dc b1fcf3'),('pqrst','102b28 185447 268564 61cd7a c7f984'),
 ('uvwxy','241937 47306b 7441a7 b068da f7b0ff'),('FGHIJ','141931 21345d 345399 588be0 b0d6ff'),
 ('KLMNO','452035 8e2546 c73652 fb6574 ffc6a8'),('PQRST','453321 8c5924 ce8b34 fac251 fff09b'),
 ('UVWXY','1b3133 426264 6b9b98 a3d7c6 e0fff2')]:
    PAL.update(zip(keys,values.split()))

def save(path,data):
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_bytes((json.dumps(data,indent=2)+'\n').encode())

class Tile:
    def __init__(self,c='1'):
        self.rows=[[c]*16 for _ in range(16)]

    def dot(self,x,y,c):
        assert 0<=x<16 and 0<=y<16
        self.rows[y][x]=c

    def fill(self,x,y,w,h,c):
        for j in range(y,y+h):
            for i in range(x,x+w):
                self.dot(i,j,c[(i-x)%len(c)])
        return self

    def stamp(self,x,y,*rows):
        for j,row in enumerate(rows):
            for i,c in enumerate(row):
                if c!='.':self.dot(x+i,y+j,c)
        return self

    def panel(self,x,y,w,h,colors):
        hi,lo,body=colors
        return self.fill(x,y,w,h,lo).fill(x,y,w,1,hi).fill(x,y+1,1,h-2,hi).fill(x+1,y+1,w-2,h-2,body)

def disk(t,cx,cy,r,ramp):
    for y in range(16):
        for x in range(16):
            d=math.hypot(x-cx,y-cy)
            if d<r:t.dot(x,y,ramp[int(d*len(ramp)/r)])
    return t

def chassis(wood=False):
    t=Tile()
    for y,c in enumerate(['dcddeddd','CCDDCCDC','ba','cdcccb','bc','ccbcc','dc','cb','bc','bc','cd','ccbcc','ba','CBC','bbb','aaa'] if wood else
                        ['46565545','CDCCDDCC','221','344333','223','332','4343','223','232','334','3233','322','121','CBCC','343','122']):
        t.fill(0,y,16,1,c)
    for x in [0,14]:
        t.fill(x,2,2,11,'bc' if wood else '24')
        for y in (1,12):
            t.fill(x,y,2,2,'CD').fill(x,y+1,2,1,'BA').dot(x+1,y,'E')
    return t

def tiles(k,tier,frame=None):
    on=frame is not None
    f=frame or 0
    wood=k in (crafter,bench,feller)
    wall=chassis(wood)
    front=chassis(wood) if k in FRONT else wall
    lid=Tile().panel(0,0,16,16,'dac' if wood else '524').panel(1,1,14,14,'DBC').panel(2,2,12,12,'bac' if wood else '213')
    base=Tile().panel(0,0,16,16,'423').panel(2,2,12,12,'312').panel(4,4,8,8,'CB1')
    # Distinct service plates, visible from below.
    n=KINDS.index(k)
    for j in range(4):
        base.fill(5+j//2*3,5+j%2*3,2,2,'5' if n&(1<<j) else '3')
    for x in (1,14):
        for y in (1,14):lid.dot(x,y,'E')
    if k in FRONT:
        rear=chassis(wood)
        rear.panel(3,3,10,10,'412').panel(5,5,6,6,'DB1')
        for y in (5,7,9):
            rear.fill(6,y,4,1,{crusher:'64',washer:'ml',crafter:'ed',sim:'wv'}[k])
        wall.panel(3,3,10,10,'514' if not wood else 'dac')
        for y in (5,8,10):wall.fill(4,y,8,1,'22121122' if not wood else 'bbab')
        for x in (3,12):wall.fill(x,4,1,8,{crusher:'5',washer:'m',crafter:'C',sim:'w'}[k])
    if k==crusher:
        lid.panel(3,3,10,10,'210')
        for x in (4,9):
            for y in range(4,12):
                lid.fill(x,y,3,1,'475' if y%3 else '243')
        front.fill(2,3,12,3,'211').fill(2,6,12,6,'0').fill(3,12,10,1,'1221')
        for x in range(3,13):
            front.dot(x,3,'1SS1'[x%4])
            front.dot(x,4,'1RR1'[(x+1)%4])
        for x,d in [(3,1),(8,-1)]:
            for y in range(6,11):
                for i in range(5):
                    j=(y+f*d+i//2)%4
                    front.dot(x+i,y,['67786','44554','12221','34443'][j][i])
        front.fill(4,13,8,1,'CDDCCDDC')
    if k==washer:
        lid.panel(3,3,10,10,'754').panel(4,4,8,8,'kml')
        lid.stamp(5,5,'mnoomm','mnmmml','lmmnnm','lmnnml','mnmmml','onlmno')
        front.panel(2,2,12,12,'624')
        disk(front,7.5,7.5,6,'kkkkk275')
        for y in range(3,13):
            for x in range(3,13):
                if math.hypot(x-7.5,y-7.5)<4.65:
                    a=(x+2*f)%8
                    c='k' if y<7 else 'lmml'[y%4]
                    if y==7+(a<3):c='o' if a in (2,4) else 'n'
                    if (x-f*2+y*3)%9==0 and y>=9:c='n'
                    if (x,y) in ((5,6),(6,5),(7,5)):c='W'
                    front.dot(x,y,c)
        for x in (2,13):
            front.fill(x,4,1,8,'C')
    if k==crafter:
        lid.panel(2,2,12,12,'daP')
        front.panel(3,3,10,10,'da1')
        for j in range(3):
            for i in range(3):
                lid.fill(3+4*i,3+4*j,3,3,'ec' if (i+j)%2 else 'd')
                front.fill(4+3*i,4+3*j,2,2,'tj' if on and (i+j)%4==f else ['ed','cc','dc'][(i+j)%3])
        front.fill(5,13,6,1,'CDDDDC')
    if k==feller:
        lid.panel(2,2,12,12,'cbd').panel(4,4,8,8,'dcb').panel(5,5,6,6,'cbe').panel(7,7,2,2,'bcf')
        front.fill(2,2,12,11,'abbbc')
        disk(front,7.5,7.5,6,'DC234565')
        for y in range(2,14):
            for x in range(2,14):
                r=math.hypot(x-7.5,y-7.5)
                a=math.atan2(y-7.5,x-7.5)*4/math.pi-f/4
                if 2<=r<5.85:front.dot(x,y,('3487' if r<4.6 else '1176')[int((a%1)*4)])
    if k==burner:
        lid.panel(3,3,10,10,'413')
        for x in (4,6,8,10):lid.fill(x,4,1,8,'0')
        front.panel(2,3,12,10,'523').panel(3,4,10,8,'210')
        for x in range(4,12):
            h=[3,5,4,6,3,5,6,4][(x+f*2)%8] if on else 1
            for j in range(h):
                front.dot(x,10-j,'jihgff'[min(5,j+int((x+f)%3==0))] if on else '1f2'[x%3])
        front.fill(3,11,10,1,'635').fill(4,13,8,1,'1212')
    if k==lava:
        lid.panel(3,3,10,10,'433').panel(4,4,8,8,'BCA').panel(5,5,6,6,'200')
        lid.stamp(5,5,'ffhigg','ghiiih','fghhig','ihgfgh','hgfihh','fhhigf')
        front.fill(2,2,12,11,'121').fill(4,3,8,9,'431')
        for x in range(5,11):
            for y in range(3,12):
                a=(y-f+(x%3)*2+x//2)%4
                front.dot(x,y,('hiig' if x in (6,9) else 'ghif')[a] if on else 'gffh'[a])
        front.fill(3,3,1,9,'C').fill(12,3,1,9,'C').fill(2,8,12,1,'4322')
    if k==hydro:
        lid.panel(2,2,12,12,'654').panel(3,3,10,10,'1kl')
        for y in range(4,12):
            lid.fill(4,y,8,1,'mmnmlmlm' if y%3 else 'nnolmnln')
        front.fill(2,2,12,12,'k')
        for y in range(2,14):
            for x in range(2,14):
                r=math.hypot(x-7.5,y-7.5)
                a=math.atan2(y-7.5,x-7.5)*3/math.pi-f/4
                c='knmllm'[(x+y+f)%6] if y>8 else 'l'
                if r<1.6:c='E' if y<8 else 'C'
                elif r<6.4:
                    if r>5:c='b' if r>5.8 else 'd'
                    elif a%1<.33:c='e' if a%1<.18 else 'c'
                front.dot(x,y,c)
    if k==solar:
        lid.fill(1,1,14,14,'F')
        for i in (1,6,11):
            for j in (1,6,11):
                lid.fill(i,j,4,4,'GHHG').fill(i,j,4,1,'HIIH')
                lid.dot(i+1,j+1,'I')
        for i in (0,15):
            for j in (0,15):lid.dot(i,j,'E')
            lid.fill(6,i,4,1,'CDDC')
        front.fill(0,0,16,2,'4554').fill(0,1,16,1,'DCCCB')
        front.fill(2,3,12,8,'213').panel(4,7,8,6,'423')
        for i in range(4):
            front.fill(4+2*i,11,2,1,'ij' if on and f==i else 'hC' if on else 'AB')
        front.fill(6,8,4,2,'IGGH')
    if k==cell:
        lid.panel(3,3,10,10,'523')
        lid.stamp(5,4,'...SS.','..ST..','.ST...','STTTTS','SSSST.','..TS..','.TS...','SS....')
        front.panel(3,2,10,11,'512')
        for x in (4,7,10):
            front.fill(x,3,2,9,'sr').fill(x,3,2,1,'76').fill(x,11,2,1,'35')
            for y in [5,8]:front.fill(x,y,2,1,'qp')
    if k==bench:
        lid.fill(2,2,12,12,'bcdcc').panel(3,3,10,10,'baP')
        lid.stamp(4,4,'..4675..','45677654','34566543','...45...','..3454..','..2332..','........','bbbdeebb')
        lid.fill(3,4,9,6,'cbc').fill(4,5,7,4,'5566765').fill(3,5,1,3,'5')
        lid.fill(12,3,1,7,'e').fill(11,10,4,2,'4654')
        front.panel(2,2,12,11,'bad').fill(0,5,2,1,'45').fill(0,6,1,1,'6')
        for y in (3,8):
            front.panel(3,y,10,4,'cbe').fill(6,y+1,4,2,'BCDC')
        front.fill(2,12,12,1,'abbb')
    if k==altar:
        lid.fill(2,2,12,12,'uvu').panel(3,3,10,10,'QPv')
        disk(lid,7.5,7.5,5,'ywxvQu')
        lid.stamp(6,6,'.yy.','y99y','y99y','.yy.')
        front.fill(0,2,16,11,'uvvu')
        front.fill(2,4,12,8,'vuu').stamp(4,4,'...SS...','..QxxR..','.QxyyxR.','Rxy99yxR','Qwx99ywQ','.QwxxwQ.','..QwwQ..','...RR...')
        for x in (1,13):front.fill(x,2,2,11,'RQ')
        front.fill(0,2,16,1,'SRR').fill(0,12,16,1,'RQQ')
    if k==sim:
        lid.panel(3,3,10,10,'vuw')
        for i in (4,7,10):lid.fill(i,3,1,10,'2').fill(3,i,10,1,'1')
        front.fill(2,2,12,12,'uuv').stamp(4,4,'..wwww..','.wxxxxy.','wyyyyyyx','xyuuyuux','wxuuxuuw','vwwxxwwv','..xwxw..','..wvwv..')
        for x in (2,13):front.fill(x,3,1,10,'3' if x in (4,11) else '5')
        if on:
            for x in [3,5,8,10,12]:
                front.dot(x,12-((f*2+x)%10),'y')
            for x in (6,9):front.dot(x,7,'9xyx'[f])
    if k==collector:
        lid.panel(3,3,10,10,'KLu')
        disk(lid,7.5,7.5,4,'OxLMu')
        front.fill(2,3,12,10,'uvvu')
        front.stamp(4,3,'...xx...','..x99y..','.x9OOyx.','wxyNNyxw','vxNMMLxv','.wMLLxw.','..wLLw..','...ww...','..SRRS..','..RQQR..')
        for x in (2,12):front.fill(x,3,2,10,'V2')
    if k==tank:
        lid.panel(3,3,10,10,'614').panel(5,5,6,6,'DC3').panel(6,6,4,4,'120')
        front.panel(2,2,12,12,'62U').fill(3,3,10,10,'UVUUU')
        front.stamp(3,3,'XYWVUUUVWX','YWVUUUUVVW','WVUUUUUVWX','VUUUUUUVVW','UUUUUUUVVW','UUUUUUVVWX','UUUUUVVVVW','UUUUVVVVWX','UUUVVVVVVW','UUVVVVVVWX')
        for y in (3,5,7,9,11):front.fill(3,y,2 if y%4==3 else 1,1,'8')
    result=dict(wall=wall,lid=lid,base=base)
    if k in FRONT:result.update(front=front,rear=rear)
    colors={**PAL,**dict(zip("ABCDE",TRIMS[tier].split()))}
    return {slot:finish(k,slot,t.rows,colors,f,on) for slot,t in result.items()}


def model(k):
    pieces=[]
    def box(x,y,z,w,h,d,*,swatch=None,cap=None,shift=None,metal=False):
        assert all(0<=a<a+b<=16 for a,b in zip((x,y,z),(w,h,d)))
        uv={}
        for face in ('up','down','north','east','south','west'):
            mat={'up':'lid','down':'base'}.get(face,'wall')
            if face in ('up','down'):rect=x,z,w,d
            elif face in ('north','south'):
                rect=(16-x-w if face=='south' else x),16-y-h,w,h
                if k in FRONT:mat='front' if face=='south' else 'rear'
            else:rect=(z if face=='east' else 16-z-d),16-y-h,d,h
            if k==bench and face in ('east','west','north') and y==3 and h==9:
                mat,rect='base',(3,3,10,9)
            if k in (feller,hydro,sim,crusher,washer,crafter) and y>=2 and y+h<=14 and (w<=2 or d<=2):
                if face=='up' or (d<=2 and w>d and face in ('east','west')) or (w<=2 and d>w and face in ('north','south')):
                    mat,rect='base',(0,0,1,1)
            if metal and face=='up':mat,rect='base',(x,z,w,d)
            if swatch and face not in ('up','down'):
                mat,rect='wall',(*swatch,1,1)
            if cap and face=='up':mat,rect='lid',(*cap,1,1)
            if shift and face=='south':rect=shift
            u,v,W,H=rect
            uv[face]=dict(uv=[u,v],uv_size=[W,H],material_instance=mat)
        pieces.append(dict(origin=[x-8,y,z-8],size=[w,h,d],uv=uv))

    def plate(y,h,a=0,**kw):box(a,y,a,16-2*a,h,16-2*a,**kw)
    def posts(y,h,w=2,a=0,**kw):
        for x in (a,16-a-w):
            for z in (a,16-a-w):box(x,y,z,w,h,w,**kw)
    def four(y,h,a,b,at=0,d=1,**kw):
        assert a>=at+d and b<=16-at-d
        for z in (at,16-at-d):
            box(a,y,z,b-a,h,d,**kw)
            box(z,y,a,d,h,b-a,**kw)
    def rim(y,h,w):
        for z in (0,16-w):
            box(0,y,z,16,h,w)
            box(z,y,w,w,h,16-2*w)
    def frame(top=14,bottom=2):
        plate(0,bottom)
        posts(bottom,top-bottom)
        plate(bottom,top-bottom,2)
    if k==crusher:
        plate(0,3)
        posts(3,10)
        plate(3,10,2)
        four(10,3,2,14,0,2)
        for x in (3,8):
            box(x,5,14,5,5,1)
            box(x+1,6,15,3,3,1)
        box(2,3,14,12,1,2)
        rim(13,3,3)
        for x in (4,9):
            box(x,13,3,3,2,10)
    elif k==washer:
        frame()
        plate(14,1)
        rim(15,1,3)
        box(3,4,14,10,8,1)
        for y in (4,11):
            for x in (3,12):box(x,y,15,1,1,1)
        for y in (3,12):
            box(4,y,14,8,1,2)
        for x in (2,13):box(x,4,14,1,8,2)
        for z in (4,10):box(0,3,z,2,10,2)
    elif k==crafter:
        frame(13)
        plate(13,2)
        plate(15,1,2)
        for i in range(3):
            for j in range(3):box(4+3*i,4+3*j,14,2,2,1)
        box(6,6,15,4,4,1)
        box(2,2,14,12,1,2)
        for x in (0,14):
            box(x,4,4,2,8,8)
    elif k==feller:
        frame()
        plate(14,1)
        plate(15,1,2)
        four(4,8,3,13,1,1)
        four(7,2,7,9,0,1,cap=(5,5))
        for y in (2,12):four(y,2,5,11,1,1)
    elif k==burner:
        frame(13,3)
        plate(13,2)
        plate(15,1,3)
        four(3,2,2,14,0,2)
        four(11,2,2,14,0,2)
        for a in (3,11):four(5,6,a,a+2,1,1)
        for a in (6,9):four(5,6,a,a+1,0,1,swatch=(0,6),cap=(0,0))
    elif k==lava:
        plate(0,3)
        posts(3,10,3)
        plate(3,10,3)
        for a in (3,11):four(3,10,a,a+2,1,2)
        four(7,1,5,11,1,2)
        plate(13,2)
        plate(15,1,2)
    elif k==hydro:
        frame()
        rim(14,2,3)
        plate(14,1,3)
        four(3,10,3,13,1,1)
        four(7,2,7,9,0,1)
        for a in (2,13):four(5,6,a,a+1,1,1)
        for y in (2,13):four(y,1,5,11,1,1)
    elif k==solar:
        plate(0,2,metal=True)
        plate(2,6,3,metal=True)
        four(4,4,4,12,2,1,metal=True)
        plate(8,5,6)
        posts(8,5,1,3)
        plate(13,1,2)
        plate(14,2)
    elif k==cell:
        plate(0,3)
        plate(3,10,3)
        posts(3,10,3)
        for a in (4,7,10):four(3,10,a,a+2,1,2)
        plate(13,2)
        plate(15,1,2)
    elif k==bench:
        frame(12)
        four(3,9,3,13,1,1)
        for y in (5,10):box(6,y,15,4,1,1)
        plate(12,1)
        box(4,13,5,6,1,4,swatch=(0,5),metal=True)
        box(6,14,6,3,1,2,swatch=(1,5),metal=True)
        box(4,15,5,7,1,4,swatch=(0,5))
        box(3,15,5,1,1,3,swatch=(0,6))
        box(2,15,6,1,1,1,swatch=(0,5),cap=(7,5))
        box(12,13,3,1,1,7)
        box(11,13,10,4,2,2,swatch=(0,5))
    elif k==altar:
        plate(0,2)
        plate(2,1,1)
        plate(3,9,3)
        four(4,7,4,12,2,1)
        posts(3,9,2,1)
        plate(12,2)
        plate(14,1,2)
        posts(14,2,2)
        plate(15,1,5)
    elif k==sim:
        frame()
        plate(14,2)
        for a in (3,12):four(2,12,a,a+1,1,1,swatch=(0,4),cap=(0,0))
        for x in (4,11):
            box(x,3,0,1,10,1,swatch=(0,4),cap=(0,0))
        four(2,1,2,14,0,1)
        four(13,1,2,14,0,1)
    elif k==collector:
        plate(0,3)
        plate(3,2,4)
        for a,y,h in [(6,5,1),(5,6,1),(4,7,3),(5,10,1),(6,11,1)]:
            plate(y,h,a)
        posts(3,10,2,2)
        plate(13,2,1)
        plate(15,1,4)
    elif k==tank:
        plate(0,2)
        plate(2,11,2)
        posts(2,11)
        four(2,1,2,14,1,1)
        four(12,1,2,14,1,1)
        plate(13,2)
        plate(15,1,4)
    assert pieces
    for a,b in combinations(pieces,2):
        assert any(x+w<=y or y+h<=x for x,w,y,h in zip(a['origin'],a['size'],b['origin'],b['size'])),(k,a,b)
    return [dict(name='root',pivot=[0,0,0],cubes=pieces)]


def views(out,label,bones,maps,size=400,item=False):
    draw(bones,maps,208 if not item else 156,24 if not item else 15,size).save(out/f'{label}-3d.png')
    for face,y,p in [('front',180,0),('back',0,0),('left',90,0),('right',270,0),('top',180,90),('bottom',180,-90)]:
        draw(bones,maps,y,p,256).save(out/f'{label}-{face}.png')


def build(k):
    bones=model(k)
    stem='skygear_'+k
    folder=ETC/stem
    out=folder/'previews'
    out.mkdir(parents=True,exist_ok=True)
    os.chdir(folder)
    geo=dict(description=dict(identifier='geometry.'+stem,texture_width=16,texture_height=16,visible_bounds_width=2,
             visible_bounds_height=2,visible_bounds_offset=[0,.5,0]),bones=bones)
    for dest in (RP,Path('RP')):
        save(dest/f'models/blocks/{k}.geo.json',{'format_version':'1.12.0','minecraft:geometry':[geo]})
    for tier in range(1 if k in STATIC else 4):
        suffix=f'_t{tier}' if tier else ''
        label=stem+suffix
        images=tiles(k,tier)
        paths={}
        for mat,im in images.items():
            face=dict(wall='side',front='front',rear='back',lid='up',base='down')[mat]
            paths[mat]=TILES/f'{k}_{face}{suffix}.png'
            im.save(paths[mat])
        source(k,bones,paths,label)
        atlas=Image.new('RGBA',(32*len(paths),32))
        for i,im in enumerate(images.values()):atlas.paste(im,(32*i,0))
        atlas.resize((192*len(paths),192),Image.Resampling.NEAREST).save(out/f'{label}-texture.png')
        maps={s:np.asarray(im) for s,im in images.items()}
        if tier:draw(bones,maps,208,24,400).save(out/f'{label}-3d.png')
        else:views(out,label,bones,maps)
        if k not in STATIC|{cell}:
            key,face=('front','front') if k in FRONT else ('wall','side')
            strip=Image.new('RGBA',(32,128))
            frames=[]
            for f in range(4):
                im=tiles(k,tier,f)[key]
                strip.paste(im,(0,32*f))
                frames.append(draw(bones,{**maps,key:np.asarray(im)},202,19,360))
            strip.save(TILES/f'{k}_{face}_on{suffix}.png')
            gif(out,label+'-working',frames,[200]*4)
    print(k,len(bones[0]['cubes']),flush=True)

if __name__=='__main__':
    for k in KINDS:build(k)
