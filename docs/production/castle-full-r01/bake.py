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

def lathe(x,y,profile,k='Moulding',N=10,caps=True):
    p=[(x+r*cos(2*pi*i/N),y+r*sin(2*pi*i/N),z) for z,r in profile for i in range(N)]
    f=[(j+i,j+(i+1)%N,j+N+(i+1)%N,j+N+i) for j in range(0,len(p)-N,N) for i in range(N)]
    if caps:f+=[list(range(N)),list(range(len(p)-N,len(p)))]
    solid(p,f,k)

def col(x,y,h,r):
    for i in range(8):
        t=i*pi/4
        lathe(x+r*.93*cos(t),y+r*.93*sin(t),[(.36,r*.32),(h-.28,r*.32)],'Shaft',7)
    lathe(x,y,[(0,r),(h,r)],'Shaft')
    for z,m in [(.48,1),(h-.29,-1)]:
        lathe(x,y,[(z+i*m,r*s) for i,s in [(-.26,1.69),(-.16,1.69),(-.14,1.49),(-.1,1.51),(-.05,1.36),(0,1.34),(.018,1.46),(.055,1.46),(.08,1.25),(.11,1.32),(.14,1.24)]])
    lathe(x,y,[(0,1.87*r),(.18,1.87*r),(.23,1.68*r)],N=8)
    for i in range(8):
        a=i*pi/4
        lathe(x+1.33*r*cos(a),y+1.33*r*sin(a),[(h-.27,.015),(h-.14,r*.17),(h-.095,r*.12)],N=6)
    lathe(x,y,[(h-.09,1.82*r),(h,1.82*r)],N=8)

def arc(x,y,z,r,h,t,d,k='Moulding',count=10,wall=0):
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
    arc(x,y,z,r,h,t,.58,'Arch',12,wall)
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
        lathe(x,y,[(z+a*s,b*s) for a,b in profile],'Iron',14,cap)
    metal([(-.48,.29),(-.415,.29),(-.38,.14),(-.34,.13),(-.29,.25),(-.22,.32)])
    for a,b in [(-.21,.32),(-.11,.398),(.012,.476)]:
        metal([(a-.02,b-.014),(a+.02,b+.014),(a+.02,b-.015),(a-.02,b-.038),(a-.02,b-.014)],False)
    for i in range(12):
        t=i*pi/6
        v=[(x+s*(r*cos(t)+u*sin(t)),y+s*(r*sin(t)-u*cos(t)),z+s*h) for h,r in [(-.235,.30),(.082,.51)] for u in [-.021,.021]]
        solid(v,[(0,1,3,2)],'Iron')
    lathe(x,y,[(z-.225*s,.2*s),(z-.156*s,.35*s)],'Coal')


# The entry and one reusable side bay share the same light bake as the landing.
# Local +Y corresponds to -Z in Three. A half-turn places the entrance behind White.
def tube(path, radius, kind='Moulding', sides=6):
    pts=[]
    for i,p in enumerate(path):
        a=Vector(path[min(i+1,len(path)-1)])-Vector(path[max(i-1,0)])
        a.normalize()
        b=a.cross(Vector((0,0,1)) if abs(a.z)<.97 else Vector((0,1,0))).normalized()
        c=b.cross(a)
        for j in range(sides):
            t=j*2*pi/sides
            pts.append(tuple(Vector(p)+radius*(b*cos(t)+c*sin(t))))
    fs=[(k+j,k+(j+1)%sides,k+sides+(j+1)%sides,k+sides+j) for k in range(0,len(pts)-sides,sides) for j in range(sides)]
    # Close tube ends so normal winding is deterministic.
    fs.extend([tuple(range(sides)),tuple(range(len(pts)-sides,len(pts)))])
    solid(pts,fs,kind)

def roundel(x,y,z,r,kind='Brass',thickness=.04):
    tube([(x+r*cos(a*pi/16),y,z+r*sin(a*pi/16)) for a in range(33)],thickness,kind)

