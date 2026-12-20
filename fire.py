"""Render stereo fire layers with independent repetition periods and a one-shot flare."""
import subprocess
import numpy as np
from scipy import signal
from pathlib import Path

rng = np.random.default_rng(72641)
rate = 44100
out = Path("dist/sound")
out.mkdir(exist_ok=True)

def band(n, lo, hi):
    sos = signal.butter(2, [lo, hi], fs=rate, btype="band", output="sos")
    z = signal.sosfilt(sos, rng.normal(size=n))
    return z / (z.std() + 1e-9)

def pan(p):
    return np.sqrt([1-p, 1+p])

def render(name, seconds, peak, loop=True):
    n = rate * (seconds + int(loop))
    t = np.arange(n) / rate
    x = np.zeros((n, 2))
    if name != "embers":
        # Low correlated pressure, two independently breathing beds of flame.
        for p in [-.75, .74]:
            wind = np.exp(.3*np.tanh(band(n,.18,1.2))+.17*np.tanh(band(n,3,12)))
            flame = band(n,65,205) + .48*band(n,210,585) + .15*band(n,730,2200)
            flame += .05*band(n,2800,8100)
            x += (wind*flame)[:,None]*pan(p)
        x += .63*band(n,48,124)[:,None]
        if not loop:
            x *= ((1-np.exp(-t*51))*np.exp(-t*2.7))[:,None]
            x += (.8*band(n,235,1900)*np.exp(-t*6))[:,None]
    if name != "hearth":
        # Splitting wood produces a hollow initial pop and smaller nearby snaps.
        for a in rng.uniform(0, n/rate, int(n/rate*11)):
            p = rng.uniform(-.86,.86)
            size = rng.uniform(.1,1)**2
            for j in range(1+rng.poisson(2.4)):
                start = int(rate*(a+(0 if not j else rng.exponential(.045))))
                count = min(int(rate*(.04+size*.1)), n-start)
                if count < 40: continue
                u = np.arange(count)/rate
                f = rng.uniform(320,790)/(size+.46)
                body = np.sin(2*np.pi*f*u*(1-.7*u))*np.exp(-u*142)
                snap = band(count,1100,9500)*np.exp(-u*rng.uniform(280,890))
                tail = band(count,490,3200)*np.exp(-u/(.004+.021*size))
                y = (body+.81*snap+.27*tail)*(1-np.exp(-u*6900))
                gain = (.12+size)*rng.uniform(.53,1)/(1+j*.42)
                if not loop: gain *= 3.5*np.exp(-a*1.7)
                x[start:start+count] += gain*y[:,None]*pan(p)
        # Reflections from the opposite walls.
        for ms,g in [(31,.13),(59,.089),(93,.062),(143,.042)]:
            k = round(rate*ms/1000)
            x[k:] += g*x[:-k,::-1]
    if loop:
        theta = np.linspace(0,np.pi/2,rate)[:,None]
        x[:rate] = x[:rate]*np.sin(theta)+x[-rate:]*np.cos(theta)
        x = x[:-rate]
    else:
        x[:220] *= np.linspace(0,1,220)[:,None]
        x[-4410:] *= np.linspace(1,0,4410)[:,None]
    x = np.tanh(x/(np.max(np.abs(x))*.53))*peak
    subprocess.run(["ffmpeg","-loglevel","error","-y","-f","f32le","-ar",str(rate),"-ac","2",
                    "-i","-","-b:a","192k",str(out/(name+".mp3"))],input=x.astype("<f4").tobytes(),check=True)

render("hearth",23,.52)
render("embers",17,.68)
render("flare",3,.84,False)
