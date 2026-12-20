"""Bake a stereo library of original modal impacts and physical noise layers."""
import numpy as np, scipy.signal as sp, subprocess as sub
from pathlib import Path
R=44100; rng=np.random.default_rng(993);out=Path('dist/sound');out.mkdir(exist_ok=True)
def begin(d):
 global x
 x=np.zeros((round(d*R),2))
def add(a,y,pan=0):
 n=int(a*R);k=min(len(y),len(x)-n)
 if k>0:x[n:n+k]+=y[:k,None]*np.sqrt([1-pan,1+pan])
def noise(lo,hi,d):
 z=sp.sosfilt(sp.butter(3,[lo,hi],fs=R,btype='band',output='sos'),rng.standard_normal(round(d*R)))
 return z/z.std()
def hiss(a,d,lo,hi,gain,pan=0,rise=.001,decay=5):
 t=np.arange(round(R*d))/R
 add(a,noise(lo,hi,d)*gain*np.minimum(1,t/rise)**1.3*np.exp(-decay*np.maximum(0,t-rise)/d)*np.minimum(1,(d-t)*120),pan)
def ring(a,f,d,gain,pan=0,bend=0,attack=.0007):
 t=np.arange(round(R*d))/R
 add(a,gain*np.sin(2*np.pi*(f*t+bend*(1-np.exp(-52*t))/52))*np.exp(-6*t/d)*np.minimum(1,t/attack),pan)
def strike(a,f,d,g,pan=0):
 for fac,amp,l in [(1,.65,1),(1.48,.56,.76),(2.11,.41,1.06),(2.85,.45,.87),(3.92,.29,.58),(5.45,.22,.41),(6.94,.16,.28),(8.21,.14,.28)]:
  if f*fac<13500:ring(a,f*fac,d*l,g*amp,pan)
def boom(a,f=46,g=1):
 ring(a,f,1.6,.97*g,0,174);ring(a+.008,f*1.95,.87,.45*g,0,114)
 hiss(a,.62,50,190,g*.6);hiss(a,1.9,31,93,g*.46)
def chunks(a,g,n,span):
 for j in range(n):
  p=rng.uniform(-.81,.81)
  s=rng.uniform(.43,1.1);f=rng.uniform(430,1890);b=a+span*rng.random()**1.45
  for i in range(3):
   hiss(b,.03,870,9200,.25*s*g,p);ring(b,f,.081,.26*s*g,p);ring(b,f*1.83,.046,.19*s*g,p)
   b+=s*.095;s*=.52
def bake(name,peak=.86,wet=.22):
 global x
 for ch in range(2):
  n=min(len(x),R*2)
  ir=noise(120,3600,n/R)*np.exp(-np.arange(n)/R*2.9);ir[:1300]=0;ir/=np.linalg.norm(ir)
  for k in [.044,.079,.121,.196]:
   if k*R<n:ir[int((k+.006*ch)*R)]+=.38
  x[:,ch]+=wet*sp.fftconvolve(x[:,ch],ir)[:len(x)]
 x=sp.sosfilt(sp.butter(2,30,fs=R,btype='high',output='sos'),x,axis=0)
 x=np.tanh(.8*x/(np.quantile(np.abs(x),.9998)+1e-7))
 x*=peak/np.max(abs(x));x[-1500:]*=np.linspace(1,0,1500)[:,None]
 print(name,'RMS',round(np.mean(x*x)**.5,3))
 sub.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-b:a','160k',str(out/(name+'.mp3'))],input=x.astype('f').tobytes(),check=True)
for i in range(3):
 begin(.88)
 hiss(0,.28,150,550,.49);ring(.014,75+i*8,.51,.73,0,148);hiss(.021,.086,680,5000,.6)
 hiss(.074,.27,380,1230,.18);strike(.02,223+i*22,.21,.4)
 for j in range(5):strike(.078+.02*j,rng.uniform(1260,1640),.146,.076)
 bake('step'+str(i))
begin(1.03)
for j,a in enumerate([0,.097,.228,.281]):
 ring(a,116+j*11,.32,.8,0,100);strike(a,372+j*15,.18,.73,(-1)**j*.45)
 hiss(a,.122,200,3500,.42);hiss(a+.02,.29,68,180,.52)
