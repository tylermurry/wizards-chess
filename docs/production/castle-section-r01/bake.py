"""Blender background build. X across, Y into the stair, Z up. Units are squares."""
import bpy, bmesh, random, json
from math import pi, sin, cos, sqrt, exp
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from pathlib import Path
from collections import defaultdict

out=Path(__file__).parent
bpy.ops.wm.read_factory_settings(use_empty=True)
random.seed(41)
groups=defaultdict(lambda:[[],[]])
lights=[]
def solid(pts, faces, kind='Stone'):
    vs,fs=groups[kind]
    k=len(vs)
    vs.extend(pts)
    fs.extend(tuple(k+i for i in f) for f in faces)

def slab(poly,y,d,kind='Stone'):
    n=len(poly)
    solid([(x,y+s*d/2,z) for s in [-1,1] for x,z in poly],
          [tuple(range(n)),tuple(reversed(range(n,2*n)))]+
          [(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],kind)

def box(x,y,z,w,d,h,k='Stone'):
    slab([(x+i*w/2,z+j*h/2) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],y,d,k)

def lathe(x,y,profile,k='Moulding',N=16,caps=True):
    p=[(x+r*cos(2*pi*i/N),y+r*sin(2*pi*i/N),z) for z,r in profile for i in range(N)]
    f=[(j+i,j+(i+1)%N,j+N+(i+1)%N,j+N+i) for j in range(0,len(p)-N,N) for i in range(N)]
    if caps:f+=[list(range(N)),list(range(len(p)-N,len(p)))]
    solid(p,f,k)

def col(x,y,h,r):
    for i in range(8):
        t=i*pi/4
        lathe(x+r*.93*cos(t),y+r*.93*sin(t),[(.36,r*.32),(h-.28,r*.32)],'Shaft',10)
    lathe(x,y,[(0,r),(h,r)],'Shaft')
    for z,m in [(.48,1),(h-.29,-1)]:
        lathe(x,y,[(z+i*m,r*s) for i,s in [(-.26,1.69),(-.16,1.69),(-.14,1.49),(-.1,1.51),(-.05,1.36),(0,1.34),(.018,1.46),(.055,1.46),(.08,1.25),(.11,1.32),(.14,1.24)]])
    lathe(x,y,[(0,1.87*r),(.18,1.87*r),(.23,1.68*r)],N=8)
    for i in range(8):
        a=i*pi/4
        lathe(x+1.33*r*cos(a),y+1.33*r*sin(a),[(h-.27,.015),(h-.14,r*.17),(h-.095,r*.12)],N=6)
    lathe(x,y,[(h-.09,1.82*r),(h,1.82*r)],N=8)

def arc(x,y,z,r,h,t,d,k='Moulding',count=16,wall=0):
    # Two circular arcs meet at a point. Extrude the bands and the spandrels.
    for sign in [-1,1]:
        def point(u,rim):
            a=u*1.14
            return x+sign*((r+rim)*(cos(a)-cos(1.14))/(1-cos(1.14))),z+(h+rim)*sin(a)/sin(1.14)
        for i in range(count):
            u,v=i/count,(i+1)/count
            a,b=point(u,0),point(v,0)
            slab([a,b,point(v,t),point(u,t)],y,d,k)
            if wall:slab([a,b,(b[0],wall),(a[0],wall)],y+.16,d,'Wall')

def arch(x,y,z,r,h,t,wall=0):
    arc(x,y,z,r,h,t,.58,'Arch',18,wall)
    for f,depth,w in [(0,.31,.13),(.24,.35,.08),(.65,.32,.09),(.89,.36,.12)]:
        arc(x,y-depth,z,r+t*f,h+t*f,t*w,.12,'Moulding')

def lancet(x,y,z,w,h):
    # Narrow leaded lights, twin cusps, quatrefoil at the apex.
    r=w/2
    box(x,y,z+h*.5,w,.06,h,'Glass')
    for sign in [-1,1]:
        p=[(x,z+h)]
        for i in range(11):
            a=i*.114
            p.append((x+sign*r*(cos(a)-cos(1.14))/(1-cos(1.14)),z+h+w*.86*sin(a)/sin(1.14)))
        slab(p,y,.06,'Glass')
        box(x+sign*(r+.065),y-.035,z+h/2,.13,.25,h)
        arc(x+sign*r*.5,y-.09,z+h-.24,r*.45,.41,.038,.07,'Lead',8)
    arc(x,y-.06,z+h,r,.86*w,.09,.25)
    box(x,y-.12,z+(h-.23)*.5,.047,.1,h-.23,'Lead')
    for j in range(1,10):
        box(x,y-.055,z+j*h/10,w,.025,.012,'Lead')
    for i in range(4):
        a=pi*i/2
        arcX=x+.105*cos(a)
        arcZ=z+h+.29+.105*sin(a)
        for j in range(12):
            slab([(arcX+r0*cos(t*pi/6),arcZ+r0*sin(t*pi/6)) for r0,t in [(.082,j),(.082,j+1),(.113,j+1),(.113,j)]],y-.11,.05,'Lead')

def fire(x,y,z,s):
    lights.append((x,y,z,s))
    box(x,y,(z-.56*s)*.5,.62*s,.62*s,z-.56*s)
    for ht,w,b in [(0,.83,.13),(.13,.72,.06),(z-.63*s,.72,.075),(z-.57*s,.84,.11)]:
        box(x,y,ht+b*.5,w*s,w*s,b,'Trim')
    for i in [-1,1]:
        for j in [-1,1]:
            box(x+.29*s*i,y+.29*s*j,(z-.53*s)/2,.09*s,.09*s,z-.56*s,'Trim')
    def metal(profile,cap=True):
        lathe(x,y,[(z+a*s,b*s) for a,b in profile],'Iron',24,cap)
    metal([(-.48,.29),(-.415,.29),(-.38,.14),(-.34,.13),(-.29,.25),(-.22,.32)])
    for a,b in [(-.21,.32),(-.11,.398),(.012,.476)]:
        metal([(a-.02,b-.014),(a+.02,b+.014),(a+.02,b-.015),(a-.02,b-.038),(a-.02,b-.014)],False)
    for i in range(14):
        t=i*pi/7
        v=[(x+s*(r*cos(t)+u*sin(t)),y+s*(r*sin(t)-u*cos(t)),z+s*h) for h,r in [(-.235,.30),(.082,.51)] for u in [-.021,.021]]
        solid(v,[(0,1,3,2)],'Iron')
    lathe(x,y,[(z-.225*s,.2*s),(z-.156*s,.35*s)],'Coal')

for i in range(9):
    y=9.91+.36*i
    z=.132*i
    for j in range(-3,4):
        box(j*1.07,y,z,1.068,.365,.25,'Trim')
        box(j*1.07,y-.163,z+.11,1.068,.081,.047,'Trim')
box(0,14.36,.525,8,3.08,1.32)
box(0,16,6,21,.29,13,'Wall')
for i in [-1,0,1]:
    lancet(i*1.31,15.49,2.1,1,3.4+(0 if i else .72))
    box(i*1.31,15.48,2.06,1.24,.36,.1,'Trim')
for y,h in [(10.85,5.45),(14.38,5.45)]:
    arch(0,y,h,3.68,4.55,.52,12.52)
    for sign in [-1,1]:col(sign*3.98,y,h,.47)
for sign in [-1,1]:
    for i in range(9):
        box(sign*3.87,9.89+.36*i,.132*i+.15,.29,.38,.56,'Trim')
    for x in [7,10]:col(x*sign,11,2.31,.32)
    for x in [5.5,8.5]:
        arch(x*sign,11,2.31,1.31,1.51,.31,4.15)
        arch(x*sign,13.65,2.31,1.31,1.51,.29,4.15)
    for z,w,d in [(4.13,.34,1.15),(4.34,.075,1.39),(4.97,.15,1.21),(5.07,.07,1.29)]:
        box(sign*7,11.22,z,6,d,w,'Trim')
    for i in range(12):
        x=sign*(4.25+i*.5)
        arc(x,10.77,4.67,.192,.225,.06,.17,'Moulding',5,4.985)
        box(x-sign*.25,10.77,4.55,.11,.2,.35)
    for x in [5.15,8.5]:
        lancet(x*sign,15.63,5.2,.66,2.7)
    fire(sign*3.95,10.06,2.15,.62)
    fire(sign*5.55,3.55,1.62,1)
    fire(sign*5.55,8.35,1.62,1)
    fire(sign*6.35,11.8,5.51,.45)
    fire(sign*6.19,14.26,1.01,.48)
    fire(sign*8.48,12.56,1.1,.55)

objects=[]
for kind,(vs,fs) in groups.items():
    mesh=bpy.data.meshes.new(kind)
    mesh.from_pydata(vs,[],fs)
    obj=bpy.data.objects.new(kind,mesh)
    bpy.context.collection.objects.link(obj)
    bm=bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    if kind in ['Stone','Trim','Arch']:
        bmesh.ops.bevel(bm,geom=list(bm.edges),offset=.009,segments=1,affect='EDGES')
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    objects.append(obj)

# Bake visibility and the warm and cool light channels independently.
vs=[];fs=[]
for obj in objects:
    if obj.name in ['Glass','Coal','Iron','Lead']:continue
    mesh=obj.data
    start=len(vs)
    vs.extend(v.co.copy() for v in mesh.vertices)
    fs.extend(tuple(start+i for i in f.vertices) for f in mesh.polygons)
tree=BVHTree.FromPolygons(vs,fs)
lamps=[(Vector((x,y,z+s*.27)),s) for x,y,z,s in lights]
directions=[Vector((cos(i*2.4)*sqrt(1-(i/12)**2),sin(i*2.4)*sqrt(1-(i/12)**2),i/12)) for i in range(-11,12)]
for obj in objects:
    mesh=obj.data
    color=mesh.color_attributes.new(name='Bake',type='BYTE_COLOR',domain='POINT')
    for v in mesh.vertices:
        n=v.normal
        p=v.co+.019*n
        ao=0
        for direction in directions:
            if n.dot(direction)>.13:
                d=tree.ray_cast(p,direction,1.12)[3]
                ao+=1 if d is None else d*.82
        warm=0
        for source,s in lamps:
            L=source-p
            d=L.length
            if d>5:continue
            L.normalize()
            if n.dot(L)<-.25:continue
            if tree.ray_cast(p,L,d)[0] is None:
                warm+=s*s*(.36+.64*max(0,n.dot(L)))/(.36+d*d)
        moon=Vector((3.8,10.2,9.8))-p
        vis=1 if tree.ray_cast(p,moon.normalized(),moon.length)[0] is None else .12
        color.data[v.index].color=(min(1,ao/10),min(1,warm),vis,1)
    mesh.color_attributes.active_color=color
(out/'lights.json').write_text(json.dumps(lights))
bpy.ops.export_scene.gltf(filepath=str(out/'landing.glb'),export_vertex_color='ACTIVE',export_all_vertex_colors=True,export_materials='NONE',export_normals=True,export_yup=True)