def boss(x,y,z,r,kind='Brass'):
    lathe(x,y,[(z-r,.005),(z,r),(z+r,.005)],kind,8)

def entry():
    box(0,15.96,6.23,21,.3,12.6,'Wall')
    # Two leaves of oak in a deep stone reveal, through-bolted straps and pulls.
    box(0,12.89,2.78,5.29,.29,5.64,'Iron')
    for s in [-1,1]:
        for j in range(10):
            x=s*(.14+j*.257)
            box(x,12.69,2.76,.248,.154,5.47,'Oak')
            box(x-.113*s,12.61,2.76,.015,.033,5.42,'Inlay')
        for x in [.075,2.51]:
            box(x*s,12.56,2.76,.12,.14,5.53,'Iron')
            box(x*s,12.478,2.76,.023,.018,5.53,'Brass')
        for z in [.23,1.08,2.18,3.62,4.83,5.41]:
            box(1.283*s,12.55,z,2.5,.111,.136,'Iron')
            for j in range(7):boss(s*(.215+j*.36),12.49,z,.034)
            for up in [-1,1]:
                tube([(s*(2.52-1.83*i/12),12.54,z+up*.245*sin(i*pi/12)) for i in range(13)],.035,'Iron')
                boss(s*.66,12.53,z,.085,'Iron')
        box(.48*s,12.54,2.81,.28,.09,.47,'Iron')
        boss(.48*s,12.39,2.87,.117)
        roundel(.48*s,12.34,2.65,.204,'Brass',.036)
        for i in range(4):
            x=s*(1.31+.54*cos(pi/2*i))
            z=4.23+.43*sin(pi/2*i)
            boss(x,12.58,z,.05)
        roundel(s*1.31,12.58,4.23,.36,'Iron',.029)
        for i in range(8):
            a=pi*i/4
            tube([(1.31*s,12.57,4.23),(s*(1.31+.32*cos(a)),12.57,4.23+.32*sin(a))],.018,'Brass',4)
        col(2.85*s,12.83,5.52,.255)
        col(3.95*s,10.85,5.45,.47)
        col(7*s,11,2.31,.32)
        for x in [5.5,8.5]:
            arch(x*s,11,2.31,1.31,1.51,.31,4.15)
            lancet(x*s,15.5,4.8,.77,2.8)
        for z,h in [(4.16,.32),(4.34,.068),(5.04,.14)]:
            box(s*7,11.15,z,6,1.28,h,'Trim')
        for j in range(12):
            arc(s*(4.25+j*.5),10.65,4.67,.192,.225,.06,.17,'Moulding',4,4.985)
            box(s*(4+j*.5),10.65,4.55,.11,.2,.35)
        fire(s*3.52,10.23,2.04,.78)
        fire(s*6.4,12.15,5.5,.45)
        fire(s*6.19,14.26,1.01,.48)
        for y in [3.55,8.35]:fire(s*5.55,y,1.62,1.)
        box(3.61*s,13.36,2.7,2,.5,5.6,'Wall')
    arch(0,10.85,5.45,3.68,4.55,.52,12.57)
    arch(0,12.91,5.52,2.59,3.66,.38,12.58)
    for z,d,h in [(5.54,.41,.16),(5.7,.54,.09),(.045,.81,.09)]:
        box(0,12.69,z,5.78,d,h,'Trim')
    for i in [-1,0,1]:lancet(1.15*i,13.08,5.76,.95,1.24 if i else 2.03)

def aisle():
    # Repeat every 4.4 squares. The pier belongs to the left edge of a bay.
    box(0,10.35,6.2,4.41,.42,12.5,'Wall')
    col(-2.2,6.96,6.48,.47)
    arch(0,6.96,6.45,1.94,3.37,.38,12.56)
    arch(0,7.82,2.64,2,1.84,.29,4.62)
    col(-2.2,7.89,2.64,.26)
    box(0,8.66,4.67,4.4,3,.24,'Trim')
    box(0,7.32,4.84,4.4,.4,.11,'Trim')
    box(0,7.33,5.56,4.4,.38,.14,'Trim')
    for j in range(9):
        x=(j-4)*4.4/9
        box(x-.235,7.34,5.04,.084,.2,.34)
        arc(x,7.34,5.15,.19,.244,.057,.19,'Moulding',4,5.54)
    for s in [-1,1]:
        lancet(s*.55,9.96,5.9,.79,2.68)
        box(s*1.85,9.83,1.57,.38,.52,3.16,'Stone')
    arch(0,9.82,2.77,1.72,1.61,.21,4.57)
    fire(0,9.37,1.76,.58)

