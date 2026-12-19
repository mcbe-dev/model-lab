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
    def shade(c,d):
        return tuple(max(0,min(255,int(v*(1+d/100)+max(0,d)*bias))) for v,bias in zip(c,(.42,.36,.22)))
    def pixel(x,y,c,d=0):
        assert 0<=x<32 and 0<=y<32,(k,x,y)
        im.putpixel((x,y),shade(rgb[c],d)+(255,))
    def stripe(x,y,w,h,pattern):
        for j in range(y,y+h):
            for i in range(w):pixel(x+i,j,pattern[i%len(pattern)])
    def art(x,y,*lines):
        for j,line in enumerate(lines):
            for i,c in enumerate(line):
                if c!='.':pixel(x+i,y+j,c)
    def dark(x,y,w,h,d):
        for j in range(y,y+h):
            for i in range(x,x+w):
                im.putpixel((i,j),shade(im.getpixel((i,j))[:3],d)+(255,))
    def rivet(x,y):
        art(x,y,'.1.','172','.3.')
    def edge(x,y,w,h,cols):
        a,b,c,d=cols
        stripe(x,y,w,h,d)
        stripe(x,y,w-1,h-1,c)
        stripe(x,y,w-1,1,a)
        stripe(x,y+1,1,h-2,b)
    im=Image.new('RGBA',(32,32))
    for y in range(32):
        for x in range(32):
            u,v=x//2,y//2
            c=grid[v][u]
            left=grid[v][max(0,u-1)]
            above=grid[max(0,v-1)][u]
            below=grid[min(15,v+1)][u]
            lum=lambda ch:sum(rgb[ch])
            bright=lum(c)
            d=0
            if y%2==0 and bright>lum(above)+90:d+=12
            if x%2==0 and bright>lum(left)+110:d+=8
            if y%2 and bright>lum(below)+90:d-=12
            if c in 'abcde':
                d+=(-9,2,8,-3,4,1,-6,4)[(x//5+y*3+(x+y)//7)%8]
            elif c in 'ABCDE':
                d+=(-14,-4,6,14,5,-6,-9,1)[(x//3+y//5)%8]
            elif c in '12345678':
                d+=(-4,4,1,3,-4,-2)[((x+y//3)//4+y//2)%6]
            pixel(x,y,c,d)
    if slot=='base':
        for x in (2,27):
            for y in (2,27):rivet(x,y)
        for j in (6,24):
            stripe(8,j,16,2,'3222211144222211')
            stripe(9,j,13,1,'5344433444433')
        for x in (4,26):stripe(x,9,2,14,'41')
        for x in (10,16):
            for y in (10,16):dark(x,y,5,1,24)
        return im
    if top:
        for x in (1,28):
            for y in (1,28):rivet(x,y)
        for i in (0,31):
            dark(i,0,1,32,-22)
            dark(0,i,32,1,-22)
        if k=='solar_generator':
            for a in (2,12,22):
                for b in (2,12,22):
                    edge(a,b,8,8,'IHHF')
                    for x in (2,5):stripe(a+x,b+1,1,6,'G')
                    stripe(a+1,b+3,6,1,'GGH')
                    art(a,b,'...JJI..','..II....','.II.....')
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
            art(9,10,'..nn....mmo...','.nYYn...nn....','no..nn....ml..','....mmnnmm....',
                '........nno...','..lm.....mnn..','.noo....lllmm.','..ln..........','......nn..ok..','....mnoon.nm..')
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

    # Metal or timber frame, reflected edges and sunken fasteners.
    for x in (0,28):
        stripe(x,4,4,22,'acdb' if wood else '1352')
        for y in (4,12,20):
            dark(x+1,y,2,4,13)
            dark(x+1,y+4,2,2,-14)
        for y in (2,24):
            edge(x,y,4,5,'EDCB')
            rivet(x,y+1)
    for y in (0,26):
        if wood:
            stripe(4,y,24,1,'deeedddeecdee')
            stripe(4,y+1,24,1,'dcddbccdeedd')
        else:
            stripe(4,y,24,1,'5666566554446655')
            stripe(4,y+1,24,1,'334444334334')
        stripe(4,y+2,24,1,'DDDEDDCCCCDDDDD')
        stripe(4,y+3,24,1,'BBCBBBCCBBBBB')
        if y==0:stripe(4,4,24,1,'a' if wood else '1')
    for x in (5,24):
        stripe(x,2,3,1,'AEB')
        stripe(x,28,3,1,'AEB')
    if slot=='rear':
        for y in (10,14,18):
            stripe(8,y,16,2,'10')
            stripe(10,y,12,1,'342'+tint+'43')
            dark(9,y+2,14,1,20)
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
            edge(6,6,20,19,'5431')
            for y in (9,13,17,21):
                stripe(9,y,14,3,'1')
                stripe(9,y,14,1,'55666554455554')
                stripe(11,y+2,9,1,'232223232')
            for x in (6,23):
                for y in (6,22):rivet(x,y)
            stripe(12,6,8,1,tint)
    if not front:return im
    if k=='crusher':
        stripe(5,5,22,1,'4321')
        for y in range(6,10):
            for x in range(5,27):
                pixel(x,y,'SSSR1111'[(x+y)%8])
        for x,d in [(6,1),(16,-1)]:
            for y in range(12,22):
                for i in range(10):
                    phase=(y+f*d*2+i//3)%8
                    c=['654','887','665','433','211','343','455','565'][phase][min(2,abs(i-4)//2)]
                    pixel(x+i,y,c)
        edge(6,24,20,3,'5310')
    elif k=='ore_washer':
        for x in [5,24]:
            for y in [7,22]:rivet(x,y)
        for y in range(5,27):
            for x in range(5,27):
                r=((y-15.5)**2+(x-15.5)**2)**.5
                if 9.7<=r<11.6:pixel(x,y,('7' if x+y<29 else '4'))
                if 8.9<=r<9.7:pixel(x,y,'k')
        art(9,9,'...YYX.','..Y....','.YX....','.X.....','Y......')
        for x,y in [(11,19),(16,21),(19,18)]:
            art(x,y-f%3,'on','mk')
    elif k=='auto_crafter':
        for i in range(3):
            for j in range(3):
                x,y=8+6*i,8+6*j
                edge(x,y,4,4,'tsrq' if on and (j+2-i)%4==f else 'edcb')
                dark(x-1,y,1,4,-48)
                dark(x,y+4,4,1,-48)
                pixel(x+1,y+1,'9' if on and (j+2-i)%4==f else 'd')
        stripe(9,24,14,2,'ba')
        stripe(11,24,10,1,'SSSGGSSSQQ')
    elif k in ('tree_feller','hydro_generator'):
        import math
        saw=k=='tree_feller'
        for y in range(4,28):
            for x in range(4,28):
                r=math.hypot(x-15.5,y-15.5)
                a=math.atan2(y-15.5,x-15.5)
                t=(a*(5 if saw else 4)/math.pi-f/4)%1
                if saw:
                    if r<8:pixel(x,y,'35677654'[int((t+r*.055)%1*8)])
                    elif r<9.5 or (r<11.9 and t<.46):pixel(x,y,'8675'[int(t*4)])
                    elif r<12:pixel(x,y,'a')
                else:
                    if 9<=r<11:pixel(x,y,'edcb'[int(t*4)])
                    elif r<9 and t<.35:pixel(x,y,'ebd'[int(t*8)])
                    elif y>=19:pixel(x,y,'nllmnlmk'[(x+y+2*f)%8])
                if r<3.7:pixel(x,y,'DCB'[int(r*.78)])
                if r<1.8:pixel(x,y,'8' if y<16 else '5')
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
                pixel(x,y,('fghiiigh' if x%3==0 else 'ghijjihh')[t] if on else 'ffggghhg'[t],a*3)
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
                if d<=9:pixel(x,y,'99yyxwvRSQ'[int(d)],16 if x<16 else -6)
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
                if (x+y) in (16,17,29,30,31,38):c={'W':'X','U':'V','V':'W'}[c]
                pixel(x,y,c)
        stripe(7,6,1,20,'1')
        for j in range(7,26,2):stripe(8,j,5 if j%4==3 else 2,1,'8')
        for x in (4,25):
            for y in (4,25):rivet(x,y)
    return im
