"""Shared 16-texel workshop surfaces. Rows run from deepest shadow to glint."""
from random import Random
from PIL import Image

ramps = {
    "iron": "242326 343336 454345 535252 666562 807e77 a49e90",
    "brass": "443023 704527 99612f ba833e d8a553 eac374 ffe5a0",
    "oak": "392920 57391f 77502b 956937 ad8045 c69a59 ddb776",
    "spruce": "2e231d 432f22 5b4029 735336 886743 a37e50 b89566",
    "steel": "353438 505054 6b6c6a 878885 a4a59f c4c4b9 e7e5d8",
    "stone": "373637 515050 636362 767674 858680 989890 aeaca2",
}
colors = [['#'+s for s in row.split()] for row in ramps.values()]

def paint(brush,u,v,w,h,m,face,seed):
    rng=Random(seed)
    ramp=colors[m]
    cap=face<2
    grid=[[3]*w for _ in range(h)]
    def fill(x,y,n,k):
        for i in range(max(0,x),min(x+n,w)):
            if 0<=y<h: grid[y][i]=k
    if m in (2,3):
        # Broken longitudinal fibres and a darker joint every four texels.
        vertical=h>w and not cap
        length,span=(h,w) if vertical else (w,h)
        for j in range(span):
            base=(4,3,3,2)[j%4] if span>=6 else (3,4,3,2)[j%4]
            i=0
            while i<length:
                n=rng.randint(2,6)
                tone=base+rng.choice([-1,0,0,0,1])
                for t in range(i,min(i+n,length)):
                    x,y=(j,t) if vertical else (t,j)
                    grid[y][x]=tone
                i+=n
        if min(w,h)>=5:
            for y in range(1,h-2,4):
                x=rng.randrange(1,w-2)
                fill(x,y,2,2)
                fill(x+1,y+1,2,4)
        if not cap and min(w,h)>=3:
            for j in range(h):
                for i in range(w):
                    if i in (0,w-1) or j in (0,h-1): grid[j][i]=max(1,grid[j][i]-1)
    else:
        # Cast metal and andesite have broad, irregular patches.
        for _ in range(1+w*h//6):
            x,y=rng.randrange(w),rng.randrange(h)
            level=rng.choice([2,3,4] if m!=5 else [2,3,4,5])
            fill(x,y,rng.randrange(2,5),level)
            if rng.random()<.5: fill(x-1,y+1,2,level)
        if m==4:
            for y in range(h):
                x=(w//3-y//2)%max(w,1)
                fill(x,y,max(1,w//5),4)
                if w>=6: fill(x+2,y,1,5)
        if min(w,h)>=2:
            for x in range(w):
                grid[0][x]=rng.choice([4,4,5])
                grid[-1][x]=rng.choice([1,1,2])
            if min(w,h)>2:
                for y in range(1,h-1):
                    grid[y][0]=rng.choice([2,3])
                    grid[y][-1]=rng.choice([1,2])
        if m==0 and min(w,h)>=3:
            for x in ([1,w-2] if w>=5 else [w//2]):
                for y in ([1,h-2] if h>=6 else [h//2]):
                    grid[y][x]=5
                    grid[y+1][x]=0
        if m==1 and min(w,h)>=3:
            fill(1,0,1,6)
            fill(1,1,1,4)
        if min(w,h)==1:
            for t in range(max(w,h)):
                grid[t%h][t%w]=(2,4,4,3,3,4,3,2)[t%8]
    for y,row in enumerate(grid):
        for x,k in enumerate(row):
            brush.point((u+x,v+y),fill=ramp[k])

def sheet_icon():
    rows=[
    '................',
    '................',
    '........00......',
    '......005400....',
    '....0055665400..',
    '..0055665544330.',
    '.05566554433430.',
    '.04555443344520.',
    '.0234433445520..',
    '..0123445520....',
    '....0125420.....',
    '......0120......',
    '........0.......',
    '................',
    '................',
    '................']
    icon=Image.new('RGBA',(16,16))
    from PIL import ImageDraw
    ink=ImageDraw.Draw(icon)
    for y,row in enumerate(rows):
        for x,k in enumerate(row):
            if k!='.': ink.point((x,y),fill=colors[4][int(k)])
    return icon
