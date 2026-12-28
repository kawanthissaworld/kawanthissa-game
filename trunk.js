// trunk centre line, given as heading angles along its length (shared by the bake and the page)
(function(R){const N=24,LEN=3.05,B=[2.0,2.86],key=(k,s)=>{const f=s*(k.length-1),i=Math.min(k.length-2,f|0),t=f-i,u=t*t*(3-2*t);return k[i]+(k[i+1]-k[i])*u};
const rest=s=>key([-52,-68,-84,-92,-92,-84,-45,12],s),salute=s=>key([-52,-48,-12,38,78,98,112,150],s);
const curve=(f,LN=LEN)=>{const C=[[B[0],B[1]]];for(let i=0;i<N;i++){const a=f((i+.5)/N)*Math.PI/180,p=C[i];C.push([p[0]+Math.cos(a)*LN/N,p[1]+Math.sin(a)*LN/N])}return C};
const rad=s=>.42*Math.pow(1-s,1.15)+.09+.02*Math.sin(s*3);
const near=(C,x,y)=>{let bd=1e9,bs=0;for(let i=0;i<N;i++){const a=C[i],b=C[i+1],X=b[0]-a[0],Y=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*X+(y-a[1])*Y)/(X*X+Y*Y))),d=Math.hypot(x-a[0]-X*t,y-a[1]-Y*t);if(d<bd){bd=d;bs=(i+t)/N}}return{s:bs,d:bd}};
const at=(C,s)=>{const f=Math.min(N-1e-6,Math.max(0,s*N)),i=f|0,t=f-i;return[C[i][0]+(C[i+1][0]-C[i][0])*t,C[i][1]+(C[i+1][1]-C[i][1])*t]};
R.N=N;R.LEN=LEN;R.rest=rest;R.salute=salute;R.curve=curve;R.rad=rad;R.near=near;R.at=at})(typeof module!=='undefined'?module.exports:(window.TR={}));
