import math, bisect
K,GR,BG="#141414","#1FA971","#FFFFFF"; FPS=30; W,H=620,300; N=60; C=3
FT='font-family="Avenir Next, Nunito, Arial" font-weight="600" letter-spacing="-2"'
sm=lambda t,a,b:(lambda x:x*x*x*(x*(6*x-15)+10))(max(0,min(1,(t-a)/(b-a))))
lerp=lambda a,b,k:a+(b-a)*k
q=math.radians; SQ=1; V=385
# one rope in the shape of a pretzel; its legs are the lines of the x
r=26; TH=15; T=151; LEG=(T-52)*math.sqrt(2); c1=(T+r*.70711,200-T+r*.70711)
e=(c1[0]+r*math.cos(q(TH)),c1[1]+r*math.sin(q(TH))); R=(e[0]-100)/math.cos(q(TH)); cy=e[1]-R*math.sin(q(TH))
raw=[]
def add(f,l):
    n=int(l/.5)
    raw.extend(f(i/n) for i in range(n))
add(lambda k:(52+(T-52)*k,148-(T-52)*k),LEG)
add(lambda k:(c1[0]+r*math.cos(q(-135+(135+TH)*k)),c1[1]+r*math.sin(q(-135+(135+TH)*k))),r*q(135+TH))
add(lambda k:(100+R*math.cos(q(TH+(180-2*TH)*k)),cy+R*math.sin(q(TH+(180-2*TH)*k))),R*q(180-2*TH))
add(lambda k:(200-c1[0]+r*math.cos(q(180-TH+(135+TH)*k)),c1[1]+r*math.sin(q(180-TH+(135+TH)*k))),r*q(135+TH))
add(lambda k:(200-T+(T-52)*k,200-T+(T-52)*k),LEG); raw.append((148,148))
w=[math.exp(-(i/9)**2) for i in range(-18,19)]; sw=sum(w); M=len(raw)     # soften where a line meets an arc
P=[raw[i] if i<19 or i>M-20 else tuple(sum(w[j]*raw[i+j-18][k] for j in range(37))/sw for k in(0,1)) for i in range(M)]
cum=[0]
for a,b in zip(P,P[1:]): cum.append(cum[-1]+math.hypot((a[0]-b[0])*SQ,a[1]-b[1]))   # length on the narrow pretzel: even speed
TOT=cum[-1]
near=lambda x,y,lo,hi:cum[min(range(int(lo*M),int(hi*M)),key=lambda i:(P[i][0]-x)**2+(P[i][1]-y)**2)]
SHORT=near(80,120,0,.3); DOT=near(138,62,0,.3); LAST=near(52,52,.7,1); A=cum[int(M*.32)]; B=cum[int(M*.68)]; L1=near(150,50,0,.3); L2=near(50,50,.7,1)
def at(s,sx):
    s=max(0,min(TOT,s)); i=min(M-2,max(0,bisect.bisect(cum,s)-1)); k=(s-cum[i])/(cum[i+1]-cum[i] or 1)
    return 100+(lerp(P[i][0],P[i+1][0],k)-100)*sx,lerp(P[i][1],P[i+1][1],k)
# speeds: the start of the tail takes over exactly what the head loses, so the motion never slackens
OV,T0=.34,.12
def travel(t,t0,up,dist,down):   # position with cosine ramps at both ends, speed V between
    t-=t0; full=dist/V-(up+down)/2
    if t<=0: return 0
    I=lambda x,d:V*(x/2-d*math.sin(math.pi*x/d)/(2*math.pi))
    if t<up: return I(t,up)
    if t<up+full: return V*(up/2+t-up)
    z=t-up-full
    if z<down: return V*(up/2+full)+V*down/2-I(down-z,down)
    return dist
HE=T0+(.2+TOT/V-(.2+OV)/2+OV); TS=HE-OV; TE=TS+OV+(LAST-SHORT)/V-(OV+.6)/2+.6; T1=TE+.8
def pos(t): return travel(t,T0,.2,TOT,OV),SHORT+travel(t,TS,OV,LAST-SHORT,.6)
SALT=[lerp(L1,A,.55),lerp(A,B,.02),lerp(A,B,.19),lerp(A,B,.81),lerp(A,B,.98),lerp(B,L2,.45)]
class Z: pass
def state(t):
    z=Z(); h,tl=pos(t); z.on=t>T0; sx=lerp(SQ,1,sm(t,TS,TE)); z.h,z.tl=h,tl
    def pc(lo,hi,a=None):
        a=max(tl if a is None else a,lo); b=min(h,hi)
        return ([at(a+(b-a)*i/N,sx) for i in range(N+1)],1) if b-a>.05 else ([at(max(lo,min(hi,a)),sx)]*(N+1),0)
    z.p=[pc(A,B),pc(0,min(L1,SHORT),0),pc(SHORT,L1),pc(0,SHORT,0),pc(SHORT,A),pc(L2,TOT),pc(B,TOT)]
    z.g=[]
    for s in SALT:
        k=sm(h-s,8,45)*sm(s-tl,10,45); z.g.append((*at(s,sx),3.3*k))
    k=sm(h-DOT,8,45); c=sm(h-DOT,60,150); u=max(0,min(1,(h-DOT-90)/190))-1; u=0 if u<=-1 else 1+2.3*u**3+1.3*u*u
    z.d=(*at(DOT,sx),lerp(lerp(3.3*k,6,c),19,u)); z.c="#%02x%02x%02x"%tuple(round(lerp(a,b,c)) for a,b in zip((255,)*3,(0x1f,0xa9,0x71)))
    s=sm(t,TE-.45,TE+.35); z.off=lerp(220,20,s); z.k=.9; z.tx=sm(t,TE+.08,TE+.7); return z
