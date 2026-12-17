
'use strict';
const assets={wide:'p1.jpg',tall:'p2.jpg',one:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZAAAAISCAAAAADHRMZeAAADxElEQVR42u3cvXIUQQyFUYni/V+5SchM4HIBlq7OFzrzntVsT89PlSRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiR9so76b97+/+9Htsef/gTkGz329RMHEBz5h6wYjxCQHI+EQ1aQRsSEZHnsBwnzWH7IStNYDhLIsRkkkmMpSKjFVpBkjoUg2RybQNIlloEc4VgAckZiA8g1jKEgFxkGgbyq37ci3IaoGXdlPLfV1KTdXkMxC4RH+H1ZQAQEiIAAERCPW5gQIAICREAqebvMhAARECAXH5JP/UzebfMOXyABmebiJoe//pVpP+pIgCBZdh7SQIgAIbJq66SBEAFSNhfLXh2Q//fpumIoIEAE5MzC14QAURBIAxEQII5ZQAQEiIAAKQ/gmBAgAgJEQGTrBIiAABEQIOVWUiAmREDkfVlABASIgAARECACIiBABASIgAARECACIiBABASIgAARECACIiBABASIgAApzxgCKQ/sCIiAABEQILoD0kAEBIhTbyACAkRAgAgIkHLFEIgrhgIiIEAExCpLQIA4DwFiQgREQIA4DwFiQix7gZgQAQEiIAICRECACAgQAQEiIAICRECACAgQAQEiIAICRECACAgQAQEiIAICRECACAgQASkvDijPqQNxyBIQAQFilQXEhAiI8xABASIgAgJEQIAICBABASIgAgJEQIAICBABASIgAgJEQIAICBABASIgAgJEQIAICBABASIgAgJEQIAICBABASIgAgJEQLwmVkCACAgQAZFXjQMRECACAkRAgAiIgAARECACAkRAgAgIEAERECACAkRAgAgIEAERECACAkRAgJQ3AQAxIQKiBJAHREC8nklA5NUaQAQEiIAAERAgAiIgQAQEiIAAKReogJTtdwERECACAkRAgAgIEAERECACUmX7XUDK9RABASIgAgJEXs8ERF4+A0RAgAiILHuBCAiQOechLuEKCBABAVLuOgEiIEAEBIiAABEQIAICxEcARECAlLtOTAgQAXH3u4BcHhATAsQq2YQA8ZtzBqRNiIAAERABATJhGfuACAgQAQEiIGXzK35z0bLXdrpDFhABOXLEMiFAFATyKv4od2BCHpBhH+0DYkZOgLzyoy4g/2JAHhBV+OWCd+T/7Du/5+2QNWt99UzIuOVuA5n2xW4gE48zDWTekb6B7Pit7dsgz3fUmbrzEAEBIiBABASIgAgIEAEBIiBAFA7SCIZNyAeR7u/9DviKSJIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZK+1C+rfE9gNbG8twAAAABJRU5ErkJggg==',two:'data:image/png;base64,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',three:'data:image/png;base64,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'};
const shaders={"pv": "#version 300 es\nprecision highp float;\nprecision highp int;\nuniform vec2 dims;\nuniform vec4 site;\nuniform vec4 touch;\nuniform vec3 brush;\nuniform vec4 times;\nuniform vec3 cell;\nuniform vec3 wavesGPU[8];\n#define anchor site.xy\n#define sc site.z\n#define fs site.w\n#define mid vec2(dims.x*.5,dims.y*.46)\n#define Tm times.y\n#define spin times.z\n#define readCenter vec2(dims.x*.5,dims.y*.457)\n#define sz cell.x\nfloat sat(float a){return clamp(a,0.,1.);}\nfloat U(int n){uint i=uint(n);i^=i>>16;i*=0x7feb352du;i^=i>>15;i*=0x846ca68bu;i^=i>>16;return float(i)*2.3283064365386963e-10;}\nconst float PI=3.14159265,TAU=6.28318531;\nconst vec3 gold=vec3(1.,.54,.146),candle=vec3(1.,.748,.398),ice=vec3(.564,.785,1.),rose=vec3(1.,.29,.225);\nfloat sm(float a,float b,float x){return smoothstep(a,b,x);}\nfloat win(float a,float b,float c,float d,float x){return sm(a,b,x)*(1.-sm(c,d,x));}\nfloat pulse(float t,float c,float w){float u=(t-c)/w;return exp(-u*u);}\nvec2 ang(float a){return vec2(cos(a),sin(a));}\nvec2 rot(vec2 q,float a){return vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));}\nfloat g(vec2 p,vec2 s){vec2 q=p/s;return exp(-dot(q,q));}\nfloat tw(float a){float v=.5+.5*cos(a);return v*v*v*v;}\n\nvec2 clip(vec2 p){return (p/dims-.5)*vec2(2,-2);}\nfloat phase(float t){return spin;}\nfloat zoom(float t){return 1.;}\nvec2 cam(vec2 p,float t){return anchor+(p-vec2(540.,1608.))*vec2(1.,.946)*sc;}\nvec2 top(float t){return cam(vec2(540,467),t);}\nfloat tree(float t){return (1.-sm(11.04,11.95,t)+sm(14.55,15.38,t))*(1.-sm(21.55,22.68,t));}\nvec3 metalCol(float a){return a<.46?gold:a<.77?candle:a<.86?rose:a<.94?vec3(1.,.92,.69):ice;}\n\nout vec3 vCol;out vec2 klass;\nuniform highp sampler2D destinations;\nuniform int offset;\nint indexP;\nvec2 goal(int index){return texelFetch(destinations,ivec2(index%512,index/512),0).xy;}\nint off(){gl_Position=vec4(-3.,-3.,0.,1.);gl_PointSize=1.;vCol=vec3(0);klass=vec2(0);return 0;}\nint dotp(vec2 p,float w,vec3 col,float type,float dir){\n if(w<.16||max(col.x,max(col.y,col.z))<.002)return off();\n float dp=sc*sz;\n if(indexP<3400||indexP>=205000)dp=cell.y*sz;\n if(touch.z>.005&&indexP<198000&&indexP>3399&&times.x<26.6){\n   vec2 dr=p-touch.xy;float v=1.-sat(dot(dr,dr)/(brush.z*brush.z));\n   float h=touch.z*v*v;p+=h*(dr*.29+brush.xy);\n   col+=candle*.44*h;\n }\n if(indexP>=176000&&indexP<187500){\n   for(int i=0;i<8;i++){\n    vec3 wave=wavesGPU[i];\n    if(wave.z<=0.)break;\n    float rd=distance(p,wave.xy)/sc;\n    col+=pulse(rd,wave.z,31.)*candle*.63*(1.-sm(45.,112.,rd));\n   }\n }\n float width=w*dp;\n float diam=max(1.16,width);\n gl_Position=vec4(clip(p),0,1);gl_PointSize=diam;\n vCol=col*min(1.,width*width/(diam*diam));klass=vec2(type,dir);\n return 1;\n}\nint dotp(vec2 p,float w,vec3 col,int kind,float dir){return dotp(p,w,col,float(kind),dir);}\nint dotp(vec2 p,float w,vec3 col,int kind){return dotp(p,w,col,float(kind),0.);}\nint dotp(vec2 p,float w,vec3 col){return dotp(p,w,col,0.,0.);}\nvec2 heart(float a){\n    float s=sin(a);return vec2(16.*s*s*s,-13.*cos(a)+5.*cos(2.*a)+2.*cos(3.*a)+cos(4.*a));\n}\nvec2 confetti(float a,float b,float c,float d,float t){\n    float dt=clamp(t-21.56,0.,7.);\n    float rad=(.13+.97*sqrt(b))*(629.+57.*dt);\n    float aa=a*TAU+dt*(.48+.37*c)+spin*.71+1.25*b;\n    vec2 xy=ang(aa)*vec2(.86,1.16)*rad;\n    xy=rot(xy,-.37*sin(dt*1.4));\n    return mid+xy*vec2(max(dims.x/1110.,fs*.76),max(dims.y/1670.,fs)) + fs*vec2(41.*sin(5.*c+dt),32.*cos(11.*d+dt*1.2));\n}\n\n\n\n// Rounded lobes from the implicit heart surface, sampled along unit rays.\nvec3 bead(vec2 rnd,float scatter){\n float y=rnd.y*2.-1.;\n float w=sqrt(max(0.,1.-y*y));\n vec3 n=vec3(cos(TAU*rnd.x)*w,y,sin(TAU*rnd.x)*w*.66667);\n float q=y*pow(n.x*n.x+.1125*n.z*n.z,1./3.);\n float R=1.;\n for(int i=0;i<5;++i)R=sqrt(1.+q*pow(max(.18,R),1.66666667));\n return n*(R+scatter);\n}\nvec3 beadNormal(vec3 p){\n float c=pow(max(.00001,p.x*p.x+.1125*p.z*p.z),1./3.);\n float k=p.y/(3.*c*c);\n return normalize(vec3(2.*p.x*(1.-k),2.*p.y-c,4.5*p.z-.225*p.z*k));\n}\nvec3 turn(vec3 p,float yaw,float pitch){\n p.xz=rot(p.xz,-yaw);p.yz=rot(p.yz,pitch);return p;\n}\n\nint points(int id,float t){\n    float a=U(id*9+1),b=U(id*9+2),c=U(id*9+3),d=U(id*9+4),e=U(id*9+5),h=U(id*9+6),j=U(id*9+7),k=U(id*9+8);\n    float gl=tw((1.9+c*3.4)*Tm+a*17.);\n    float last=sm(25.15,28.,t);\n    vec3 co=metalCol(h);\n    if(id<3400){\n        vec2 p=dims*vec2(a,.772*b)+vec2(5.*sin(.31*t),3.*cos(.22*t))*d;\n        float w=.8+1.67*e;\n        float l=(.12+.88*gl)*(.1+d*.7)*(1.-last*.83*g(p-mid,vec2(500,650)));\n        if(k>.974)return dotp(p,10.+22.*gl,mix(ice,candle,h)*l*1.46,1,.17);\n        return dotp(p,w,mix(ice,candle,h)*l);\n    }\n    if(id<34800){\n        float theta=TAU*a+Tm*(.053+.054*c)+b*.4;\n        float radius=sqrt(b)*840.;\n        if(k>.58)radius*=radius/800.;\n        if(k<.35)radius=abs((b+c-1.)*421.)+136.;\n        if(k<.15)radius=375.+102.*floor(b*2.99)+12.*(c-.5)+19.*sin(3.*theta+Tm);\n        vec2 p=anchor+sc*ang(theta)*vec2(max(1.,dims.x/(1370.*sc)),.165)*radius;\n        p.y+=sc*(sin(theta*10.+4.*Tm+radius*.012)*4.+(d-.5)*radius*.10);\n        if(k>.87)p.y+=sc*290.*j*j;\n        float light=(.16+gl*1.52)*(.12+e*1.21)*(1.-.6*last)*sm(-.48,.8,t);\n        light*=.68+.6*tree(t)+.42*pulse(t,15.19,.66);\n        float size=.74+2.69*h*h;\n        if(k>.87)light*=.5;\n        if(k<.15){light*=1.58;p.y-=sc*27.;;co=mix(candle,gold,a);}\n        if(abs(p.x-anchor.x)<sc*74. && p.y<anchor.y+8.*sc)light*=.12; if(e>.985)return dotp(p,11.+20.*gl,co*light*1.5,1,.14);\n        return dotp(p,size,co*light);\n    }\n\n    if(id<57000){\n        // Cylindrical fibres, flared roots and three spirals of points.\n        float h0=a;\n        float theta=b*TAU+spin+.035*sin(6.*a+10.*c);\n        float R=(36.+12.*a+19.*pow(a,9.))*(.58+.49*d);\n        bool thread=(id<39500);\n        if(thread){theta=TAU*a*2.82+spin;R+=8.;}\n        float l=sin(theta);\n        vec2 p=anchor+vec2(R*cos(theta),mix(-235.,1.,h0)+l*R*.19+(e-.5)*8.)*sc;\n        float w=2.04+2.48*c;\n        vec3 brown=mix(vec3(.58,.20,.038),vec3(1.,.56,.13),h);\n        vec3 rgb=brown*(.186+.56*gl+.39*pow(d,9.))*(.18+.8*sm(-.95,.65,l))*(.68+.56*a);\n        if(thread)rgb=candle*(.25+gl*.69)*sm(-.1,.9,l);\n        if(k>.966)rgb=candle*(.38+gl*1.51);\n        float fade=1.;\n        if(t>10.8&&t<16.){\n           float v=sm(11.+.38*c,11.91+.06*d,t)*(1.-sm(14.55+.19*h,15.27+.32*b,t));\n           p=mix(p,mid+sc*ang(c*TAU)*d*201.,v);\n           fade=1.-v;\n        }else if(t>21.32){\n           float v=sm(21.63+.24*a+.19*k,22.86+d*.32,t);\n           p=mix(p,confetti(a,b,c,d,t),v);\n           rgb=mix(rgb,co*(.32+gl),v);fade=1.-sm(23.21+.79*d,25.8+.42*c,t);\n        }\n        return dotp(p,w,rgb*fade*(1.-.94*sm(23.1,24.35,t)));\n    }\n    if(id<140000){\n        if((t>11.99&&t<14.55)||t>28.5)return off();\n        int n=(id-57000)/88;\n        float z=U(94*n+1),v=U(94*n+2),q=U(94*n+3);\n        float layer=floor(13.*sqrt(z));\n        float phi=phase(t)+TAU*v+(.5-c)*.21+(.6-a)*.12;\n        float f=.19+.81*sqrt(b);\n        float y=(.24+layer+.87*f+.29*(q-.5)+.27*(a-.5))/13.8;\n        float radius=(.025+pow((layer+1.)/13.,.96))*(363.+75.*(q-.5))*f;\n        vec2 u=ang(phi);\n        vec2 p=cam(vec2(540.+u.x*radius,504.+y*900.+u.y*radius*.163-33.*f*f*f+8.*sin(v*94.)),t);\n        float lit=sm(.06,.99,(t*.19-(1.-y)+.3)*1.77);\n        p+=sc*ang(TAU*k)*(1.-lit)*(1.-lit)*418.;\n        float flash=tw(Tm*3.-y*13.+v*7.);\n        vec3 col=mix(vec3(.033,.215,.138),vec3(.21,.475,.246),d)*(.52+flash*1.2);\n        if(e>.73)col=metalCol(j)*(.174+gl*.98)*1.26;\n        if(e>.952)col=candle*(.76+gl*2.1);\n        float intensity=lit*(.32+.68*sm(-1.,.61,u.y))*(.44+.52*f)*(.86+.39*sm(14.,15.5,t));\n        float w=1.54+d*2.67;\n        if(t<16.){\n            float cut=sm(11.02+h*.34,11.88+h*.12,t)*(1.-sm(14.56+.15*a,15.26+.31*h,t));\n            p=mix(p,mid+(p-mid)*.3+sc*ang(a*TAU)*d*100.,cut)+ang(e*TAU)*sin(PI*cut)*120.*sc;\n            intensity*=(1.-cut);\n        }\n        if(t>21.35){\n            float v0=sm(21.41+y*.32+h*.29,22.62+.56*e,t);\n            p=mix(p,confetti(a,b,c,d,t),v0);\n            float z0=sm(23.+h,26.24+1.93*e,t);\n            p+=ang(TAU*a)*z0*559.*sc;\n            col=mix(col,co*(.61+1.89*gl),v0);intensity=mix(intensity,.75,v0)*(1.-z0);\n        }\n        return dotp(p,w,col*intensity*(1.-.895*sm(23.1,24.35,t)));\n    }\n\n    if(id<176000){\n        int n=id-140000;\n        float v=a,phi=phase(t)+TAU*(4.65*v-.13);\n        vec2 u=ang(phi);\n        float edge=(j>.5?1.:-1.);\n        float border=(h>.69)?edge*(.98+.06*(d-.5)):(b-.5)*2.;\n        float radius=(30.+388.*v)*(1.+(c-.5)*.053+.021*border);\n        vec2 p=cam(vec2(540.+radius*u.x,515.+886.*v+u.y*radius*.19+border*(5.+23.*v)+sin(phi*2.)*7.),t);\n        float gate0=sm(.14+5.36*(1.-v),1.22+5.32*(1.-v),t);\n        float light=(.13+.86*sm(-.80,.83,u.y))*(.43+.93*gl)*(.5+.7*e)*gate0;\n        p+=ang(k*TAU)*(1.-gate0)*133.*j*sc;\n        vec3 col=mix(vec3(1.,.402,.068),vec3(1.,.861,.57),h);\n        if(h>.69)light*=1.53;\n        float size=1.38+1.86*d+1.31*v;light*=1.17+2.85*v;\n\n        if(t>10.82&&t<15.61){\n            float morph=sm(10.9+b*.24,11.94+.14*d,t)*(1.-sm(14.55+.24*b,15.22+.36*d,t));\n            float f=sm(12.62+.14*e,12.986+.13*c,t),g2=sm(13.62+.14*e,13.986+.13*c,t);\n            float jitter=sin(f*PI)+sin(g2*PI);\n            vec2 digit=mix(mix(goal(n+36000),goal(n+72000),f),goal(n+108000),g2);\n            digit=mid+fs*digit*(1.+.045*sin((t+.5)*TAU)) +fs*ang(TAU*h)*((1.-k)*5.+jitter*(41.+132.*k));\n            p=mix(p,digit,morph)+ang(TAU*j)*sc*sin(morph*PI)*(125.+k*253.);\n            light=mix(light,(.19+gl*1.36)*(.34+e)*(.91+.43*tw(TAU*t)),morph);\n            col=mix(col,co,morph);\n            size=mix(size,1.1+2.1*e,morph);\n        }\n        if(t>21.29){\n            float burst=sm(21.36+.44*a+.24*k,22.73+d*.36,t);\n            float collect=sm(22.73+.50*b,23.96+.48*e,t);\n            float gather=sm(25.08+.81*k,26.93+(.3+.55*(goal(n).x+540.)/1080.)*h,t);\n            vec2 star=confetti(a,b,c,d,t);\n            float yaw=times.w;\n            float pitch=.123+.119*sin(Tm*1.27);\n            vec3 seed=bead(vec2(b,a),.021*(d-.5)+.093*(e-.5)*pow(j,6.));\n            vec3 normal=turn(beadNormal(seed),yaw,pitch);\n            seed.y-=.21*pow(max(0.,seed.y),2.)*exp(-13.*seed.x*seed.x);\n            vec3 beadPos=turn(seed,yaw,pitch);\n            float depth=1./(1.-.184*beadPos.z);\n            float beat=1.+.049*tw(Tm*4.52)+.023*tw(Tm*4.52-1.76);\n            float dist=324.*beat*depth;\n            vec2 hv=mid+fs*(beadPos.xy*vec2(1.,-.95)*dist+vec2(0.,-9.));\n            float facing=sm(-.26,.34,normal.z);\n            float rim=pow(1.-abs(normal.z),2.2);\n            float day=max(dot(normal,normalize(vec3(-.48,.68,.54))),0.);\n            float shine=pow(max(dot(normal,normalize(vec3(-.51,.53,.68))),0.),14.);\n            float spec=pow(max(dot(normal,normalize(vec3(.56,.29,.79))),0.),27.);\n            float sparkle=tw(5.67*Tm+91.*a);\n            vec3 rosy=mix(vec3(.93,.018,.091),vec3(1.,.21,.254),day);\n            vec3 pinkTint=mix(rosy,vec3(1.,.64,.36),.48*rim+.21*pow(h,4.));\n            if(h>.938)pinkTint=candle;\n            float hot=(.137+1.18*facing)*(.54+day*1.14+.29*rim);\n            vec3 pearl=(pinkTint*hot+vec3(1.,.55,.35)*(1.24*shine+.74*spec)*facing)*(.69+gl+sparkle*.68);\n            float shineOn=collect*(1.-gather);\n            p=mix(p,star,burst);\n            p=mix(p,hv,collect);\n            p=mix(p,readCenter+fs*(goal(n)+vec2(0.,-290.)+ang(k*6.28+t)*(.17+1.09*e)),gather);\n            p+=fs*sin(gather*PI)*ang(TAU*c+.39*t)*(62.+239.*h);\n            vec3 c1=mix(rose,candle,h*h);\n            col=mix(col,mix(mix(co,c1,collect),mix(gold,candle,j),gather),burst);\n            light=mix(light,(.43+1.78*gl)*(.51+1.18*d)*(1.-.27*collect),burst);\n            light*=1.-.88*sm(27.,28.6,t);\n            size+=.78*burst-1.06*gather;\n            size=mix(size,(2.77+2.78*h)*depth,shineOn);\n            vec3 cbase=mix(col*light,pearl,shineOn);\n            if(n%178==0)return dotp(p,16.+gl*32.,cbase*2.85,1,.39);\n            return dotp(p,size,cbase);\n        }\n        if(n%178==0)return dotp(p,15.+gl*30.,col*light*2.7,1,.39);\n        return dotp(p,size,col*light);\n    }\n    if(id<187800){\n        bool ball=(id>=187500);\n        float v=sqrt(a),phi=phase(t)+b*TAU;\n        if(ball){\n            if(id>=187596)return off();\n            float m=float(id-187500)+.5;\n            v=sqrt(m/96.);phi=phase(t)+m*2.39996;\n        }\n        vec2 u=ang(phi);float r=(24.+v*376.)*(ball?1.:.63+.42*d);\n        vec2 p=cam(vec2(540.+r*u.x,510.+v*906.+r*u.y*.16),t);\n        float l=tree(t)*sm(-.82,.45,u.y)*sm(.0,1.,(t-.3-(1.-v)*4.68-.84*c));\n        l*=.74+.36*sm(14.8,15.42,t);\n        if(ball){\n            if(u.y<-.36)return off();\n            vec3 tint=h<.45?vec3(.93,.034,.045):h<.78?gold:vec3(.94,.777,.556);\n            return dotp(p,(12.+19.*c)*zoom(t)*(.86+.14*v)*sm(0.,.72,l),tint*l,4,h);\n        }\n        if(id<176310){\n            vec3 bulbs=e<.55?candle:e<.76?gold:e<.91?vec3(1.,.156,.031):ice;\n            return dotp(p,24.+61.*j,bulbs*l*(.32+1.67*gl),3,.14);\n        }\n        if(id<176407)return dotp(p,18.+69.*gl,candle*l*(.21+2.4*gl),1,.19);\n        return dotp(p,1.9+3.15*j,co*l*(.21+1.85*gl));\n    }\n\n\n if(id<198000){\n   float k0=floor(10.*a);\n   float u=(mod(k0,2.)<.5?1.:.45),v=1.45-u;\n   vec2 p0=ang(k0*.2*PI-.5*PI)*u,p1=ang((k0+1.)*.2*PI-.5*PI)*v;\n   vec2 q=mix(p0,p1,b)*(e>.66?.992+.055*(h-.5):sqrt(c));\n   float twinkle=1.+.029*sin(Tm*1.94);\n   float d0=sm(21.54,22.68,t);\n   float lift=sm(22.98,24.19,t);\n   vec2 loc=mix(top(t),mix(mid,readCenter-vec2(0.,581.*fs),lift),d0);\n   float radius=mix(72.*sc,47.*fs,d0)*twinkle;\n   float alpha=1.-sm(11.03,11.93,t)+sm(14.61,15.28,t);\n   vec2 p=loc+rot(q,.042*sin(Tm*1.53))*radius;\n   if(id==187800)return dotp(loc,449.-169.*d0,gold*alpha*(.67+.15*gl),2);\n   if(id==187801)return dotp(loc,286.-116.*d0,candle*alpha*(1.56+.56*gl),1,.39);\n   vec3 tint=mix(vec3(1.,.372,.086),vec3(1.,.925,.53),.87*mod(k0,2.));\n   float l=(e>.66?.48:.416)*(.55+gl*.65)*alpha*(1.-.43*d0);\n   return dotp(p,2.1+d*1.7,tint*l);\n }\n\n if(id<205000){\n  vec2 p=top(t)+ang(TAU*b+Tm*(.19+.11*d))*(32.+137.*a)*sc;\n  return dotp(p,1.+2.*k,co*(1.-a)*tree(t)*gl*1.29);\n }\n if(id<210600){\n   float z=pow(c,4.);\n   vec2 p=vec2(fract(a+Tm*(.006+.01*z)),fract(b+Tm*(.014+.066*z)))*(dims+140.*fs)-70.*fs;\n   p.x+=fs*(12.+35.*z)*sin(.67*Tm+9.*b)+touch.w*26.*z;\n   float l=(.12+.56*d)*(.63+.57*gl)*(1.-.95*last*g(p-mid,fs*vec2(536,811)));\n   vec3 col=mix(ice,vec3(1.,.915,.8),e)*l;\n   if(id<205050)return dotp(p,18.+33.*c,col,5,Tm*(.62-d)+a*11.);\n   if(k>.93)return dotp(p,24.+74.*z,col*.39,2);\n   return dotp(p,.78+4.74*z,col);\n }\n if(t<22.2)return off();\n vec2 p=mid+vec2(.63, .74)*dims*ang(a*TAU+.047*Tm)*(.74+.4*b);\n p+=fs*ang(TAU*e+.69*Tm)*31.;\n float l=sm(22.3,27.6,t)*(.22+.76*gl)*d;\n if(id<211350){\n   p=readCenter+fs*(goal((id*47)%36000)-vec2(0.,290.)+ang(TAU*b+Tm)*j*7.);\n   if(id%10==1)return dotp(p,10.+19.*gl,candle*gl*l*.86,1,.12);\n }\n if(id%121==0)return dotp(p,22.+22.*gl,candle*l,1,.12);\n return dotp(p,1.+2.6*k,co*l);\n}\nvoid main(){indexP=gl_VertexID+offset;int t0=points(indexP,times.x);}\n", "pf": "#version 300 es\nprecision highp float;\nprecision highp int;\nuniform vec2 dims;\nuniform vec4 site;\nuniform vec4 touch;\nuniform vec3 brush;\nuniform vec4 times;\nuniform vec3 cell;\nuniform vec3 wavesGPU[8];\n#define anchor site.xy\n#define sc site.z\n#define fs site.w\n#define mid vec2(dims.x*.5,dims.y*.46)\n#define Tm times.y\n#define spin times.z\n#define readCenter vec2(dims.x*.5,dims.y*.457)\n#define sz cell.x\nfloat sat(float a){return clamp(a,0.,1.);}\nfloat U(int n){uint i=uint(n);i^=i>>16;i*=0x7feb352du;i^=i>>15;i*=0x846ca68bu;i^=i>>16;return float(i)*2.3283064365386963e-10;}\nconst float PI=3.14159265,TAU=6.28318531;\nconst vec3 gold=vec3(1.,.54,.146),candle=vec3(1.,.748,.398),ice=vec3(.564,.785,1.),rose=vec3(1.,.29,.225);\nfloat sm(float a,float b,float x){return smoothstep(a,b,x);}\nfloat win(float a,float b,float c,float d,float x){return sm(a,b,x)*(1.-sm(c,d,x));}\nfloat pulse(float t,float c,float w){float u=(t-c)/w;return exp(-u*u);}\nvec2 ang(float a){return vec2(cos(a),sin(a));}\nvec2 rot(vec2 q,float a){return vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));}\nfloat g(vec2 p,vec2 s){vec2 q=p/s;return exp(-dot(q,q));}\nfloat tw(float a){float v=.5+.5*cos(a);return v*v*v*v;}\n\nvec2 clip(vec2 p){return (p/dims-.5)*vec2(2,-2);}\nfloat phase(float t){return spin;}\nfloat zoom(float t){return 1.;}\nvec2 cam(vec2 p,float t){return anchor+(p-vec2(540.,1608.))*vec2(1.,.946)*sc;}\nvec2 top(float t){return cam(vec2(540,467),t);}\nfloat tree(float t){return (1.-sm(11.04,11.95,t)+sm(14.55,15.38,t))*(1.-sm(21.55,22.68,t));}\nvec3 metalCol(float a){return a<.46?gold:a<.77?candle:a<.86?rose:a<.94?vec3(1.,.92,.69):ice;}\nin vec3 vCol; in vec2 klass;out vec4 tint;\nfloat seg(vec2 p,vec2 a,vec2 b){vec2 x=p-a,r=b-a;return length(x-r*sat(dot(x,r)/dot(r,r)));}\nvec4 light(vec2 pos){    vec2 q=2.*pos-1.;float r=dot(q,q);\n    if(r>1.)discard;\n    float x=1.-r;\n    float v=x*x;\n    if(klass.x==1.){\n        vec2 u=abs(rot(q,klass.y));\n        vec2 k=abs(rot(q,klass.y+.785));\n        v=exp(-68.*r)*1.45+pow(x,2.)*(exp(-79.*min(u.x,u.y))+exp(-144.*min(k.x,k.y))*.43)+.062*x*x;\n    }else if(klass.x==2.)v=exp(-r*4.8)*x*x;\n    else if(klass.x==3.)v=2.4*exp(-r*294.)+.59*exp(-r*46.)+.137*exp(-r*4.5)*x*x;\n    else if(klass.x==4.){\n        vec3 n=vec3(q,sqrt(1.-r));\n        vec3 L=normalize(vec3(-.53,-.67,.49));\n        float lit=.097+.98*max(dot(n,L),0.);\n        float edge=pow(1.-n.z,2.);\n        float spec=pow(max(dot(n,normalize(vec3(-.35,-.47,1.))),0.),39.);\n        float spec2=pow(max(dot(n,normalize(vec3(.47,-.23,.36))),0.),95.);\n        vec3 col=vCol*lit+spec*vec3(2.,1.58,1.19)+candle*(edge*.82+spec2);\n        col+=.36*gold*exp(-pow(abs(q.y-.63+r*.21)*8.,2.));\n        float a=sm(0.,.18,x);\n        return vec4(col*a,a);\n    }else if(klass.x==5.){\n        float angle=abs(fract((atan(q.y,q.x)+klass.y)*3./PI+.5)-.5)*PI/3.;\n        vec2 p=ang(angle)*sqrt(r);\n        float dist=min(p.y,seg(p,vec2(.42,0.),vec2(.61,.21)));\n        dist=min(dist,seg(p,vec2(.65,0.),vec2(.82,.16)));\n        v=(1.-sm(.018,.079,dist))*(1.-sm(.84,1.,p.x))+.107*x*x;\n    }\n    return vec4(vCol*v,0.);\n}\nvoid main(){tint=light(gl_PointCoord);}", "vs": "#version 300 es\nprecision highp float;\nout vec2 uv;\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}\n", "sky": "#version 300 es\nprecision highp float;\nprecision highp int;\nuniform vec2 dims;\nuniform vec4 site;\nuniform vec4 touch;\nuniform vec3 brush;\nuniform vec4 times;\nuniform vec3 cell;\nuniform vec3 wavesGPU[8];\n#define anchor site.xy\n#define sc site.z\n#define fs site.w\n#define mid vec2(dims.x*.5,dims.y*.46)\n#define Tm times.y\n#define spin times.z\n#define readCenter vec2(dims.x*.5,dims.y*.457)\n#define sz cell.x\nfloat sat(float a){return clamp(a,0.,1.);}\nfloat U(int n){uint i=uint(n);i^=i>>16;i*=0x7feb352du;i^=i>>15;i*=0x846ca68bu;i^=i>>16;return float(i)*2.3283064365386963e-10;}\nconst float PI=3.14159265,TAU=6.28318531;\nconst vec3 gold=vec3(1.,.54,.146),candle=vec3(1.,.748,.398),ice=vec3(.564,.785,1.),rose=vec3(1.,.29,.225);\nfloat sm(float a,float b,float x){return smoothstep(a,b,x);}\nfloat win(float a,float b,float c,float d,float x){return sm(a,b,x)*(1.-sm(c,d,x));}\nfloat pulse(float t,float c,float w){float u=(t-c)/w;return exp(-u*u);}\nvec2 ang(float a){return vec2(cos(a),sin(a));}\nvec2 rot(vec2 q,float a){return vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));}\nfloat g(vec2 p,vec2 s){vec2 q=p/s;return exp(-dot(q,q));}\nfloat tw(float a){float v=.5+.5*cos(a);return v*v*v*v;}\n\nvec2 clip(vec2 p){return (p/dims-.5)*vec2(2,-2);}\nfloat phase(float t){return spin;}\nfloat zoom(float t){return 1.;}\nvec2 cam(vec2 p,float t){return anchor+(p-vec2(540.,1608.))*vec2(1.,.946)*sc;}\nvec2 top(float t){return cam(vec2(540,467),t);}\nfloat tree(float t){return (1.-sm(11.04,11.95,t)+sm(14.55,15.38,t))*(1.-sm(21.55,22.68,t));}\nvec3 metalCol(float a){return a<.46?gold:a<.77?candle:a<.86?rose:a<.94?vec3(1.,.92,.69):ice;}\n\nin vec2 uv;out vec4 result;\nuniform sampler2D source;\nuniform sampler2D map1;\nuniform sampler2D map2;\nuniform sampler2D map3;\n\nvoid main(){\n vec2 st=vec2(uv.x,1.-uv.y),p=st*dims;\n float t=times.x;\n float reveal=sm(25.,28.4,t);\n vec3 c=texture(source,st).rgb*vec3(.686,.689,.757);\n vec2 delta=(p-anchor)/sc;\n float haze=(.084+.019*sin(Tm*.628))*tree(t);\n c+=vec3(1.,.326,.087)*haze*g(delta+vec2(0.,567.),vec2(369.,705.));\n c+=rose*.062*g(delta+vec2(0.,110.),vec2(638.,210.))*(1.-.6*reveal);\n c+=gold*(.06+.102*tree(t))*g(delta,vec2(453.,53.));\n float y=(delta.y+1050.)/867.;\n float shade=(1.-sm(.46,1.14,abs(delta.x)/(44.+365.*sat(y))))*win(-.02,.1,.893,1.02,y)*tree(t);\n c=mix(c,vec3(.007,.035,.043),.88*shade);\n c*=1.-reveal*g((p-mid)/fs,vec2(624.,730.))*.66;\n c+=vec3(.117,.037,.069)*reveal*g((p-readCenter)/fs+vec2(0.,390.),vec2(495.,278.))*.64;\n result=vec4(c,1.);\n}\n", "post": "#version 300 es\nprecision highp float;\nprecision highp int;\nuniform vec2 dims;\nuniform vec4 site;\nuniform vec4 touch;\nuniform vec3 brush;\nuniform vec4 times;\nuniform vec3 cell;\nuniform vec3 wavesGPU[8];\n#define anchor site.xy\n#define sc site.z\n#define fs site.w\n#define mid vec2(dims.x*.5,dims.y*.46)\n#define Tm times.y\n#define spin times.z\n#define readCenter vec2(dims.x*.5,dims.y*.457)\n#define sz cell.x\nfloat sat(float a){return clamp(a,0.,1.);}\nfloat U(int n){uint i=uint(n);i^=i>>16;i*=0x7feb352du;i^=i>>15;i*=0x846ca68bu;i^=i>>16;return float(i)*2.3283064365386963e-10;}\nconst float PI=3.14159265,TAU=6.28318531;\nconst vec3 gold=vec3(1.,.54,.146),candle=vec3(1.,.748,.398),ice=vec3(.564,.785,1.),rose=vec3(1.,.29,.225);\nfloat sm(float a,float b,float x){return smoothstep(a,b,x);}\nfloat win(float a,float b,float c,float d,float x){return sm(a,b,x)*(1.-sm(c,d,x));}\nfloat pulse(float t,float c,float w){float u=(t-c)/w;return exp(-u*u);}\nvec2 ang(float a){return vec2(cos(a),sin(a));}\nvec2 rot(vec2 q,float a){return vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));}\nfloat g(vec2 p,vec2 s){vec2 q=p/s;return exp(-dot(q,q));}\nfloat tw(float a){float v=.5+.5*cos(a);return v*v*v*v;}\n\nvec2 clip(vec2 p){return (p/dims-.5)*vec2(2,-2);}\nfloat phase(float t){return spin;}\nfloat zoom(float t){return 1.;}\nvec2 cam(vec2 p,float t){return anchor+(p-vec2(540.,1608.))*vec2(1.,.946)*sc;}\nvec2 top(float t){return cam(vec2(540,467),t);}\nfloat tree(float t){return (1.-sm(11.04,11.95,t)+sm(14.55,15.38,t))*(1.-sm(21.55,22.68,t));}\nvec3 metalCol(float a){return a<.46?gold:a<.77?candle:a<.86?rose:a<.94?vec3(1.,.92,.69):ice;}\n\nin vec2 uv;out vec4 result;\nuniform sampler2D source;\nuniform sampler2D map1;\nuniform sampler2D map2;\nuniform sampler2D map3;\n\nvoid main(){\n vec2 p=vec2(uv.x,1.-uv.y)*dims;\n vec3 color=texture(source,uv).rgb+.39*texture(map1,uv).rgb+.31*texture(map2,uv).rgb+.33*texture(map3,uv).rgb;\n float y=(p.y-anchor.y)/sc,t=times.x;\n if(y>0.){\n   float a=sin(y*.593+Tm*2.6+sin(p.x*.031+Tm)*.75);\n   vec2 u=vec2(p.x+sc*(sin(y*.386+Tm*2.)*(11.+.106*y)+sin(y*.91-Tm)*6.),anchor.y-sc*(1.91*y-(.024*y+5.)*a))/dims;\n   u.y=1.-u.y;\n   vec3 light=mix(texture(map1,u).rgb,texture(map2,u).rgb,.4)*(.55+.26*a)*exp(-y/292.);\n   color+=light*(1.-.94*sm(23.,26.,t));\n }\n color+=candle*(pulse(t,15.18,.16)*.24+pulse(t,21.84,.23)*.264+pulse(t,26.94,.37)*.06);\n color=1.-exp(-max(vec3(0.),color-.006)*1.035);\n result=vec4(color,1.);\n}\n", "blur": "#version 300 es\nprecision highp float;\nprecision highp int;\nuniform vec2 dims;\nuniform vec4 site;\nuniform vec4 touch;\nuniform vec3 brush;\nuniform vec4 times;\nuniform vec3 cell;\nuniform vec3 wavesGPU[8];\n#define anchor site.xy\n#define sc site.z\n#define fs site.w\n#define mid vec2(dims.x*.5,dims.y*.46)\n#define Tm times.y\n#define spin times.z\n#define readCenter vec2(dims.x*.5,dims.y*.457)\n#define sz cell.x\nfloat sat(float a){return clamp(a,0.,1.);}\nfloat U(int n){uint i=uint(n);i^=i>>16;i*=0x7feb352du;i^=i>>15;i*=0x846ca68bu;i^=i>>16;return float(i)*2.3283064365386963e-10;}\nconst float PI=3.14159265,TAU=6.28318531;\nconst vec3 gold=vec3(1.,.54,.146),candle=vec3(1.,.748,.398),ice=vec3(.564,.785,1.),rose=vec3(1.,.29,.225);\nfloat sm(float a,float b,float x){return smoothstep(a,b,x);}\nfloat win(float a,float b,float c,float d,float x){return sm(a,b,x)*(1.-sm(c,d,x));}\nfloat pulse(float t,float c,float w){float u=(t-c)/w;return exp(-u*u);}\nvec2 ang(float a){return vec2(cos(a),sin(a));}\nvec2 rot(vec2 q,float a){return vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));}\nfloat g(vec2 p,vec2 s){vec2 q=p/s;return exp(-dot(q,q));}\nfloat tw(float a){float v=.5+.5*cos(a);return v*v*v*v;}\n\nvec2 clip(vec2 p){return (p/dims-.5)*vec2(2,-2);}\nfloat phase(float t){return spin;}\nfloat zoom(float t){return 1.;}\nvec2 cam(vec2 p,float t){return anchor+(p-vec2(540.,1608.))*vec2(1.,.946)*sc;}\nvec2 top(float t){return cam(vec2(540,467),t);}\nfloat tree(float t){return (1.-sm(11.04,11.95,t)+sm(14.55,15.38,t))*(1.-sm(21.55,22.68,t));}\nvec3 metalCol(float a){return a<.46?gold:a<.77?candle:a<.86?rose:a<.94?vec3(1.,.92,.69):ice;}\n\nin vec2 uv;out vec4 result;\nuniform sampler2D source;\nuniform sampler2D map1;\nuniform sampler2D map2;\nuniform sampler2D map3;\n\nuniform vec2 dir;\nvoid main(){\n vec3 c=texture(source,uv).rgb*.227;\n c+=.316*(texture(source,uv+dir*1.385).rgb+texture(source,uv-dir*1.385).rgb);\n c+=.0705*(texture(source,uv+dir*3.231).rgb+texture(source,uv-dir*3.231).rgb);\n result=vec4(c,1.);\n}\n"};

function cinemaSetup(){
 const box=document.createElement('canvas'),g=box.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});
 if(!g||!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float')))return null;
 const ops=(vs,fs)=>{
 let p=g.createProgram();
 function compile(type,source){
 const a=g.createShader(type);g.shaderSource(a,source);g.compileShader(a);
 if(!g.getShaderParameter(a,g.COMPILE_STATUS)){console.error(g.getShaderInfoLog(a));throw Error('shader')}
 g.attachShader(p,a);g.deleteShader(a)
 }
 compile(g.VERTEX_SHADER,vs);compile(g.FRAGMENT_SHADER,fs);g.linkProgram(p);
 if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));
 const dict={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){
 let n=g.getActiveUniform(p,i).name;dict[n.split('[')[0]]=g.getUniformLocation(p,n)}
 return {id:p,u:dict}
 };
 const skyLayer=ops(shaders.vs,shaders.sky),spark=ops(shaders.pv,shaders.pf),blur=ops(shaders.vs,shaders.blur),final=ops(shaders.vs,shaders.post);
 function tex(nearest=false){
 const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,nearest?g.NEAREST:g.LINEAR);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,nearest?g.NEAREST:g.LINEAR);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
 return t}
 function upload(image){const t=tex();g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,image);return t}
 const tallMap=upload(imgs.tall),wideMap=upload(imgs.wide);
 const targetData=new Float32Array(512*282*2);
 [targets.main,targets.three,targets.two,targets.one].forEach((a,i)=>targetData.set(a.subarray(0,72000),i*72000));
 const targetsMap=tex(true);g.texImage2D(g.TEXTURE_2D,0,g.RG32F,512,282,0,g.RG,g.FLOAT,targetData);
 let frames=[],w=0,h=0;
 function alloc(m){
 const x=max(1,Math.round(w/m)),y=max(1,Math.round(h/m)),tx=tex();
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,x,y,0,g.RGBA,g.HALF_FLOAT,null);
 const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);
 g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,tx,0);
 if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('cannot create light layer');
 return {x,y,tx,fb}
 }
 function resize(){
 const ratio=max(1,min(2.5,max(D,1.45),sqrt(2.55e6/(W*H))));
 if(w===Math.round(W*ratio)&&h===Math.round(H*ratio))return;
 box.width=w=Math.round(W*ratio);box.height=h=Math.round(H*ratio);
 for(const f of frames){g.deleteTexture(f.tx);g.deleteFramebuffer(f.fb)}
 frames=[1,2,2,5,5,12,12].map(alloc)
 }
 const Wave=new Float32Array(24);
 function bind(f){
 g.bindFramebuffer(g.FRAMEBUFFER,f?f.fb:null);g.viewport(0,0,f?f.x:w,f?f.y:h)
 }
 function sampleAt(p,n,t,index=0){
 g.activeTexture(g.TEXTURE0+index);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(p.u[n],index)
 }
 function tri(){g.drawArrays(g.TRIANGLES,0,3)}
 function filter(a,b,dx,dy){
 bind(b);g.useProgram(blur.id);sampleAt(blur,'source',a.tx);
 g.uniform2f(blur.u.dir,dx/b.x,dy/b.y);tri()
 }
 function placeShader(p,t){
 g.useProgram(p.id);
 const u=p.u;
 if(u.dims)g.uniform2f(u.dims,W,H);
 if(u.site)g.uniform4f(u.site,X,Y,S*z,FS);
 if(u.times)g.uniform4f(u.times,t,T,spin,heartYaw());
 if(u.cell)g.uniform3f(u.cell,w/W,max(S,min(.79,H/1720)),0);
 if(u.touch)g.uniform4f(u.touch,pt.x,pt.y,pt.power,wind);
 if(u.brush)g.uniform3f(u.brush,pt.ux,pt.uy,pt.r)
 }

 function render(time){
 resize();
 let t=time<0?9.65:time<11.81?10.9+time:time<13.54?22.71+(time-11.81)*.09:time<16.12?22.866+(time-13.54)*.856:25.074+(time-16.12)*1.08;
 let [root,a,lo,b,md,c,hi]=frames;
 bind(root);g.disable(g.BLEND);placeShader(skyLayer,t);sampleAt(skyLayer,'source',W/H>=1.1?wideMap:tallMap);tri();
 placeShader(spark,t);sampleAt(spark,'destinations',targetsMap);
 Wave.fill(0);
 waves.forEach((a,i)=>{Wave[i*3]=a.x;Wave[i*3+1]=a.y;Wave[i*3+2]=(T-a.t)*248+.1});
 g.uniform3fv(spark.u.wavesGPU,Wave);
 g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
 const draw=(start,n)=>{g.uniform1i(spark.u.offset,start);g.drawArrays(g.POINTS,0,n)};
 if(t<28.6)draw(0,220000);else {draw(0,34800);draw(187800,32200)}
 g.disable(g.BLEND);
 let f=clamp(w/W*FS,.64,1.5);
 filter(root,a,.76*f,0);filter(a,lo,0,.76*f);
 filter(lo,b,1.44*f,0);filter(b,md,0,1.44*f);
 filter(md,c,2.42*f,0);filter(c,hi,0,2.42*f);
 bind(null);placeShader(final,t);sampleAt(final,'source',root.tx);sampleAt(final,'map1',lo.tx,1);
 sampleAt(final,'map2',md.tx,2);sampleAt(final,'map3',hi.tx,3);tri()
 }
 resize();layer.before(box);box.setAttribute('aria-hidden','true');
 box.addEventListener('webglcontextlost',e=>{e.preventDefault();box.remove();cinema=null});
 return render
}