# Intersecting vaults with diagonal ribs, transverse arches and pendant bosses.
# Width at the spring line is 13.92 squares. The curved web closes above it.
def vault():
    # A continuous surface over the four diagonal ribs leaves openings above the gallery.
    # Concentrate samples near the spring line, where the slope changes fastest.
    N=14
    grid=[]
    def span(i):
        s=abs(i)/N
        return (1 if i>=0 else -1)*(1-(1-s)**2)
    for j in range(-N,N+1):
        for i in range(-N,N+1):
            u,v=span(i),span(j)
            theta=cos(1.14)+min(abs(u),abs(v))*(1-cos(1.14))
            rise=5.84*sqrt(max(0,1-theta**2))/sin(1.14)
            grid.append((6.96*u,2.2*v,6.45+rise-2.12*max(0,abs(u)-abs(v))**2))
    stride=2*N+1
    faces=[]
    for j in range(2*N):
        for i in range(2*N):
            k=j*stride+i
            faces.append((k,k+stride,k+stride+1,k+1))
    solid(grid,faces,'Web')
    for sign in [-1,1]:
        def curve(t):
            a=t*1.14
            return (sign*6.96*(cos(a)-cos(1.14))/(1-cos(1.14)),6.45+5.84*sin(a)/sin(1.14))
        for y in [-2.2,2.2]:
            path=[]
            for i in range(21):
                x,z=curve(i/20)
                path.append((x*.982,y*abs(x)/6.96,z-.135))
            tube(path,.141,'Rib',8)
            tube([(x,y,z-.117) for x,y,z in path],.051,'Boss',6)
    for y,w in [(-2.2,.177),(-2.03,.058),(-2.37,.058)]:
        for side in [-1,1]:
            tube([(side*abs(curve(i/20)[0])*.982,y,curve(i/20)[1]-.111) for i in range(21)],w,'Rib',8)
    tube([(0,-2.21,12.18),(0,2.21,12.18)],.155,'Rib',8)
    lathe(0,0,[(11.65,.07),(11.78,.26),(11.81,.37),(11.87,.37),(11.91,.46),(12.04,.46),(12.16,.32)],'Boss',16)
    for j in range(8):
        t=j*pi/4
        boss(.41*cos(t),.41*sin(t),11.96,.108,'Boss')
    for y in [-2.2,2.2]:
        lathe(0,y,[(11.87,.08),(11.98,.24),(12.18,.21)],'Boss',8)

for label,model in [('entry',entry),('aisle',aisle),('vault',vault),('pier',lambda:col(0,6.96,6.48,.47))]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    groups.clear()
    lights.clear()
    model()
    objects=[]
    for kind,(vs,fs) in groups.items():
        mesh=bpy.data.meshes.new(kind)
        mesh.from_pydata(vs,[],fs)
        obj=bpy.data.objects.new(kind,mesh)
        bpy.context.collection.objects.link(obj)
        bm=bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
        if kind=='Web' and sum(f.normal.z for f in bm.faces)>0:
            bmesh.ops.reverse_faces(bm,faces=list(bm.faces))
        if kind in ['Oak','Trim']:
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
    if lights: (out/(label+'-lights.json')).write_text(json.dumps(lights))
    bpy.ops.export_scene.gltf(filepath=str(out/(label+'.glb')),export_vertex_color='ACTIVE',export_all_vertex_colors=True,export_materials='NONE',export_normals=True,export_yup=True)
