"""Offline score and Foley. python score.py requires numpy, scipy, FluidSynth, TimGM6mb and ffmpeg."""
import numpy as np, scipy.signal as sp, ctypes as ct, subprocess as sub, os
from pathlib import Path
R=44100
rng=np.random.default_rng(447)
out=Path('dist/sound');out.mkdir(exist_ok=True)
def save(name,x,peak=.85):
    stereo=x.ndim>1
    x=np.nan_to_num(x)
    x=sp.sosfilt(sp.butter(2,32,fs=R,btype='high',output='sos'),x,axis=0)
    x=np.tanh(x/max(.0001,np.quantile(np.abs(x),.9998))*.94)
    x*=peak/np.abs(x).max()
    print(name,'peak',round(peak,2),'rms',round(np.mean(x*x)**.5,3),flush=True)
    sub.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(R),'-ac',str(2 if stereo else 1),'-i','-','-b:a','192k' if stereo else '112k',str(out/(name+'.mp3'))],input=x.astype('f').tobytes(),check=True)
import sys
lib=ct.CDLL('libfluidsynth.so.3')
def ptr(fn,*args):
    f=getattr(lib,fn);f.restype=ct.c_void_p
    return ct.c_void_p(f(*args))
settings=ptr('new_fluid_settings')
lib.fluid_settings_setint(settings,b'synth.cpu-cores',1)
lib.fluid_settings_setint(settings,b'synth.chorus.active',0)
lib.fluid_settings_setint(settings,b'synth.reverb.active',0)
lib.fluid_settings_setnum(settings,b'synth.sample-rate',ct.c_double(R))
syn=ptr('new_fluid_synth',settings)
lib.fluid_synth_sfload(syn,b'/usr/share/sounds/sf2/TimGM6mb.sf2',1)
channels=[48,49,52,60,42,43,46,47,61,0,40,45,70,14,58,53]
for ch,i in enumerate(channels):
    if ch!=9:lib.fluid_synth_program_change(syn,ch,i)
    lib.fluid_synth_cc(syn,ch,10,[40,85,55,87,45,60,33,77,61,64,31,91,78,46,56,91][ch])
events=[]
def note(ch,keys,start,dur,vel):
    for k in ([keys] if isinstance(keys,int) else keys):
        t=max(0,start+rng.normal(0,.008))
        events.extend([(round(t*R),ch,k,vel),(round((t+dur)*R),ch,k,0)])
def time(n):return np.arange(round(n*R))/R
def noise(t,lo,hi):
    x=sp.sosfilt(sp.butter(3,[lo,hi],fs=R,btype='band',output='sos'),rng.normal(size=len(t)))
    return x/(np.std(x)+1e-7)
def space(x,wet=.24):
    t=time(3.7);y=x.copy()
    for c in range(2):
        h=noise(t,130,4700)*np.exp(-t*1.92)*(1-np.exp(-t*15))
        h[:1100]=0;h/=np.linalg.norm(h)
        for d in [.048,.082,.129,.178]:h[round((d+.0015*c)*R)]+=.23
        y[:,c]+=wet*sp.fftconvolve(x.mean(1),h)[:len(x)]
    return y
def render(length,wet=.4):
    x=np.zeros((int(R*length),2),'f');i=0
    for j,ch,k,v in sorted(events)+[(len(x),0,0,0)]:
        if i>=len(x):break
        j=min(j,len(x))
        if j>i:
            p=ct.c_void_p(x.ctypes.data+i*8)
            lib.fluid_synth_write_float(syn,j-i,p,0,2,p,1,2)
        if v:lib.fluid_synth_noteon(syn,ch,k,v)
        else:lib.fluid_synth_noteoff(syn,ch,k)
        i=j
    lib.fluid_synth_all_sounds_off(syn,-1);events.clear()
    return space(x,wet)
# A six-beat D minor passacaglia with alternating cello and choral answers.
chords=[(38,45,53,64),(34,41,53,62),(36,43,52,62),(33,40,49,60),(38,45,53,57),(31,38,50,58),(34,41,53,60),(33,40,52,61),(38,45,53,64),(41,48,57,65),(36,43,52,62),(31,38,50,58),(34,41,53,62),(36,43,55,64),(33,40,50,57),(33,40,49,57)]
melody=[[69,65,64],[62,60,58],[55,60,64],[61,57,52],[57,62,65],[67,65,62],[60,58,53],[52,57,61],[69,72,74],[72,69,65],[67,64,62],[58,62,67],[65,62,60],[64,67,62],[62,61,57],[52,49,45]]
for i,(a,b,c,d) in enumerate(chords):
    t=i*4.5
    note(5,a,t,4.68,46)
    note(1,[b,c,d],t,4.59,48+i%3*4)
    note(2,[c,d],t+.32,3.92,35+(i//8)*8)
    if i%4==0:note(3,[a+12,b+12],t+.1,2.95,46)
    if i in (0,4,8,12):note(13,d,t+.13,2.4,38)
    for j,k in enumerate(melody[i]):
        note(6,k,t+[.08,1.57,2.99][j],2,54-j*5)
        if i%4 in [0,1]:note(4,k-12,t+[.08,1.57,2.99][j],[1.45,1.4,1.12][j],54)
    if i>6 and i<14:note(15,[d,d+7],t+.4,3.2,28)
    note(6,b,t+3.74,.82,35)
x=render(77,.68)
x[:5*R]+=x[72*R:]*np.linspace(1,0,5*R)[:,None]
save('vault',x[:72*R],.69)
for i,lead in enumerate([60,53,69]):
    for j,k in enumerate([38,38,45,50,41,41,48,53,34,41,45,46,33,40,45,49]):
        t=j*.193
        note(0,[k,k+12],t,.137,62+(j%4==0)*22+j)
        if j%2==0:note(7,k,t,.22,69+j*2)
        if j%4==0:note(9,36,t,.25,84)
    note(3,[50,57],.04,1.02,84);note(8,[41,48],1.48,.44,91)
    note(1,[57,62,65],.34,2.63,75)
    note(2,[57,65,69],1.28,1.7,72)
    note(10,[lead,lead+5],2.08,.49,67)
    note(10,[lead+2,lead+7],2.6,.56,85)
    note(14,38,3.75,1.18,99)
    note(3,[38,50,57],3.75,1.44,103)
    note(0,[50,53,62],3.75,1.57,78)
    note(7,38,3.75,.88,119)
    note(2,[57,65],3.84,1.39,71)
    x=render(7,.51);x[-R:]*=np.linspace(1,0,R)[:,None];save('siege'+str(i),x)
for i,(root,third) in enumerate([(38,53),(34,53),(36,52),(38,54)]):
    t=i*1.42
    note(3,[root+12,third,root+19],t,1.38 if i<3 else 3,88)
    note(1,[root,third+12,root+19],t,1.45 if i<3 else 3.6,80)
    note(2,[third,root+19],t,1.45 if i<3 else 3,70)
    note(7,root,t,.72,109)
    if i==3:note(13,62,t,2,90)
x=render(10,.54);x[-R:]*=np.linspace(1,0,R)[:,None];save('crown',x)