let soundDesk=null;
const rockets=new Set();
let lastBlast=-10;
function armSound(){
 if(quiet||hidden)return;
 try{
  if(!soundDesk){
   const Audio=window.AudioContext||window.webkitAudioContext;
   if(!Audio)return;
   const context=new Audio({latencyHint:'interactive'});
   const limiter=context.createDynamicsCompressor(),gain=context.createGain();
   limiter.threshold.value=-10;limiter.knee.value=9;limiter.ratio.value=7;limiter.attack.value=.002;limiter.release.value=.17;
   gain.connect(limiter).connect(context.destination);
   soundDesk={context,gain,cache:[]}
  }
  const {context,gain}=soundDesk;
  if(context.state!=='running')context.resume().catch(()=>{});
  gain.gain.setTargetAtTime(1,context.currentTime,.005);
 }catch{}
}
function quietFX(){
 if(!soundDesk)return;
 const {context,gain}=soundDesk;
 gain.gain.cancelScheduledValues(context.currentTime);
 gain.gain.setValueAtTime(0,context.currentTime);
 for(const s of rockets){try{s.stop(context.currentTime+.035)}catch{}}
}
function soundOfSky(ac,variant){
 const sr=ac.sampleRate,n=Math.round(1.86*sr),out=ac.createBuffer(1,n,sr),pcm=out.getChannelData(0);
 let s=4571+variant*7109;
 const noise=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/2147483648-1};
 const lp=hz=>1-exp(-TAU*hz/sr);
 const bass=lp(153+variant*12),mid=lp(936),edge=lp(6410);
 let l=0,m=0,h=0,dc=0;
 const sub=lp(41);
 for(let i=0;i<n;i++){
   const t=i/sr,v=noise();l+=bass*(v-l);m+=mid*(v-m);h+=edge*(v-h);dc+=sub*(l-dc);
   const pressure=sin(TAU*((73-variant*4)*t+1.5*(1-exp(-35*t))))*exp(-t*15);
   const thud=(l-dc)*(3.15*exp(-t*5.9)+2.12*exp(-t*18))+.29*pressure;
   const pop=(h-m)*.88*exp(-t*87)+(m-l)*1.2*exp(-t*10.3);
   pcm[i]=(1-exp(-t*1120))*(thud+pop)
 }
 for(let j=0;j<93;j++){
  const p=(noise()+1)*.5,start=Math.floor((.108+1.23*p*p)*sr);
  const dur=.004+.019*(.5+.5*noise()),v=(.046+.106*(.5+.5*noise()))*(1-p*.74);
  let prev=0;
  for(let i=0;i<sr*dur*5;i++){
    let u=noise(),x=i/(sr*dur);prev+=.41*(u-prev);
    pcm[start+i]+=(u-prev*.74)*v*(1-exp(-x*89))*exp(-x);
  }
 }
 for(const [gap,amp] of [[.067,.134],[.164,.224],[.237,.122],[.39,.107],[.462,.077]]){
  let a=0;for(let i=Math.floor(gap*sr);i<n;i++){a+=.19*(pcm[i-Math.floor(gap*sr)]-a);pcm[i]+=amp*a}
 }
 for(let i=0;i<n;i++)pcm[i]=Math.tanh(pcm[i]*1.28)*Math.min(1,(n-i)/(sr*.12));
 return out
}
function fireworksAudio(x,amount,manual=false){
 if(!soundDesk||quiet||hidden||!started)return;
 const {context:ac,gain,cache}=soundDesk;
 const now=ac.currentTime,spacing=now-lastBlast;
 if(spacing<.043&&!manual)return;
 lastBlast=now;
 if(rockets.size>=9){const oldest=rockets.values().next().value;oldest.stop();rockets.delete(oldest)}
 const index=Math.floor(Math.random()*3);
 const src=ac.createBufferSource(),level=ac.createGain();
 src.buffer=cache[index]||(cache[index]=soundOfSky(ac,index));
 src.playbackRate.value=.925+Math.random()*.165;
 level.gain.value=(manual?.64:.33)*clamp(.69+amount*.29,.76,1.11)*clamp(.47+spacing*1.15,.5,1);
 src.connect(level);
 if(ac.createStereoPanner){
   const pan=ac.createStereoPanner();pan.pan.value=clamp((x/W-.5)*1.32,-.69,.69);level.connect(pan).connect(gain)
 }else level.connect(gain);
 rockets.add(src);src.onended=()=>{rockets.delete(src);src.disconnect();level.disconnect()};
 src.start()
}