pd=lambda p:"M"+" ".join(f"{x:.1f} {y:.1f}" for x,y in p)
LAY=[(0,0),(1,1),(2,1),(3,0),(4,0),(5,1),(6,0)]   # ring lowest, first leg over it, last leg on top
def frame(t):
    z=state(t); s=""
    for i,g in LAY:
        p,on=z.p[i]
        if on and z.on: s+=f'<path d="{pd(p)}" fill="none" stroke="{BG if g else K}" stroke-width="{33 if g else 22}" stroke-linecap="{"butt" if g else "round"}" stroke-linejoin="round"/>'
    s+="".join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{v:.2f}" fill="#fff"/>' for x,y,v in z.g if v>.05)
    x,y,v=z.d; s+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{v:.2f}" fill="{z.c}"/>'
    return f'<g transform="translate({z.off:.2f} {150-100*z.k:.2f}) scale({z.k:.4f})">{s}</g><text x="{225-24*(1-z.tx):.2f}" y="178" font-size="92" {FT} fill="{K}" opacity="{z.tx:.3f}">perecix</text>'
def smil():
    n=round(T1*30); Q=[state(i/30) for i in range(n+1)]; D=n/30
    an=lambda a,v,tag="animate",x="":f'<{tag} attributeName="{a}" {x} dur="{D:.3f}s" fill="freeze" values="{";".join(v)}"/>'
    s=""; DI='calcMode="discrete"'; TR='type="translate"'; SC='type="scale" additive="sum"'
    for i,g in LAY:
        w_="33" if g else "22"
        s+=f'<path fill="none" stroke="{BG if g else K}" stroke-width="{w_ if Q[-1].p[i][1] else 0}" stroke-linecap="{"butt" if g else "round"}" stroke-linejoin="round" d="{pd(Q[-1].p[i][0])}">{an("d",[pd(z.p[i][0]) for z in Q])}{an("stroke-width",[w_ if z.p[i][1] and z.on else "0" for z in Q],x=DI)}</path>'
    for i in range(len(SALT)): s+='<circle r="0" fill="#fff">'+"".join(an(a,[f"{z.g[i][j]:.1f}" for z in Q]) for j,a in enumerate(("cx","cy","r")))+'</circle>'
    s+=f'<circle cx="138" cy="62" r="19" fill="{GR}">'+"".join(an(a,[f"{z.d[j]:.1f}" for z in Q]) for j,a in enumerate(("cx","cy","r")))+an("fill",[z.c for z in Q])+'</circle>'
    s=f'<g transform="translate(20 60) scale(.9)">{an("transform",[f"{z.off:.1f} {150-100*z.k:.1f}" for z in Q],"animateTransform",TR)}{an("transform",[f"{z.k:.3f}" for z in Q],"animateTransform",SC)}{s}</g>'
    s+=f'<text x="225" y="178" font-size="92" {FT} fill="{K}">perecix{an("opacity",[f"{z.tx:.2f}" for z in Q])}{an("x",[f"{225-24*(1-z.tx):.1f}" for z in Q])}</text>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><rect width="{W}" height="{H}" fill="{BG}"/>{s}</svg>'
n=round(T1*FPS)
if __name__=="__main__":
    v=smil(); open("perecix-v10.svg","w").write(v)
    for part in range(2):
        ids=list(range(n))[part::2]; rows=-(-len(ids)//C); b="".join(f'<svg x="{(i%C)*1240}" y="{(i//C)*600}" width="1240" height="600" viewBox="0 0 {W} {H}">{frame(j/FPS)}</svg>' for i,j in enumerate(ids))
        open(f"f{part}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{1240*C}" height="{600*rows}"><rect width="100%" height="100%" fill="#fff"/>{b}</svg>'); open(f"h{part}","w").write(str(600*rows))
    pick=[.5,.8,1.0,1.25]+[TS+(TE-TS)*i/8 for i in range(9)]+[TE+.2,T1]
    b="".join(f'<svg x="{(i%5)*300}" y="{(i//5)*145}" width="300" height="145" viewBox="0 0 {W} {H}"><rect x="2" y="2" width="{W-4}" height="{H-4}" fill="none" stroke="#ddd"/>{frame(t)}</svg>' for i,t in enumerate(pick))
    open("pick.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="435">{b}</svg>')
    open("chk.html","w").write('<body style="margin:0">'+"".join(f'<div style="width:500px;height:242px;float:left">{v}</div>' for _ in range(3))+f'<script>[{HE-.12},{TS+.7},{T1}].forEach((t,i)=>{{const v=document.querySelectorAll("svg")[i];v.pauseAnimations();v.setCurrentTime(t)}})</script>')
    print(f"head end {HE:.2f} tail {TS:.2f}-{TE:.2f} total {T1:.2f} n {n}"); X=[sum(pos(i/30)) for i in range(n)]
    print([round(b-a,1) for a,b in zip(X,X[1:])])
