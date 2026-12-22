import math,re,sys
import motion as BM
from motion import *
n=round((T1+.35)*FPS); D=n/FPS
G=GR; cl=lambda x:max(0,min(1,x))
tpass=lambda s:next(i/300 for i in range(3000) if pos(i/300)[0]>=s)
def spring(u,amp=.35,f=20,d=7): return 1-math.exp(-d*u)*math.cos(f*u)*1 if amp is None else 1+amp*math.exp(-d*u)*math.sin(f*u)
mix=lambda c:"#%02x%02x%02x"%tuple(round(lerp(a,b,c)) for a,b in zip((255,)*3,(0x1f,0xa9,0x71)))
tA=tpass(DOT+70); tB=tpass(DOT); tC=tpass(DOT+45)
def dot(v,t):   # cx, cy, rx, ry, colour, ring radius, ring opacity
    h,_=pos(t); x,y=138,62; ring=(19,0)
    if v=="A":
        g=3.3*sm(h-DOT,8,45); c=sm(t,tA-.12,tA+.05); u=(t-tA)/.62
        if u<=0: r=lerp(g,6.5,c); return x,y,r,r,mix(c),*ring
        if u<1:
            r=lerp(6.5,19,sm(u,0,.6)); k=.2*abs(1-2*u); return x,y-58*4*u*(1-u),r*(1-k*.8),r*(1+k),G,*ring
        w=t-tA-.62; k=.20*math.exp(-7.5*w)*math.cos(19*w); return x,y+19*k*.6,19*(1+k*.75),19*(1-k),G,*ring
    if v=="B":
        px,py=at(min(max(h,0),DOT),1); r=14*sm(t,T0-.1,T0+.12); w=t-tB
        if w>0: r=lerp(14,19,1-math.exp(-9*w)*math.cos(17*w))
        k=0
        return px,py,r,r,G,*ring
    g=3.3*sm(h-DOT,8,45); w=t-tC
    if w<=0: return x,y,g,g,"#ffffff",*ring
    r=lerp(3.3,19,1-math.exp(-7*w)*math.cos(15*w)); c=sm(w,0,.12)
    for t0 in (tC+.12,TE+.02):
        z=cl((t-t0)/.75)
        if 0<z<1: ring=(lerp(17,46,1-(1-z)**2.5),.55*(1-z)**1.5)
    z=t-TE; r+=3.2*math.sin(math.pi*cl(z/.32)) if z>0 else 0
    return x,y,r,r,mix(c),*ring
cut=lambda s:re.sub(r'<circle cx="138\.0" cy="62\.0"[^>]*/>','',s)
def fr(v,t):
    B_=frame(t); i=B_.rindex("<circle"); j=B_.index("/>",i)+2; x,y,a,b,c,R_,o=dot(v,t)
    d=f'<circle cx="138" cy="62" r="{R_:.1f}" fill="none" stroke="{G}" stroke-width="5" opacity="{o:.3f}"/><ellipse cx="{x:.2f}" cy="{y:.2f}" rx="{a:.2f}" ry="{b:.2f}" fill="{c}"/>'
    return B_[:i]+d+B_[j:]
def svg(v):
    BM.T1=D; s=BM.smil(); i=s.index('<circle cx="138"'); j=s.index("</circle>",i)+9; Q=[dot(v,k/30) for k in range(round(D*30)+1)]
    an=lambda a,l:f'<animate attributeName="{a}" dur="{D:.3f}s" fill="freeze" values="{";".join(l)}"/>'
    d=f'<circle cx="138" cy="62" r="19" fill="none" stroke="{G}" stroke-width="5" opacity="0">{an("r",[f"{q[5]:.1f}" for q in Q])}{an("opacity",[f"{q[6]:.2f}" for q in Q])}</circle>'
    d+=f'<ellipse cx="138" cy="62" rx="19" ry="19" fill="{G}">'+"".join(an(a,[f"{q[k]:.1f}" for q in Q]) for k,a in enumerate(("cx","cy","rx","ry")))+an("fill",[q[4] for q in Q])+"</ellipse>"
    return s[:i]+d+s[j:]
NM={"A":"A  Kipattan","B":"B  Vezeti a vonalat","C":"C  Hullámot vet"}
FW,FH=868,1260; COL=4; PARTS=4
def full(t): return "".join(f'<svg y="{i*420}" width="868" height="420" viewBox="0 0 {W} {H}">{fr(v,t)}<text x="22" y="34" font-size="17" fill="#888" font-family="Avenir Next">{NM[v]}</text></svg>' for i,v in enumerate("ABC"))
if __name__=="__main__":
    for v in "ABC": open(f"perecix-pont-{v}.svg","w").write(svg(v))
    for p in range(PARTS):
        ids=list(range(n))[p::PARTS]; rows=-(-len(ids)//COL)
        b="".join(f'<svg x="{(i%COL)*FW}" y="{(i//COL)*FH}" width="{FW}" height="{FH}">{full(j/FPS)}</svg>' for i,j in enumerate(ids))
        open(f"f{p}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{FW*COL}" height="{FH*rows}"><rect width="100%" height="100%" fill="#fff"/>{b}</svg>'); open(f"h{p}","w").write(f"{FW*COL},{FH*rows}")
    pk={"A":[tA-.05,tA+.1,tA+.3,tA+.5,tA+.64,tA+.8,2.4,D],"B":[.25,.4,tB,tB+.12,tB+.25,1.6,2.4,D],"C":[tC,tC+.12,tC+.25,tC+.45,1.6,TE,TE+.2,D]}
    b="".join(f'<svg x="{i*187}" y="{r_*95}" width="187" height="95" viewBox="0 0 {W} {H}">{fr(v,t)}</svg>' for r_,v in enumerate("ABC") for i,t in enumerate(pk[v]))
    open("pick.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="290"><rect width="1500" height="290" fill="#fff"/>{b}</svg>')
    S=[open(f"perecix-pont-{v}.svg").read() for v in "ABC"]
    open("chk.html","w").write('<body style="margin:0">'+"".join(f'<div style="width:500px;height:242px;float:left">{s}</div>' for s in S)+f'<script>[{tA+.3},{tB+.05},{tC+.3}].forEach((t,i)=>{{const v=document.querySelectorAll("svg")[i];v.pauseAnimations();v.setCurrentTime(t)}})</script>')