let yawOffset=0,heartSpeed=0,heartShown=0,heartReleased=-10;
function heartYaw(){
 return yawOffset+(reduce?0:.60*sin(1.07*T)+.08*sin(T*2.07))
}
function bead3(u,v){
 const y=2*v-1,w=sqrt(max(0,1-y*y)),x=w*cos(TAU*u),z=.66667*w*sin(TAU*u);
 const k=y*Math.cbrt(x*x+.1125*z*z);
 let r=1;
 for(let i=0;i<5;i++)r=sqrt(1+k*pow(max(.18,r),5/3));
 const dx=x*r,dy=y*r,dz=z*r;
 const c=Math.cbrt(max(.00001,dx*dx+.1125*dz*dz)),j=dy/(3*c*c);
 const nx=2*dx*(1-j),ny=2*dy-c,nz=4.5*dz-.225*dz*j,scale=1/hypot(nx,ny,nz);
 return {x:dx,y:dy-.21*max(0,dy)**2*exp(-13*dx*dx),z:dz,nx:nx*scale,ny:ny*scale,nz:nz*scale}
}
function projectBead(point,ca,sa,cb,sb){
 const pz=point.z*ca-point.x*sa,nz=point.nz*ca-point.nx*sa;
 const z=pz*cb+point.y*sb,depth=1/(1-z*.184);
 const dx=(point.x*ca+point.z*sa)*depth,dy=(point.y*cb-pz*sb)*depth;
 const lx=point.nx*ca+point.nz*sa,ly=point.ny*cb-nz*sb,lz=nz*cb+point.ny*sb;
 const bright=max(0,ly*.62-lx*.51+lz*.58),edge=pow(1-abs(lz),2);
 return {x:dx,y:dy,depth,bright,light:(.10+.9*ease(-.26,.34,lz))*(.48+bright*.74+.46*edge)}
}
const rubyHeart=[1,.041,.116],coral=[1,.20,.237],roseGold=[1,.52,.38];
function spinOfHeart(mini=false){
 const yaw=mini?.59*sin(T*1.41):heartYaw(),pitch=.123+.119*sin(T*1.27);
 return [cos(yaw),sin(yaw),cos(pitch),sin(pitch)]
}
const pulseHeart=()=>1+.049*ting(T*4.52)+.023*ting(T*4.52-1.76);