bake('gallop')
begin(1.4)
for j in range(24):
 a=rng.uniform(.01,.65);strike(a,rng.uniform(720,1980),rng.uniform(.115,.49),rng.uniform(.09,.33),rng.uniform(-.65,.65))
hiss(.03,.88,900,4500,.22,0,.27);hiss(.03,1,140,430,.24,0,.28)
bake('chain')
begin(1.8)
hiss(.01,1.5,84,346,.47,0,.38);hiss(.04,1.1,560,1900,.31,0,.42)
chunks(0,.71,43,.86);ring(.34,54,1.2,.36,0,68,.2)
bake('grind')
for i,name in enumerate(['blade','haft','maul']):
 begin(.83)
 for j,p in enumerate([-.77,-.32,.16,.76]):
  a=.047*j
  hiss(a,.35,1760-i*716,6800-i*2530,.22,p,.078)
  hiss(a,.45,128-i*38,750-i*239,.57,p,.081)
  ring(a,427-i*138,.25,.106,p,560,.04)
 if i==0:strike(.135,1428,.53,.095)
 bake(name)
for f,name in [(940,'parry'),(550,'shield'),(353,'hammer')]:
 begin(2.25)
 strike(0,f,2,1);strike(.025,f*1.164,1.04,.61,.34)
 hiss(0,.24,1350,12800,.78);hiss(.029,.45,290,880,.62);ring(0,104,.49,1,0,270)
 if f!=940:boom(.01,63,.96)
 if f==353:chunks(.062,.84,25,.42)
 bake(name,.94,.37)
begin(2.5)
boom(0,40,1.45);hiss(0,1.6,60,430,.58)
hiss(0,.229,2000,9100,.93);hiss(.048,.63,300,1477,.94)
strike(.005,193,.41,.94)
for j in range(43):
 a=.015+rng.random()**2*.3;hiss(a,.06,430,9300,rng.uniform(.26,.85),rng.uniform(-.75,.75))
bake('rupture',.96,.38)
begin(2.46)
chunks(0,1.2,129,1.64)
for j in range(19):
 a=.044+rng.random()**1.5*.89;f=rng.uniform(100,440);p=rng.uniform(-.9,.9)
 strike(a,f,.24,.47,p);hiss(a,.21,95,955,.4,p);ring(a,f*.61,.39,.55,p,50)
hiss(.14,2,150,740,.18)
bake('scree')
begin(.77)
for j in range(10):
 a=rng.random()*.25
 hiss(a,.055,740,11400,.36);ring(a,rng.uniform(180,710),.082,.59)
bake('crack')
begin(1.18)
for p in [-.5,.5]:
 hiss(0,.98,57,417,.44,p,.68,15);hiss(.07,.91,610,2950,.26,p,.63,19)
t=np.arange(R)/R
add(0,np.sin(2*np.pi*(49*t+93*t*t))*t**2*np.clip((.761-t)*17,0,1)*.89)
bake('breath')
begin(2.8)
boom(0,48);ring(.01,73.42,2.3,.84,0,7);ring(.01,110,2.4,.64,.18,4);hiss(0,1.54,42,577,.18)
bake('depth')
# Royal alarm, a repeated metallic bell with an ascending minor sixth.
begin(3.35)
for a,f in [(0,293.665),(.238,466.16)]:
 for ratio,v in [(.5,.32),(1,.89),(1.006,.24),(1.2,.23),(1.51,.22),(2.003,.56),(2.73,.14),(3.98,.083)]:
  ring(a,f*ratio,2.7/ratio**.45,v,0,4)
 hiss(a,.095,441,4700,.25);ring(a,87,.44,.77,0,101)
bake('check',.89,.44)
begin(.64);strike(.004,780,.61,.39);hiss(.008,.189,630,3180,.21);ring(.008,144,.3,.91,0,127);bake('select')
begin(.48);hiss(0,.22,255,1250,.36);ring(.01,113,.34,.69,0,146);ring(.108,97,.32,.81);bake('error')
begin(15)
for p in [-.83,.83]:
 for l,h,g in [(41,166,.27),(330,770,.094),(2200,6900,.03)]:
  add(0,noise(l,h,15)*(.85+.15*np.sin(np.arange(15*R)/R*(1+p*.21)))*g,p)
 for j in range(195):
  a=rng.uniform(0,14.97);hiss(a,rng.uniform(.012,.15),890,8800,rng.uniform(.03,.45),p)
bake('embers',.49,.07)
