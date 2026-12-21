"""Pixel finishes for SkyGear workshop machinery, 32 texels per face."""
from PIL import Image

# The second pixel in a pair is for a seam, chamfer or specular line.
def finish(k,slot,grid,pal,f,on):
    wood=k in ('auto_crafter','tinker_table','tree_feller')
    top=slot=='lid'
    front=slot=='front' or slot=='wall' and k not in ('crusher','ore_washer','auto_crafter','mob_simulator')
    tint=dict(crusher='S',ore_washer='n',auto_crafter='t',tree_feller='e',generator='i',
              lava_generator='h',hydro_generator='n',solar_generator='I',energy_cell='s',
              tinker_table='e',relic_table='x',mob_simulator='x',essence_collector='N',fluid_tank='X')[k]
    rgb={c:tuple(bytes.fromhex(v)) for c,v in pal.items()}
    def pixel(x,y,c):
        assert 0<=x<32 and 0<=y<32,(k,x,y)
        im.putpixel((x,y),rgb[c]+(255,))
    def tile(x,y,c):
        stripe(2*x,2*y,2,2,c)
    def stripe(x,y,w,h,pattern):
        for j in range(y,y+h):
            for i in range(w):pixel(x+i,j,pattern[i%len(pattern)])
    def art(x,y,*lines):
        for j,line in enumerate(lines):
            for i,c in enumerate(line):
                if c!='.':pixel(x+i,y+j,c)
    def rivet(x,y):
        stripe(x,y,2,2,'6' if wood else '5')
    def edge(x,y,w,h,cols):
        a,b,c,d=cols
        stripe(x,y,w,h,d)
        stripe(x,y,w-1,h-1,c)
        stripe(x,y,w-1,1,a)
        stripe(x,y+1,1,h-2,b)
    im=Image.new('RGBA',(32,32))
    for y,row in enumerate(grid):
        for x,c in enumerate(row):tile(x,y,c)
    mystic=k in ('relic_table','essence_collector','mob_simulator')
    if slot=='base':
        # Each underside belongs to the drive above it.
        rail='cb' if wood else 'uv' if mystic else '43'
        stripe(0,0,32,32,rail[1])
        for j in (1,14):
            for i in range(1,15):
                tile(i,j,rail[0])
                tile(j,i,rail[0])
        for x in (1,12):
            for y in (1,12):
                stripe(2*x,2*y,6,6,'B')
                stripe(2*x,2*y,4,4,'C')
                tile(x+1,y+1,'D')
        if wood:
            for y in range(4,12):
                for x in range(2,14):tile(x,y,('ccbcccdb','cdbcccdd','bbabbabb')[y%3][(x+y//3)%8])
            for x in {'tree_feller':[4,11],'tinker_table':[6,9],'auto_crafter':[3,7,12]}[k]:
                stripe(x*2,6,2,20,'a')
        elif mystic:
            jewel={'relic_table':'x','mob_simulator':'v','essence_collector':'M'}[k]
            for y in range(2,14):
                for x in range(2,14):
                    r=abs(x-7.5)+abs(y-7.5)
                    if r==5:tile(x,y,'Q' if k=='relic_table' else 'V')
                    if r<=2:tile(x,y,jewel)
        elif k in ('ore_washer','hydro_generator','lava_generator','fluid_tank'):
            for a,c in [(3,'2'),(4,'5'),(5,'3'),(6,'1')]:
                stripe(a*2,a*2,32-4*a,32-4*a,c)
            for x in (3,12):
                stripe(2*x,14,2,4,{'ore_washer':'m','hydro_generator':'b','lava_generator':'f','fluid_tank':'V'}[k])
        else:
            for y in {'energy_cell':[4,7,10],'generator':[5,8,11],'solar_generator':[6,9],'crusher':[4,6,8,10]}[k]:
                stripe(8,2*y,16,2,'1')
                stripe(8,2*y+2,16,2,'4')
        return im
    if top:
        for x in (1,13):
            for y in (1,13):
                stripe(2*x,2*y,4,4,'Q' if mystic else 'C')
                tile(x,y,'S' if mystic else 'D')
        if k=='solar_generator':
            for x in range(1,15):
                for y in range(1,15):
                    if x in (5,10) or y in (5,10):c='F'
                    else:c='I' if x+y in (10,11) else 'G' if x+y>18 else 'H'
                    tile(x,y,c)
        elif k=='tree_feller':
            art(9,8,'...bbbbbbbb...','..beeedccceb..','.bedddddddcb..','.edbbbbbbbdc..',
                '.cbdedeeebccb.','.cbebbbcbedcb.','.dbdbeebccdcb.','.dbebcdbcdcbb.',
                '.dbebbdbedcb..','.dbedddeddcb..','.cbbbbbbddcb..','..dcdddeeedb..','...bbbbbbbb...')
            art(19,2,'...ba','..ab.','.ab..','ab...')
        elif k=='auto_crafter':
            for x in (6,14,22):
                for y in (6,14,22):
                    edge(x,y,6,6,'edcb')
                    art(x+1,y+1,'ddec','dcdd','ccdc','ddcc')
            for x in (4,26):stripe(x,5,1,22,'P')
        elif k=='crusher':
            for x in (8,18):
                for y in range(8,24,4):
                    stripe(x,y,6,1,'455543')
                    stripe(x,y+1,6,1,'678874')
                    stripe(x,y+2,6,1,'345543')
                    stripe(x,y+3,6,1,'122211')
        elif k in ('ore_washer','hydro_generator'):
            for y,row in enumerate(['llllmmll','lmnmmmmm','nnmmllll','mmlmmmml','lllmmnnn','mmmnnmmm','lnmmlmll','llllllll'],4):
                for x,c in enumerate(row,4):tile(x,y,c)
        elif k=='tinker_table':
            edge(8,10,14,8,'8763')
            art(9,11,'778887666755','666677655555','565566655544','554555654444','445556655544','433444455433')
            stripe(24,6,2,14,'eb')
            edge(22,20,8,4,'8753')
            art(14,21,'abddca..','bcddcb..','..aabb..')
        elif k in ('fluid_tank','lava_generator','energy_cell','relic_table','essence_collector'):
            for x in (6,23):
                for y in (6,23):rivet(x,y)
            if k=='fluid_tank':
                for x in (9,20):stripe(x,14,2,4,'E9')
            if k=='lava_generator':art(11,12,'..jii....','..ijjii..','hg..ij..h','ghhg..hgi','..gh...ij','ji...hgj.')
        elif k=='generator':
            for x in range(8,24,4):
                stripe(x,8,4,16,'0135')
                stripe(x+2,9,1,13,'4')
        elif k=='mob_simulator':
            for x in (8,14,20):stripe(x,7,2,18,'42')
            for y in (8,14,20):stripe(7,y,18,1,'4')
        return im

    # Restrict the upgrade material to the fastening plates.
    for x in (0,14):
        for y in range(2,14):
            a,b=('b','c' if y not in (5,6,11) else 'b') if wood else ('3','4' if y not in (3,10) else '3')
            tile(x,y,a)
            tile(x+1,y,b)
    for u in range(16):
        for v in (0,13):
            if wood:
                pair=('dccddccdcdccddcc'[u],'ccbbbccbcbbcbccb'[u])
            elif k=='relic_table':pair=('v','u')
            elif k=='essence_collector':pair=('V','U')
            elif k=='mob_simulator':pair=('3','1')
            elif k=='lava_generator':pair=('3','2')
            else:pair=('4554455544555444'[u],'3333433334433333'[u])
            tile(u,v,pair[0]);tile(u,v+1,pair[1])
        tile(u,15,'a' if wood else 'u' if mystic else '2')
    for x in (0,13):
        for y in (0,12):
            for j,row in enumerate(('DCC','CBB','BA.' if y==0 else 'BBA')):
                for i,c in enumerate(row):
                    if c!='.':
                        if k in ('essence_collector','relic_table'):c={'D':'S','C':'R','B':'Q','A':'P'}[c]
                        tile(x+(i if not x else 2-i),y+j,c)
    if k=='relic_table':
        for x in (0,15):stripe(x*2,6,2,18,'u')
    if slot=='rear':
        for y in (10,14,18):
            stripe(8,y,16,2,'10')
            stripe(10,y,12,1,'342'+tint+'43')
            stripe(10,y+2,12,2,'4')
        for x in (6,23):
            for y in (6,23):rivet(x,y)
    elif not front:
        if k=='auto_crafter':
            edge(6,6,20,19,'edba')
            for y in (8,13,18):
                stripe(7,y,17,4,'cdcdbbcdcccdccdcb')
                stripe(8,y+1,14,1,'ccddccccddbbcd')
            art(11,8,'...55555..','..6788875.','..3556654.','.....b....','....bd....','...bd.....','..bd......','.bd.......','db........')
            art(16,12,'.....6','....76','...76.','..76..','.76...','b6....','db....','.b....')
        else:
            stripe(6,6,20,20,'3')
            for y in (5,8,11):
                stripe(8,y*2,16,2,'1')
                stripe(8,y*2+2,16,2,'4')
            stripe(12,6,8,2,tint)
    if not front:return im
    if k=='crusher':
        stripe(5,5,22,1,'4321')
        for y in range(6,10):
            for x in range(5,27):
                pixel(x,y,'RRR212'[(x//2+y//2)%6])
        for x,d in [(6,1),(16,-1)]:
            for y in range(12,22):
                for i in range(10):
                    phase=(y+f*d*2+i//3)%8
                    c=['654','887','665','433','211','343','455','565'][phase][min(2,abs(i-4)//2)]
                    pixel(x+i,y,c)
        stripe(15,12,2,10,'1')
        edge(6,24,20,3,'4310')
    elif k=='ore_washer':
        for x in [5,24]:
            for y in [7,22]:rivet(x,y)
        for y in range(5,27):
            for x in range(5,27):
                r=((y-15.5)**2+(x-15.5)**2)**.5
                if 9.7<=r<11.6:pixel(x,y,('7' if x+y<29 else '4'))
                if 8.9<=r<9.7:pixel(x,y,'k')
        art(9,9,'...YYX.','..Y....','.YX....','.X.....','Y......')
        for x,y in [(12,19),(19,18)]:
            art(x,y-f%3,'on','mk')
    elif k=='auto_crafter':
        for i in range(3):
            for j in range(3):
                x,y=8+6*i,8+6*j
                edge(x,y,4,4,'tsrq' if on and (j+2-i)%4==f else 'edcb')
                stripe(x-1,y,1,4,'a')
                stripe(x,y+4,4,1,'a')
                pixel(x+1,y+1,'9' if on and (j+2-i)%4==f else 'd')
        for y,row in enumerate(['6775','4tt3' if on else '4223','5st3' if on else '4533','3442'],6):
            for x,c in enumerate(row,6):tile(x,y,c)
        stripe(8,24,16,4,'1')
        stripe(10,26,12,2,'4')
        stripe(12,24,8,2,'5665')
    elif k in ('tree_feller','hydro_generator'):
        import math
        saw=k=='tree_feller'
        for y in range(2,14):
            for x in range(2,14):
                r=math.hypot(x-7.5,y-7.5)
                a=math.atan2(y-7.5,x-7.5)
                t=(a*4/math.pi-f/4)%1
                if saw:
                    c='a'
                    if r<4.35:c='6' if x+y<15 else '5'
                    if 3.45<r<4.35:c='7' if y<8 else '4'
                    if 4.35<=r<5.27 and t<.52:c='7' if x+y<15 else '5'
                    if 1.7<r<2.6:c='4'
                else:
                    c='k' if y<10 else 'm' if y==10 else 'l'
                    if y==10 and (x+f)%5<2:c='n'
                    theta=f*math.pi/8
                    dx,dy=x-7.5,y-7.5
                    across=min(abs(dx*math.cos(theta)+dy*math.sin(theta)),abs(dy*math.cos(theta)-dx*math.sin(theta)))
                    if 4.2<=r<5.65:c='d' if y<=6 else 'c'
                    elif r<4.2 and across<=.85:c='e' if y<=7 else 'd'
                    if 1.2<=r<2.1:c='c'
                if r<1.65:c='3'
                if r<1:c='7' if saw else 'D'
                tile(x,y,c)
    elif k=='generator':
        edge(5,7,22,16,'5421')
        stripe(7,9,18,12,'1000')
        for x in range(8,24):
            h=[5,6,8,4,5,7,11,9,7,8,4,6,9,7,5,4][(x+f*3)%16] if on else 2
            for j in range(h):
                pixel(x,20-j,'ffghhiiijj'[min(9,(h-j)*11//h)] if on else '1ff2'[(x+j)%4])
        for x in (6,23):rivet(x,6)
        for x in (10,14,18):stripe(x,24,3,1,'011')
    elif k=='lava_generator':
        for x in (6,23):
            stripe(x,6,3,18,'CDB')
            for y in (7,19):rivet(x,y)
        for x in range(10,22):
            for y in range(6,24):
                a=(x//2+y//4)%4
                t=(y-2*f+[1,0,3,5,4,1][x//2-5])%8
                pixel(x,y,('fghiiigh' if x//2%3==0 else 'ghijjihh')[t] if on else 'ffggghhg'[t])
        stripe(10,15,12,2,'3')
        stripe(10,15,12,1,'65554')
    elif k=='solar_generator':
        edge(8,16,16,8,'5341')
        for n in range(4):
            stripe(10+n*3,18,2,4,('T9' if n==f else 'ih') if on else 'CB')
        for x in (6,23):rivet(x,24)
    elif k=='energy_cell':
        for x in (8,14,20):
            stripe(x,6,4,20,'psrq')
            for y in (6,12,18,23):
                stripe(x,y,4,2,'1321')
                stripe(x,y,4,1,'4874')
            for y in (8,14,20):stripe(x,y,3,1,'stq')
    elif k=='tinker_table':
        for y in (6,16):
            edge(5,y,22,9,'edba')
            stripe(6,y+1,19,6,'ccddcddeeddcddcbdcc')
            stripe(7,y+3,17,1,'bccddcbbbbbccddcb')
            stripe(7,y+5,15,1,'cddcbcccdcbcccd')
            edge(11,y+2,10,5,'Qbab')
            stripe(12,y+3,8,3,'QSSRRSSQ')
            stripe(14,y+5,4,1,'aa')
            for x in (6,23):rivet(x,y+2)
        stripe(0,10,2,2,'45')
        stripe(0,12,2,2,'65')
    elif k=='relic_table':
        for x in (2,26):
            stripe(x,5,4,20,'RSQP')
            for y in (6,20):edge(x,y,4,4,'TSRQ')
        for y in range(7,25):
            for x in range(7,25):
                d=abs(x-15.5)+abs(y-15.5)
                if d<=9:pixel(x,y,'99yyxwvRSQ'[int(d)])
        for x in (6,23):stripe(x,14,3,4,'QSR')
        art(13,11,'..9..','..9..','..9..','99999','..9..','..9..','..9..','..9..')
    elif k=='mob_simulator':
        art(8,8,'....wxxwwwwv....','..vxyyyyyyxxwv..','.vwyyyyyyyxxwwv.','vwy99yxyyyxxwwww',
            'wx9yyyyyxyyxxxww','xyyuuuuwwuuuuwww','xyu00yyuwyy00uww','wxu0xyxuwxyx0uwv',
            'wxuuuuuwvuuuuuwv','.wxwwwv00vwwwwv.','..vxwuu00uuwwv..','...vvwwwwwwvv...',
            '....wxwxwxwv....','....xwvwvwvw....','....wvvuvuvw....')
        for x in (10,18):stripe(x,15,3,1,'Ny9' if on and f%2 else 'wvx')
        if on:
            for x in (9,13,17,20,23):
                y=6+(x+f*4)%17
                art(x,y,'.y.','y9y','.y.')
    elif k=='essence_collector':
        for x in (4,24):
            stripe(x,6,4,20,'2WV1')
            stripe(x,9,4,2,'QTRQ')
            stripe(x,20,4,2,'QTRQ')
        art(10,9,'.....yy.....','....y99y....','...y9OOyx...','..x9OONNyx..','.wOONNMMNxw.',
            'wxyONMMMLwxv','vxNNMMLLwxwv','vwxMLLLwxwwv','.vwxwwwwwwv.','..vwxxxwwv..','...vwwwwv...')
    elif k=='fluid_tank':
        for x in range(6,26):
            for y in range(6,26):
                c='VWUVUUUUUUUUUUVVWVVU'[x-6]
                if (x+y) in (16,17,38,39):c={'W':'X','U':'V','V':'W'}[c]
                pixel(x,y,c)
        stripe(7,6,1,20,'1')
        for j in range(7,26,4):stripe(8,j,5 if j%8==7 else 2,2,'7')
        for x in (4,25):
            for y in (4,25):rivet(x,y)
    return im