const typeDust={},strokes=[];
let outro=-1,beginReveal=0;
function initType(){
 let randState=74013;
 const value=()=>{randState=(Math.imul(1664525,randState)+1013904223)>>>0;return randState/4294967296};
 function collect(name,source,top,bot,offset=0){
  const im=imgs[source],w=im.width,h=bot-top,q=buffer(w,h).getContext('2d',{willReadFrequently:true});
  q.drawImage(im,0,top,w,h,0,0,w,h);
  const data=q.getImageData(0,0,w,h).data;
  let list=[],limit=gl?1:.81;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=4*(y*w+x),v=data[i+3]/255;
    if(v<=.04||value()>=limit*v)continue;
    const a=value(),b=value(),c=value(),d=value(),angle=value()*TAU,color=[data[i]/255,data[i+1]/255,data[i+2]/255];
    const px=x+.2+value()*.59,py=y+.2+value()*.59;
    const phase=TAU*value();
    const note=name[0]==='p'&&name!=='p6';
    const heart=name==='p6'&&x>=604;
    color[1]*=heart?.43:note?.845:.782;color[2]*=heart?.47:note?.684:.552;
    list.push({bead:heart?bead3(value(),value()):null,x:px,y:py,u:cos(angle),v:sin(angle),a,b,c,d,phase,color,offset,
        edge:x<2||x>w-3||y<2||y>h-3||data[i-5]<110||data[i+11]<110||data[i-8*w+3]<120||data[i+8*w+3]<120,
        beam:2.2*px/w+a*.75+phase*.16,
        wait:a*.44+b*.35+px/w*.74,
        freq:1.15+c*2.65,alpha:(.76+d*.44)/limit})
  }
  typeDust[name]={list,w,h};
 }
 collect('en','merry',0,228);
 collect('title','main',0,312);
 const cuts=[0,73,162,246,330,414,499,660];
 for(let i=0;i<7;i++)collect('p'+i,'note',cuts[i],cuts[i+1],cuts[i])
}
function glyphBox(key){
 if(key==='en'){
   const w=wide?min(H*.613,W*.348):min(W*.842,H*.472),s=w/864;
   return {x:(wide?W*.249:W*.5)-w/2,y:(wide?H*.3:max(47,TY*.483))-114*s,s,top:0,bottom:228,start:-1};
 }
 if(key==='p6'){
   const s=min(FS*.96,W*.00099,H*.00074);
   const right=W/2+405*FS;
   const signCenter=FY+FS*438;
   return {s,x:right-646*s,y:signCenter-65*s,top:27,bottom:103,start:36.4}
 }
 const main=key==='title',x=W/2-450*FS;
 const idx=main?0:Number(key[1]);
 return {s:FS,x,y:FY+FS*(main?-446:-124+[0,73,162,246,330,414][idx]),top:0,bottom:typeDust[key].h,start:main?17.36:idx===0?19.2:20.2+(idx-1)*3.15}
}

function rippleInk(x,y,tap=false){
 if(reduce||outro>=0||!(at===null||clock>17.5||clock<9.6))return false;
 const keys=clock<9.6?['en']:['title','p1','p2','p3','p4','p5','p6'];
 let hit=false;
 for(const key of keys){
   const box=glyphBox(key);
   if(key!=='en'&&clock<box.start+.78)continue;
   const left=key==='p6'?140:key==='title'?20:50,right=key==='p6'?667:typeDust[key].w-left;
   if(x>box.x+left*box.s-6&&x<box.x+right*box.s+6&&y>box.y+box.top*box.s-7&&y<box.y+box.bottom*box.s+7){hit=true;break}
 }
 if(!hit)return false;
 const q=strokes[strokes.length-1];
 if(!tap&&q&&T-q.t<.045&&hypot(x-q.x,y-q.y)<7)return true;
 if(strokes.length>=9)strokes.shift();
 strokes.push({x,y,t:T,tap,r:tap?clamp(FS*126,39,68):clamp(FS*48,18,28)});
 return true
}
function writeLights(key,t){
 const group=typeDust[key],box=glyphBox(key);
 const {s,x:left,y:top,start}=box,en=key==='en',title=key==='title',sgn=key==='p6';
 if(en?t>11.49:t<start)return;
 const since=en?T-beginReveal+.42:t-start;
 const end=en?(t-9.44):outro<0?-1:T-outro;
 if(end>1.66)return;
 const fadeIn=en?.68:title?1.14:sgn?1.58:1.45;
 const entering=since<3.1&&!reduce,leaving=(end>=0&&!reduce);
 const low=strokes.length>0,highlight=.73*T;
 const width=left+group.w*s;
 const glint=s*(title||sgn?31:19),glow=s*(title||sgn?17:10);
 const dpr=D*s,miniSpin=sgn?spinOfHeart(true):null;
 for(let i=0;i<group.list.length;i++){
   const p=group.list[i];
   let x=left+p.x*s,y=top+p.y*s;
   let tiny=null;
   if(p.bead){tiny=projectBead(p.bead,...miniSpin);let r=22*s*pulseHeart();x=left+627*s+r*tiny.x;y=top+65*s-r*tiny.y*.95}
   let progress=entering?ease(0,fadeIn,since-p.wait*(en?.37:title?.41:.79)):1;
   if(progress<.004)continue;
   let release=leaving?ease(.02,.95,end-.34*(1.42-p.wait)):0;
   if(release>.991)continue;
   const blink=ting(p.phase+T*p.freq);
   let l=(.84+.19*blink+.13*ting(highlight+p.beam))*p.alpha,scatter=0;
   if(entering&&progress<1){
     let a=1-progress;
     const span=(title?201:en?131:104)*(.53+p.d)*s;
     x+=a*(p.u*span+(p.b-.56)*113*s)+sin(PI*progress)*p.v*29*s;
     y+=a*(p.v*span+(.1+p.b)*27*s)-sin(PI*progress)*p.u*38*s;
     l*=progress*(.34+1.6*progress-.94*progress*progress);
     scatter=a
   }
   if(leaving&&release>0){
     const r=(142+p.c*388)*s*release;
     x+=r*(p.u+(en?-.39:.32)*release);
     y+=r*(p.v-.66*release);l*=1.-release;scatter=release
   }
   if(low){
    let peak=0,ray=null;
    for(let j=strokes.length-1;j>=0;j--){
      const a=strokes[j],u=x-a.x,v=y-a.y,dd=(u*u+v*v)/(a.r*a.r);
      if(dd>=1)continue;
      const age=(T-a.t)/(a.tap?1.17:.78);
      const e=ease(-.02,.23,age)*(1-ease(.26,1,age))*(1-dd)**1.26;
      if(peak<e){peak=e;ray=a}
    }
    if(peak>.001){
      const r=peak*(ray.tap?1.17:.84)*ray.r*(.25+.81*p.d);
      x+=r*p.u+p.v*r*.34;
      y+=r*(p.v-.34)-r*p.u*.23;l*=1.-.46*peak;scatter=max(scatter,peak)
    }
   }
   if(!reduce){
    let shake=(p.edge?.35:.16)*s;
    if(p.edge&&p.b>.94)shake+=s*(3.5+11*p.a)*ting(p.phase+T*1.3);
    x+=p.u*shake*(.39+blink);y+=p.v*shake*(.39+blink)
   }
   const pigment=tiny?(tiny.bright>.94||p.b>.94?roseGold:tiny.bright>.6?coral:rubyHeart):p.color;
   if(tiny)l*=tiny.light*(1.68+blink*.71);
   const radius=tiny?(3.61+.87*p.c)*tiny.depth*dpr:(2.28+.63*p.c)*dpr;
   const sz=max(1.94,radius);
   point(x,y,sz/D,pigment,l*radius*radius/(sz*sz)*(gl?.632:.77));
   if(p.a>.804)point(x,y,16*s,pigment,l*.038,3);
   if(p.c>.974&&blink>.21)point(x,y,glow,pigment,l*blink*(.42+.74*scatter),1);
   if(!tiny&&p.edge&&p.b>.991)point(x,y,glint,cream,l*blink*(.7+scatter),2)
 }
}
function lettering(t,L){
 while(strokes.length&&T-strokes[0].t>1.2)strokes.shift();
 if(t<11.5)writeLights('en',t);
 if(t>=17.36){
   writeLights('title',t);
   for(let i=0;i<7;i++)writeLights('p'+i,t)
 }
}

const $=id=>document.getElementById(id);
const stage=$('stage'),cue=$('cue'),star=$('star'),music=$('music'),song=$('song'),view=$('front'),sky=$('base'),layer=$('glow'),ctx=sky.getContext('2d'),fg=view.getContext('2d');
const PI=Math.PI,TAU=PI*2,{cos,sin,pow,abs,min,max,sqrt,hypot,exp}=Math;
let seed=81593;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t;
function ease(a,b,x){let u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
function bell(t,c,w){const v=(t-c)/w;return exp(-v*v)}
function buffer(w,h){const o=document.createElement('canvas');o.width=w;o.height=h;return o}
const imgs={},targets={},reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let cinema=null;
let W,H,D,S,X,Y,TY,FS,FY,wide,T=0,at=null,clock=-1,spin=.46,speed=0,scale=1,z=1,wind=0,hover=0;
let pt={x:-9e3,y:-9e3,power:0,ux:0,uy:0,r:26},finger=null,started=false,quiet=false,hidden=false,last=0,hold=0;
const waves=[],flares=[],dust=[],hands=new Map();

let gl=layer.getContext('webgl',{alpha:true,antialias:false,depth:false,premultipliedAlpha:true});
let soft,prg,bo,un;
const floats=new Float32Array(7*167000);let cur=0;
function point(x,y,r,color,l,type=0){
 if(l<.012||r<=0||x< -r||y< -r||x>W+r||y>H+r||cur+7>floats.length)return;
 let size=r*D;
 if(size<1){l*=size;size=1}
 floats[cur++]=x;floats[cur++]=y;floats[cur++]=size;floats[cur++]=color[0]*l;floats[cur++]=color[1]*l;floats[cur++]=color[2]*l;floats[cur++]=type;
}
function initGL(){
 if(!gl){soft=layer.getContext('2d');return}
 const shader=(type,src)=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(prg,sh)};
 prg=gl.createProgram();
 shader(gl.VERTEX_SHADER,`attribute vec3 p,col;attribute float a;uniform vec2 sz;varying lowp vec3 ink;varying mediump float kind;
 void main(){gl_Position=vec4((p.xy/sz-.5)*vec2(2.,-2.),0.,1.);gl_PointSize=p.z;ink=col;kind=a;}`);
 shader(gl.FRAGMENT_SHADER,`precision mediump float;varying lowp vec3 ink;varying mediump float kind;
 void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);float f=max(0.,1.-r);float v=f*f;
 if(kind>.5){if(kind<1.5){v=f*f*(.105*exp(-3.*r)+.52*exp(-42.*r)+1.94*exp(-255.*r));}
 else if(kind<2.5){vec2 q=abs(p);v=f*f*(.032+1.21*exp(-r*97.)+exp(-min(q.x,q.y)*69.)+.44*exp(-abs(q.x-q.y)*65.));}
 else v=f*f*exp(-3.5*r);}
 vec3 c=ink*v; gl_FragColor=vec4(c,max(c.r,max(c.g,c.b))*.30);}`);
 gl.linkProgram(prg);if(!gl.getProgramParameter(prg,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prg));
 gl.useProgram(prg);bo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bo);gl.bufferData(gl.ARRAY_BUFFER,floats.byteLength,gl.DYNAMIC_DRAW);
 for(const [key,n,k] of [['p',3,0],['col',3,3],['a',1,6]]){
 let l=gl.getAttribLocation(prg,key);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,28,k*4)}
 un=gl.getUniformLocation(prg,'sz');gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(0,0,0,0);
}
const sprites=new Map();
function paint(){
 if(gl){gl.viewport(0,0,layer.width,layer.height);gl.uniform2f(un,W,H);gl.clear(gl.COLOR_BUFFER_BIT);gl.bufferSubData(gl.ARRAY_BUFFER,0,floats.subarray(0,cur));gl.drawArrays(gl.POINTS,0,cur/7)}
 else{
 soft.setTransform(1,0,0,1,0,0);soft.clearRect(0,0,layer.width,layer.height);soft.globalCompositeOperation='lighter';
 for(let i=0;i<cur;i+=7){
 const r=floats[i+2],x=floats[i]*D-r/2,y=floats[i+1]*D-r/2;
 const b=floats[i+3],g=floats[i+4],u=floats[i+5],id=(u>b?2:g<b*.37?1:0)+3*floats[i+6];
 let s=sprites.get(id);
 if(!s){s=buffer(48,48);const q=s.getContext('2d'),a=q.createRadialGradient(24,24,0,24,24,24),col=['255,186,89','255,84,52','186,211,255'][id%3];for(const [j,k] of (id<3?[[0,1],[.4,.57],[1,0]]:id>=9?[[0,1],[1,0]]:[[0,1],[.11,.55],[.29,.09],[1,0]]))a.addColorStop(j,'rgba('+col+','+k+')');q.fillStyle=a;q.fillRect(0,0,48,48);sprites.set(id,s)}
 soft.globalAlpha=clamp(max(u,b)*(id<3?1.4:1));soft.drawImage(s,x,y,r,r)
 }}
 cur=0;
}
const gold=[1,.55,.158],cream=[1,.798,.49],ruby=[1,.135,.075],ice=[.59,.805,1],pink=[1,.277,.326],leaf=[.19,.48,.282],mint=[.46,.74,.47],silver=[1,.944,.769],warm=[1,.39,.096];
const choose=x=>x<.43?gold:x<.73?cream:x<.83?pink:x<.93?silver:ice;
const ting=x=>{let a=.5+.5*cos(x);return a*a*a*a};

function place(){
 W=innerWidth;H=innerHeight;wide=W/H>=1.28;D=max(1,min(max(devicePixelRatio||1,1.86),2.45,sqrt(3.35e6/W/H)));
 for(let c of [sky,view,layer]){c.width=Math.round(W*D);c.height=Math.round(H*D)}
 ctx.setTransform(D,0,0,D,0,0);fg.setTransform(D,0,0,D,0,0);
 X=W*(wide?.606:.5);Y=H*.794;S=Math.min(W/(wide?1480:970),H/(wide?1630:1840));FS=min(W/1000,H/(wide?1560:1650));FY=H*.457;
 star.style.left=X+'px';star.style.width=star.style.height=max(60,S*198)+'px';position();
}
function position(){
 scale=min(scale,wide?1.065:1.12);
 TY=Y-1080*S*z;star.style.top=TY+'px';
}
function radial(q,x,y,w,h,color,k){
 if(k<.001)return;q.save();q.translate(x,y);q.scale(w,h);
 let g=q.createRadialGradient(0,0,0,0,0,1);
 g.addColorStop(0,'rgba('+color+','+k+')');g.addColorStop(.36,'rgba('+color+','+(k*.44)+')');g.addColorStop(1,'rgba('+color+',0)');
 q.fillStyle=g;q.fillRect(-1,-1,2,2);q.restore();
}
const baseSparks=Array.from({length:3750},()=>[rand(),rand(),rand(),rand()]);
function fabric(q,A){
 if(A<=0)return;
 const s=S*z;
 for(const [a,b,c,d] of baseSparks){
  const phi=spin+b*TAU, r=(32+16*a+11*a**9)*(.62+.4*d),side=sin(phi);
  let x=X+s*r*cos(phi),y=Y+s*(-224+226*a+side*r*.16)
  const tw=ting(4*T+16*d);
  point(x,y,s*(2.3+d*3.5),d>.91?cream:warm,A*(.29+.72*tw)*(.6+side*.32))
 }
}
const grains=[],lamps=[],stars=[],lake=[],skyFlakes=[],globes=[];
function setup(){
 const count=gl?35500:10900;const band=gl?15300:4500;
 for(let id=0;id<count+band;id++){
   let strip=id<band,a=rand(),b=rand(),c=rand(),d=rand(),e=rand(),f=rand(),h=rand(),j=rand();
   let v=strip?pow(a,.79):(.29+Math.floor(sqrt(a)*13)+.68*b+.31*(e-.5))/13.45;
   let edge=d>.63?(f>.5?1:-1):(f-.5)*2;
   let phi=strip?TAU*(4.67*v+.043):TAU*c;
   let r=strip?(16+389*v)*(1+(h-.5)*.054+.019*edge):(14+378*v)*(.25+.78*sqrt(b))*(.982+.064*cos(phi*15+v*3));
   let y=strip?-1039+810*v+edge*(5+20*v):-1020+848*v-14.*b+8*sin(c*54+v*3)+(d-.5)*20;
   let col=strip?(d>.66?cream:f>.61?warm:gold):h>.78?choose(j):h>.44?mint:leaf;
   const n=TAU*j;
   grains.push({bead:bead3(a,j),strip,cs:cos(phi),sn:sin(phi),y,r,a,b,c,d,e,f,h,j,col,hx:sin(n)**3,hy:(-13*cos(n)+5*cos(n*2)+2*cos(n*3)+cos(n*4))/16,ux:cos(TAU*e),uy:sin(TAU*e)})
 }
 for(let i=0;i<340;i++)lamps.push({v:sqrt(rand()),a:TAU*rand(),k:rand(),b:rand(),c:rand()});
 for(let i=0;i<79;i++)globes.push({v:sqrt((i+.54)/79),a:i*2.39996,w:9+rand()*9,col:rand()});
 for(let i=0;i<(gl?1750:620);i++)stars.push([rand(),rand(),rand(),rand()]);
 for(let i=0;i<(gl?6900:1950);i++)lake.push([rand(),rand(),rand(),rand(),rand()]);
 for(let i=0;i<(gl?650:275);i++)skyFlakes.push([rand(),rand(),rand(),rand(),rand(),rand()]);
}

function sample(name,dx,dy){
 const im=imgs[name],w=im.width,h=im.height,canvas=buffer(w,h),q=canvas.getContext('2d',{willReadFrequently:true});
 q.drawImage(im,0,0);const bytes=q.getImageData(0,0,w,h).data,all=[];
 for(let i=0;i<w*h;i++)if(bytes[4*i+(name==='main'?3:0)]>120)all.push(i);
 let tab=new Float32Array(grains.length*2);
 for(let i=0;i<grains.length;i++){let j=all[Math.floor(rand()*all.length)];tab[i*2]=j%w-w/2+dx+rand();tab[i*2+1]=Math.floor(j/w)-h/2+dy+rand()}
 targets[name]=tab
}

function particles(t,A,L){
 const cs=cos(spin),sn=sin(spin),s=S*z,fs=FS,midX=W*.5,midY=H*.46;
 const spread=ease(10.32,11.86,t),formation=ease(13.58,15.28,t),letter=ease(16.14,18.26,t);
 const beat=.97+.054*ting((t-15.46)*6.83);
 const u1=targets.three,u2=targets.two,u3=targets.one,final=targets.main;
 const den=gl?1:1.54,dt=max(0,t-10.32);
 const th=dt*.88+spin*.3,orbit=sin(th),oc=cos(th);
 const dx=pt.x,dy=pt.y,intensity=pt.power;
 const bigger=wide?1.18:1;
 const radius=fs*324*pulseHeart();const cy=spinOfHeart();
 for(let i=0,n=grains.length;i<n;i++){
  let p=grains[i],is=p.strip;
  let side=p.sn*cs+p.cs*sn,px=p.cs*cs-p.sn*sn;
  let x=X+s*p.r*px,y=Y+s*(p.y+side*p.r*(is?.115:.093));
  let flick=ting(T*(2+2.74*p.c)+p.e*16+p.a*4.62);
  let size=is?1.75+2.54*p.h:1.75+2.88*p.f;
  let b=is?(.12+ease(-.36,.84,side)*.95)*(.53+flick*1.15+p.d*.25):(.56+.44*side)*(p.h>.78?.54+1.26*flick:.25+.74*flick);
  let col=p.col;
  if(t>0&&t<4.9){
    let c=ease(.06+.24*p.b,.82+.21*p.c,t)*(1-ease(3.58+.2*p.b,4.43+.46*p.c,t));
    let v=ease(1.59+.13*p.c,1.95+.11*p.b,t),w=ease(2.60+.12*p.c,2.96+.1*p.b,t);
    let l=i*2,sc=fs*(1+.08*ting(t*TAU))*(wide?1.25:1);
    let rx=mix(mix(u1[l],u2[l],v),u3[l],w),ry=mix(mix(u1[l+1],u2[l+1],v),u3[l+1],w);
    let arc=(sin(c*PI)*(120+240*p.d)+sin((v+w)*PI)*93*p.d*p.d)*sc;
    x=mix(x,midX+rx*sc,c)+p.ux*arc;y=mix(y,midY+ry*sc,c)+p.uy*arc;
    b=mix(b,(.18+flick*.62)*(.27+.93*p.d),c);size=mix(size,1.+2.06*p.a,c);
    if(c>.03)col=choose(p.h*.87);
  }
  if(t>=10.28){
    let u=ease(10.32+.61*p.d,11.64+.58*p.b,t),v=ease(13.54+.54*p.d,15.13+.46*p.f,t),w=ease(16.21+.79*p.d,18.1+.51*p.c,t);
    if(w>.99&&!is&&p.c>.12&&t>19.25)continue;
    let rad=(.09+.95*sqrt(p.b))*max(W*.72,H*.62);
    let twist=.59*p.h*(1.+.35*dt),ca=cos(twist),sa=sin(twist);
    let aa=p.ux*ca-p.uy*sa,bb=p.uy*ca+p.ux*sa;
    let m=(aa*oc-bb*orbit),r=(aa*orbit+bb*oc);
    let gx=midX+rad*(m*.94+r*.28),gy=midY+rad*(r*.65-m*.22);
    let rh=radius*(.985+.076*p.d-.58*pow(p.h,8)),scatter=fs*(5+33*p.e*p.e*p.e);
    x=mix(x,gx,u);y=mix(y,gy,u);
    const sphere=projectBead(p.bead,...cy);
    x=mix(x,midX+sphere.x*radius,v);y=mix(y,midY-36*fs-sphere.y*radius*.95,v);
    let j=2*i,q=sin(w*PI)*(28+271*p.a)*fs;
    x=mix(x,midX+final[j]*fs,w)+q*aa;y=mix(y,FY+(final[j+1]-290)*fs,w)+q*bb;
    b=mix(b,(.46+1.47*flick)*(.47+.91*p.c),u)*(1-v*.35)*(1-.965*ease(18.18,19.35,t));
    size=mix(size,(1.84+3.69*p.f)*(1-w*.38),u);
    if(u>.01)col=choose(p.a*.94);if(v>.43&&w<.59){col=sphere.bright>.86||p.h>.94?roseGold:p.f>.48?coral:rubyHeart;b*=sphere.light*1.14;size*=sphere.depth}
  }
  if(intensity>.008&&t<17.91){
    let rx=x-dx,ry=y-dy,dist=(rx*rx+ry*ry)/(pt.r*pt.r);
    if(dist<1){let k=intensity*(1-dist)**2;
     x+=(rx*.29+pt.ux)*k;y+=(ry*.29+pt.uy)*k;b+=k*.43}
  }
  point(x,y,size*s*den,col,b*(gl?1.04:1.31));
  if(i%346===0&&flick>.56)point(x,y,s*(20+45*p.h),cream,b*flick*1.32,2)
 }
}

function baubles(A){
 if(A<=.001)return;
 let s=S*z;
 for(let p of lamps){
  let r=(18+371*p.v),u=sin(p.a+spin),x=X+s*cos(p.a+spin)*r,y=Y+s*(-1032+849*p.v+r*u*.1);
  let glow=ting(T*(1.7+p.b*2)+13.3*p.c);
  let b=A*ease(-.49,.42,u)*(.56+1.67*glow);
  for(const w of waves){let l=hypot(x-w.x,y-w.y)/s; b+=A*bell(l,(T-w.t)*248,31)*.61*(1-ease(45,112,l))}
  const hue=p.c<.53?cream:p.c<.78?gold:p.c<.9?ruby:ice;
  point(x,y,s*(45+46*p.k),hue,b,1);point(x,y,s*(4+5*p.b),silver,b*1.74);
  if(p.k>.79)point(x,y,s*(22+66*glow),cream,b*1.2,2)
 }
 for(let p of globes){
  let r=16+385*p.v,u=sin(p.a+spin),x=X+s*cos(p.a+spin)*r,y=Y+s*(-1027+841*p.v+r*u*.095);
  let a=ease(-.36,.38,u)*A;
  if(a<.01)continue;
  const k=p.w*s;
  fg.globalAlpha=a;let g=fg.createRadialGradient(x-k*.39,y-k*.46,k*.045,x,y,k);
  g.addColorStop(0,'#fff9df');g.addColorStop(.18,p.col<.5?'#ff8660':'#ffe19b');
  g.addColorStop(.4,p.col<.5?'#dc2513':'#dd9634');g.addColorStop(.78,p.col<.5?'#720917':'#824125');g.addColorStop(1,p.col<.5?'#f25727':'#ffc460');
  fg.fillStyle=g;fg.beginPath();fg.arc(x,y,k,0,TAU);fg.fill();
  fg.fillStyle='#e9b76b';fg.fillRect(x-.21*k,y-1.19*k,.42*k,.27*k)
 }
 fg.globalAlpha=1;
}
function jewel(x,y,r,b){
 if(b<.01)return;
 point(x,y,r*5.61,gold,.65*b,3);point(x,y,r*3.34,cream,1.87*b,2);
 for(let i=0;i<baseSparks.length;i++){
  const [a,c,d,e]=baseSparks[i],j=Math.floor(10*a),s=j%2?.44:1,l=j*.2*PI;
  const u=(sin(l)*s)*(1-c)+sin(l+PI*.2)*(1.44-s)*c;
  const v=(-cos(l)*s)*(1-c)-cos(l+PI*.2)*(1.44-s)*c;
  const radius=(d>.7?1:sqrt(d))*r;
  point(x+u*radius,y+v*radius,S*(2.7+2.5*e),j%2?cream:gold,b*.51)
 }
}
function scenery(t,A,L){
 let s=S*z,night=1-L*.66;
 for(let [a,b,c,d] of stars){
  let x=a*W,y=b*H*.765,f=ting(29.*b+T*(.7+2*c)),bright=(.1+.8*f)*d*night;
  point(x,y,.63+1.8*c,choose(c),bright);if(d>.957)point(x,y,7+18*f,cream,bright,2)
 }
 for(let [a,b,c,d,e] of lake){
  let r=s*(b<.36?(342+93*Math.floor(c*3)+d*17):sqrt(c)*max(745,W*.75/s));
  let u=a*TAU+T*(.041+e*.039),x=X+cos(u)*r,y=Y+sin(u)*r*.123+(e-.5)*r*.057;
  if(abs(x-X)<79*s&&y<Y+23*s)continue;
  let shine=ting(c*47+T*(2.75+b*2)),l=(.31+shine*1.26)*night*(.36+d*.99)*(.38+.62*ease(.06,.34,b));
  if(e>.97)y+=r*.17;
  point(x,y,s*(2.14+3.31*a),choose(d*.82),l);
  if(d>.973)point(x,y,s*(16+39*shine),cream,l,2)
 }
 for(let [a,b,c,d,e,f] of skyFlakes){
  let v=c**3,x=(a+T*(.004+.006*v))%1*(W+128)-64+sin(T*.61+9*b)*(16+v*15)+wind*v*28;
  let y=(b+T*(.017+.054*v))%1*(H+74)-37;
  let alpha=(.25+.45*e)*(.66+.34*ting(T*1.77+39*b))*(1-L*.71);
  if(d>.953){
   fg.save();fg.globalAlpha=alpha*.86;fg.translate(x,y);fg.rotate(T*(.5-f)*1.41);let size=(4.2+7*c)*Math.min(1.2,W/530);
   fg.strokeStyle='#f1f7ff';fg.lineWidth=max(.7,size*.094);fg.beginPath();
   for(let i=0;i<6;i++){fg.rotate(PI/3);fg.moveTo(0,0);fg.lineTo(0,size);fg.moveTo(-.26*size,size*.78);fg.lineTo(0,.52*size);fg.lineTo(.26*size,.78*size)}fg.stroke();fg.restore()
  }else if(d>.88)point(x,y,12+v*32,silver,.27*alpha,3);
  else point(x,y,.86+v*3.88,ice,alpha)
 }
 radial(ctx,X,Y,S*791,S*184,'255,137,44',.125*night);
 radial(ctx,X,Y-545*s,516*s,695*s,'232,113,51',A*.156);
 radial(ctx,X,Y+119*s,456*s,266*s,'231,117,47',A*.12);
 ctx.save();ctx.globalCompositeOperation='lighter';
 for(let i=0;i<210;i++){
  let dy=i*1.73*s+23*s;const xx=S*32*sin(i*27+T*.6)+X;
  ctx.fillStyle='rgba(255,179,92,'+(.078*night*(1-i/210))+')';
  let r=abs(sin(.67*i+T*.53+sin(i)))*s*331*(1-i/337);ctx.fillRect(xx-r,Y+dy,r*2,1.3*s)
 }
 ctx.restore();
 if(L>.002){
   radial(ctx,W/2,FY,FS*1040,FS*998,'2,5,20',L*.91);radial(ctx,W/2,FY-291*FS,FS*530,FS*343,'134,47,28',L*.17)
 }
}
function sparkle(x,y,extent=1,color=choose(rand()),delay=0,manual=false){
 if(delay>=0)fireworksAudio(x,extent,manual);
 if(flares.length>19)flares.shift();
 const q=[];
 for(let i=0;i<(gl?290:86);i++){
 let a=rand()*TAU,b=.22+.91*sqrt(rand());q.push([cos(a)*b,sin(a)*b,rand(),rand()])}
 flares.push({x,y,start:T+delay,c:color,k:extent,q})
}
function lightTrail(x,y,n){
 for(let i=0;i<n;i++){
 const u=rand()*TAU,v=(rand()*(n>20?106:36)+8)*S;
 dust.push([x,y,v*cos(u),v*sin(u),T,rand(),choose(rand())])
 }
 if(dust.length>780)dust.splice(0,dust.length-780)
}
function fireworks(){
 for(let i=flares.length-1;i>=0;i--){
 let f=flares[i],a=T-f.start;if(a<0)continue;if(a>2.14){flares.splice(i,1);continue}
 let R=Math.min(W*.246,H*.222)*f.k;
 point(f.x,f.y,R*2.12,f.c,exp(-a*3.25)*.83,3);point(f.x,f.y,R*2.34,f.c,exp(-a*.85)*.22,3);
 for(let [x,y,k,l] of f.q){
   for(let m=0;m<(gl?9:4);m++){
    let j=a-m*.017*(.56+a);if(j<0)continue;
    let r=R*(1-exp(-2.54*j)),xx=f.x+r*x,yy=f.y+r*y+j*j*R*.145;
    let fade=(1-ease(.36+.4*l,1.59+.55*k,a))*(1-m*.122)*(.42+.78*ting(a*6+24*l));
    point(xx,yy,(1.56+2.82*k)*min(1.25,S*2.42),k>.76?cream:f.c,fade*(m===0?1.91:1.12))
   }
 }
 }
 for(let i=dust.length-1;i>=0;i--){
 let [x,y,v,u,t,k,col]=dust[i],a=T-t;if(a>.62){dust.splice(i,1);continue}
 point(x+v*a,y+u*a+a*a*52*S,1.1+k*3.55,col,1.12*(1-a/.62));
 if(k>.91)point(x+v*a,y+u*a+a*a*52*S,18,col,.87*(1-a),2)
 }
}

function syncAudio(){
 const on=!song.paused&&!quiet;
 music.setAttribute('aria-pressed',String(on));
 music.setAttribute('aria-label',on?'静音':'打开声音')
}
function play(){
 if(quiet||hidden)return;armSound();if(!song.paused)return;
 song.volume=.87;
 const v=song.play();
 if(v)v.then(syncAudio,syncAudio)
}
music.onclick=()=>{if(song.paused){quiet=false;started=true;play()}else{quiet=true;song.pause();quietFX()}syncAudio()};
 music.setAttribute('title','声音');
song.onplay=song.onpause=syncAudio;
document.addEventListener('visibilitychange',()=>{
 hidden=document.hidden;last=0;
 if(hidden){quietFX();if(!song.paused){started=true;song.pause()}}
 else if(started)play()
});

let mode='',nextBurst=0,seen=0,ambient=.015,stageIndex=0;
let text="";
function panel(next){
 if(mode===next)return;mode=next;
 stage.dataset.state=next;
 star.hidden=next!=='tree';cue.hidden=!['tree','swirl','letter','heart'].includes(mode);
 const labels={tree:'轻点树顶的星星',swirl:'划动星光，或轻点收拢',heart:'滑动旋转爱心 · 轻点打开祝福',letter:'再看一次圣诞树'};
 $('cta').textContent=labels[mode]||'';$('clue').hidden=mode!=='tree';
 $('reader').textContent=next==='letter'?text:next==='count'?'三、二、一':next==='fireworks'?'圣诞烟花':next==='swirl'?'金色星海':next==='heart'?'一颗爱心':'';
}
function action(){
 if(outro>=0)return;
 started=true;
 if(mode==='tree'||at===null){
 at=T;hold=0;heartShown=0;yawOffset=0;heartSpeed=0;nextBurst=0;clock=0;speed=0;scale=1;
 try{song.currentTime=10.98}catch{}
 play();lightTrail(X,TY,104);sparkle(X,TY,.72,cream);panel('count')
 }else if(mode==='letter'){
 outro=reduce?T-1.65:T;cue.hidden=true;lightTrail(W*.5,FY,28)
 }else if(mode==='swirl'||mode==='heart'){
 let k=mode==='swirl'?13.52:16.12;clock=max(clock,k);at=T-clock;hold=0;play()
 }
}
cue.onclick=action;
star.onclick=()=>{if(T-seen>.27||!seen)action()};
function local(e,power=1){
 const x=e.clientX,y=e.clientY,m=e.pointerType==='mouse';let d=hypot(x-pt.x,y-pt.y);
 pt.ux=d<150?clamp((x-pt.x)*.7,-6,6):0;pt.uy=d<150?clamp((y-pt.y)*.7,-6,6):0;
 pt.x=x;pt.y=y;pt.r=m?(power<1?25:34):38;pt.power=power;return {x,y}
}
const pair=()=>{let [a,b]=hands.values();return hypot(a.x-b.x,a.y-b.y)};
let pinch=null,rotationEnd=-5;
stage.addEventListener('pointerdown',e=>{
 if(e.target.closest('#music,#cue')||e.button!==0)return;
 started=true;play();const {x,y}=local(e);hands.set(e.pointerId,{x,y});
 if(hands.size===2){pinch={w:pair(),s:scale};if(finger)finger.move=true}
 if(hands.size===1)finger={x,y,last:x,time:T,move:false,star:!star.hidden&&hypot(x-X,y-TY)<max(36,117*S*z)};
 stage.setPointerCapture(e.pointerId);
 lightTrail(x,y,5)
});
stage.addEventListener('pointermove',e=>{
 if(e.target.closest('#music,#cue'))return;
 rippleInk(e.clientX,e.clientY);
 if(!hands.has(e.pointerId)){
   if(e.pointerType==='mouse'&&T>0){local(e,.39);hover=e.target===star?1:0}
   return;
 }
 const {x,y}=local(e);hands.set(e.pointerId,{x,y});
 if(hands.size>=2&&pinch){scale=clamp(pinch.s*pair()/max(12,pinch.w),.77,wide?1.065:1.12);return}
 if(!finger)return;
 const a=x-finger.last;
 if(hypot(x-finger.x,y-finger.y)>6)finger.move=true;
 if(finger.move){
 let ang=-a/max(126,S*z*337);
 if(mode==='heart'){yawOffset-=ang;heartSpeed=clamp(-ang/.046,-1.65,1.65);heartReleased=T}else{spin+=ang;speed=clamp(ang/.043,-1.8,1.8)}wind=clamp(a/60,-.25,.25);lightTrail(x,y,2);
 if(mode==='tree'&&(!waves.length||T-waves[waves.length-1].t>.18))waves.push({x,y,t:T});
 }
 finger.last=x;
});
function release(e){
 if(!hands.has(e.pointerId))return;
 hands.delete(e.pointerId);if(hands.size){pinch=null;return}
 const tap=finger&&!finger.move;const f=finger;finger=null;pinch=null;hover=0;
 if(!tap&&f)rotationEnd=T;
 if(e.type==='pointercancel'||!tap)return;
 let {x,y}=local(e);
 if(rippleInk(x,y,true)){lightTrail(x,y,11);return}
 if(mode==='tree'&&f.star){action();seen=T;return}
 if(mode==='heart'||mode==='swirl'){action();return}
 if(!star.hidden&&hypot((x-X)/(.62*S),y-TY)<90*S){action();return}
 if(waves.length>=8)waves.shift();waves.push({x,y,t:T});
 lightTrail(x,y,34);sparkle(x,y,mode==='letter'?.49:.72+rand()*.57,choose(rand()),0,true)
}
stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);
stage.addEventListener('wheel',e=>{e.preventDefault();if(at===null)scale=clamp(scale*exp(-e.deltaY*.00125),.77,wide?1.065:1.12)},{passive:false});
document.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){speed=e.key==='ArrowLeft'?1.65:-1.65;spin+=speed*.13}
 if((e.code==='Space'||e.key==='Enter')&&e.target.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)action()}
 if(e.key==='Escape'&&at!==null){panel('letter');action()}
 if(e.key.toLowerCase()==='m')music.click()
});

const finale=[[4.62,-.91,.34,1.09,gold],[5.28,.96,.235,1.04,pink],[6.33,-1.09,.56,.93,ice],[7.21,.99,.527,1.24,cream],[7.68,-.97,.17,.96,pink],[8.28,.79,.29,.98,ice],[9.22,-.76,.416,1.02,gold],[9.84,1.07,.19,1.05,pink]];
function tick(now){
 const dt=last?clamp((now-last)/1000,0,.124):.016;last=now;
 if(hidden){requestAnimationFrame(tick);return}
 T+=dt;
 if(outro>=0&&T-outro>=1.54){
   outro=-1;at=null;clock=-1;scale=1;z=1;spin=.52;position();panel('tree');
   beginReveal=T;strokes.length=0;lightTrail(X,TY,49);sparkle(X,TY,.65,cream);ambient=T+3.6;
   try{song.currentTime=0}catch{}play()
 }
 if(!finger){
  yawOffset+=heartSpeed*dt;heartSpeed*=exp(-6*dt);
  if(T-heartReleased>1.23)yawOffset*=exp(-1.41*dt);
  pt.power*=exp(-8.9*dt);wind*=exp(-5*dt);
  spin+=(speed+(reduce?0:.276*ease(.58,1.56,T-rotationEnd)))*dt;speed*=exp(-6.4*dt)
 }
 z+=(scale-z)*min(1,dt*8);position();
 if(at!==null){
   if(finger&&mode==='swirl'&&clock<13.55&&hold<14){hold+=dt;at+=dt}
   if(clock>=15.45&&clock<16.11&&(heartShown<5.4||finger&&heartShown<17)){at+=dt;heartShown+=dt}
   clock=T-at;
   if(reduce&&clock<39.7){at=T-39.7;clock=39.7;nextBurst=8}
   while(nextBurst<finale.length&&clock>=finale[nextBurst][0]){
    let [,x,y,k,col]=finale[nextBurst++];
    sparkle(X+x*min(W*.356,S*614),H*y,k,col)
   }
 }
 let t=clock;
 if(at===null&&T>ambient&&!reduce){
  let side=stageIndex%2?1:-1,atX=X+side*min(W*.351,S*633),atY=TY+(.075+.084*rand())*H;
  let r=min(W*.17,H*.15)/(min(W*.246,H*.222));
  if(!wide)r*=.92;
  sparkle(atX,atY,r,stageIndex%3===1?cream:stageIndex%3===0?pink:gold,stageIndex===0?-.46:0);
  if(stageIndex===0)sparkle(X+min(W*.291,S*594),TY+H*.063,r*.83,cream,-.13);
  stageIndex++;ambient=T+4.85+rand()*2.8
 }
 let A=(1-ease(.12,.92,t)+ease(3.84,4.66,t))*(1-ease(10.51,11.63,t));
 let L=ease(15.9,18.28,t);
 panel(at===null?'tree':t<4.19?'count':t<11.69?'fireworks':t<13.77?'swirl':t<16.23?'heart':t<39.7?'writing':'letter');
 while(waves.length&&T-waves[0].t>.58)waves.shift();
 ctx.clearRect(0,0,W,H);fg.clearRect(0,0,W,H);
 if(cinema){cinema(t);fireworks();lettering(t,L);paint();requestAnimationFrame(tick);return}
 ctx.drawImage(W/H>=1.1?imgs.wide:imgs.tall,0,0,W,H);
 scenery(t,A,L);fabric(ctx,A);
 if(t<20.3)particles(t,A,L);
 baubles(A);fireworks();lettering(t,L);

 jewel(X,TY,(74+6*sin(T*2.51)+10*hover)*S*z,A);
 if(t>10.45){
 let fly=ease(10.48,11.93,t),rise=ease(13.55,15.34,t);
 jewel(mix(X,W*.5,fly),mix(TY,mix(H*.46,FY-581*FS,rise),fly),FS*49,fly)
 }
 paint();requestAnimationFrame(tick)
}

async function openPage(){
 const v=(location.hash.match(/^#([0-9a-f]{32})(?:[?&#].*)?$/)||[])[1];
 if(!v||!/^[0-9a-f]{32}$/.test(v)){
   const label=document.createElement('span');
   label.style.cssText='position:absolute;top:calc(50% + 68px);font-size:16px;letter-spacing:.12em';
   label.textContent='请打开收到的完整链接';
   $('welcome').appendChild(label);
   return;
 }
 const pageImages=(group)=>Promise.all(Object.entries(group).map(([id,url])=>new Promise((ok,no)=>{
   const a=imgs[id]=new Image();a.onload=ok;
   let attempt=0;
   a.onerror=()=>{ if(attempt++<2&&url.indexOf('data:')!==0){setTimeout(()=>{a.src=url+'?retry='+attempt},480)}else no() };
   a.src=url
 })));
 const openMessage=async()=>{
  const [res,k]=await Promise.all([
   fetch('file.bin?r=3').catch(()=>fetch('file.bin?retry=1')),crypto.subtle.importKey('raw',Uint8Array.from(v.match(/../g),t=>parseInt(t,16)),'AES-GCM',false,['decrypt'])
  ]);
  if(!res.ok)throw Error('File unavailable');
  const data=await res.arrayBuffer();
  const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},k,data.slice(12));
  const message=JSON.parse(new TextDecoder().decode(bytes));
  text=message.text;
  await pageImages(message.assets);
 };
 await Promise.all([pageImages(assets),openMessage()]);
$('clue').textContent='左右滑动转动树身　·　轻点夜空放烟花';
 $('star').setAttribute('aria-label','点亮树顶的星星，开启圣诞惊喜');
 initGL();setup();initType();for(let name of ['one','two','three','main'])sample(name,0,0);
 addEventListener('resize',place);place();try{if(gl)cinema=cinemaSetup()}catch(e){console.error(e.message)}panel('tree');requestAnimationFrame(tick);
 const opening=$('welcome');requestAnimationFrame(()=>{opening.style.opacity=0;setTimeout(()=>opening.remove(),620)})
}
openPage().catch(()=>{
 const opening=$('welcome');
 if(!opening)return;
 opening.innerHTML='<button type="button" style="font-size:17px;padding:20px;pointer-events:auto">轻点重新加载</button>';
 opening.firstChild.onclick=()=>location.reload();
});