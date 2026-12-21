const fs=require('fs'),z=require('zlib');
const timings=[[280,110,110,140,140,320],[120,120,120,120,120,120,120,220],[120,120,120,120,120,120,120,220],[140,140,140,280],[140,140,140,140,280],[140,140,140,140,140,140,140,240],[150,150,150,150,150,260],[120,120,120,120,120,220],[150,150,150,150,150,280]]
function png(w,h,pix){
 let n=x=>{let b=Buffer.alloc(4);b.writeUInt32BE(x);return b},chunk=(id,b)=>{let c=Buffer.concat([Buffer.from(id),b]);return Buffer.concat([n(b.length),c,n(z.crc32(c))])}
 let raw=Buffer.alloc((4*w+1)*h)
 for(let y=0;y<h;y++)pix.copy(raw,(4*w+1)*y+1,4*w*y,4*w*(y+1))
 return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([n(w),n(h),Buffer.from([8,6,0,0,0])])),chunk('IDAT',z.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))])
}

const ff=process.argv[2] || 'ffmpeg'

function execute(args,input){let res=require('child_process').spawnSync(ff,['-y','-loglevel','error',...args],{input,windowsHide:true,maxBuffer:20e6});if(res.status!==0)throw Error(String(res.stderr));return res.stdout}

const raw={}, cells={}
for(const [src,w,h] of [['new',1536,1024],['knead',1536,1024],['loaf',1536,1024],['work',1536,1024],['plus',1536,1024],['run',1774,887]]){
 let buf=execute(['-i','./'+src+'.png','-f','rawvideo','-pix_fmt','rgba','pipe:1'])
 let n=src=='run'?4:3
 for(let i=0;i<n*2;i++){
  let x0=Math.floor(i%n*w/n),x1=Math.floor((i%n+1)*w/n)
  let split=(src=='jump'||src=='new')?570:Math.floor(h/2)
  let y0=i<n?0:split,y1=i<n?split:h
  let l=w,r=0,t=h,b=0
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
   if(buf[(y*w+x)*4+3]<128)continue
   l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)
  }
  raw[src[0]+(i+1)]={w,h,l,r,t,b,buf}
 }
}
function sample(id,width,foot,dx=0,mirror=false){
 let {w,h,l,r,t,b,buf}=raw[id],scale=(r-l+1)/width,height=Math.round((b-t+1)/scale)
 let left=Math.round(48-width/2)+dx,top=foot-height
 if(left<1||left+width>95||top<1||foot>102)throw Error([id,left,top,foot,width])
 let tile=Buffer.alloc(192*208*4)
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  let a=0,R=0,G=0,B=0
  for(let v=0;v<5;v++)for(let u=0;u<5;u++){
   let xx=l+Math.floor((x+(u+.5)/5)*scale),yy=t+Math.floor((y+(v+.5)/5)*(b-t+1)/height)
   let o=(yy*w+xx)*4,k=buf[o+3]
   a+=k;R+=buf[o]*k;G+=buf[o+1]*k;B+=buf[o+2]*k
  }
  if(a<25*109)continue
  let rgba=Buffer.from([Math.round(R/a),Math.round(G/a),Math.round(B/a),255])
  let tx=(mirror?95-left-x:left+x)*2,ty=(top+y)*2
  for(let v=0;v<2;v++)for(let u=0;u<2;u++)rgba.copy(tile,((ty+v)*192+tx+u)*4)
 }
 return tile
}
const widths={n1:82,n2:76,n3:75,n4:69,n5:82,n6:83,k1:85,k2:85,k3:85,k4:85,k5:85,k6:85,l1:87,l2:85,l3:86,l4:86,l5:85,l6:86,w1:86,w2:85,w3:85,w4:86,w5:86,w6:85,p1:88,p2:90,p3:89,p4:87,p5:86,p6:84,j1:82,j2:76,j3:78,j4:90}
const pos={n1:0,n2:0,n3:0,n4:-5,n5:0,n6:0,k1:0,k2:0,k3:0,k4:0,k5:0,k6:0,l1:1,l2:0,l3:0,l4:0,l5:0,l6:0,w1:1,w2:0,w3:0,w4:0,w5:0,w6:0,p1:0,p2:-1,p3:-1,p4:-1,p5:-1,p6:0,j1:0,j2:0,j3:0,j4:-2}
function F(id,dy=0,dx=0){return sample(id,widths[id],91+dy,pos[id]+dx)}
const R=(rev)=>[91,91,88,79,84,90,91,91].map((ground,i)=>sample('r'+(i+1),[88,86,88,88,89,88,87,87][i],ground,[0,0,0,0,0,0,0,0][i],rev))
let rows=[
[F('k1'),F('w1'),F('w2'),F('w1'),F('k1'),F('k1')],
R(false),R(true),
[F('l5'),F('l6'),F('l5'),F('l4')],
[F('n5'),F('n4',-8),F('n3',-12),F('n4',-5),F('n6')],
[F('k1'),F('p1'),F('p2'),F('p3'),F('p3'),F('p2'),F('p1'),F('p1')],
[F('p4'),F('p5'),F('l3',0,-2),F('l3',0,-2),F('p5'),F('p4')],
[F('k2'),F('k3',2),F('k1'),F('k5'),F('k6',2),F('k1')],
[F('k1'),F('k1'),F('w2'),F('w3'),F('w3'),F('w2')]
]

function quiet(lift){
 const first=F('k1'),tile=Buffer.from(first)
 // Independent upper cel. The lower cel and curled tail stay planted.
 for(let y=0;y<151;y++){
  const offset=Math.min(lift,Math.round(lift*(151-y)/13))
  for(let x=0;x<192;x++){
   const dy=x<140?offset:Math.round(offset*Math.max(0,155-x)/15)
   tile.writeUInt32BE(first.readUInt32BE(4*((y+dy)*192+x)),4*(y*192+x))
  }
 }
 return tile
}
rows[0]=[0,1,2,2,1,0].map(quiet)
function typing(cat,i){
 const frame=Buffer.alloc(cat.length)
 const ink=0x321d2aff,base=0x2c515bff,shell=0x599299ff,rim=0xa1e3dbff,shade=0x295765ff
 function block(x,y,w,h,v){for(let j=y;j<y+h;j++)for(let k=x;k<x+w;k++)frame.writeUInt32BE(v,4*(192*j+k))}
 function key(x,y,w,h,face,side,top){
 block(x+2,y,w-4,h,ink);block(x,y+2,w,h-4,ink)
 block(x+2,y+2,w-4,h-4,side);block(x+2,y+2,w-4,h-8,face)
 block(x+4,y+2,w-8,2,top);block(x+2,y+4,2,h-10,top)
 }
 // Mint mechanical keyboard. The back row sinks beneath the matching mitten.
 key(20,169,132,35,shell,base,rim)
 let active=[2,1,0,4,4,0][i]
 for(let k=0;k<6;k++){
  let hit=active==k+1,dy=hit?5:0
  key(26+k*20,167+dy,20,20-dy,hit?0xffc05aff:0x70d7caff,hit?0xc06635ff:shade,hit?0xffed9fff:0xc1ffefff)
 }
 for(let y=0;y<186;y++)for(let x=0;x<192;x++){
 let off=4*(192*y+x)
 if(cat[off+3]&&(y<166||x<20||x>=152||y<179||y<184&&active))frame.writeUInt32BE(cat.readUInt32BE(off),off)
 }
 let xs=[25,44,63,109,128],ws=[19,19,46,19,19]
 for(let k=0;k<5;k++){
   const space=k==2,pressed=(k==1&&i==0)||(k==0&&i==1)||(k==3&&i==3)||(k==3&&i==4)
   let down=pressed?(i==3?2:5):0
   key(xs[k],181+down,ws[k],18-down,pressed?0xffb247ff:space?0xffeed2ff:0x68decaff,pressed?0xb95131ff:space?0xb78265ff:shade,pressed?0xffef87ff:space?0xfffdf0ff:0xd6fff6ff)
 }
 return frame
}
rows[7]=rows[7].map(typing)


function sign(id,cx,cy,px,py,angle){
 let tile=F(id), side=30
 // A short wooden grip tucks behind the kitten's paw.
 function pixel(x,y,col){
  if(x<1||x>=95||y<1||y>=103)throw Error([x,y])
  for(let a=0;a<2;a++)for(let b=0;b<2;b++)tile.writeUInt32BE(col,4*((y*2+b)*192+x*2+a))
 }
 const dark=0x45232cff
 // Rigid grip and ferrule, two sliding sections, depth behind unmodified mitten.
 let lean=(cx-px)/(py-cy),norm=Math.sqrt(1+lean*lean)
 for(let y=cy;y<py+17;y++)for(let x=px-13;x<cx+9;x++){
  let t=((py-y)+(x-px)*lean)/norm, v=((x-px)-(py-y)*lean)/norm
  let width=t>26?1.85:t>16?2.5:3.15
  let color=t>26?(v<0?0x83a4baff:0xf1fcffff):t>16?(v<0?0x459b9cff:0x85f3dcff):(v<0?0x067775ff:0x24baa6ff)
  if(t < -14.8)continue
  if(t < -11.5 || t>12&&t<16 || t>23&&t<26){
   width=t>23?3.3:4
   color=v<0?0xef9c46ff:0xffe596ff
   if(t < -13.5 || t>12&&t<13 || t>15&&t<16 || t>23&&t<24 || t>25&&t<26)color=dark
  }
  if(Math.abs(v)>width)continue
  if(Math.abs(v)>width-1.05)color=dark
  let p=(y*192+x)*8
  if(Math.abs(t)<12 && tile[p+3] && tile[p]<182&&tile[p+1]<118)continue
  pixel(x,y,color)
 }
 function round(x,y,w,h,r){let a=Math.abs(x),b=Math.abs(y);return a<=w&&b<=h&&a+b<=w+h-r}
 for(let y=-19;y<=19;y++)for(let x=-19;x<=19;x++){
  let a=Math.round(x*Math.cos(angle)+y*Math.sin(angle)),b=Math.round(y*Math.cos(angle)-x*Math.sin(angle))
  if(!round(a,b,15,14,4))continue
  let color=dark
  if(round(a,b,13,12,3))color=0xb07549ff
  if(round(a,b+1,13,11,3))color=0xffd28aff
  if(round(a,b+1,12,10,3))color=0xfff7daff
  if(round(a,b+1,11,9,2))color=0xfffcecff
  const mark=(v)=>Math.min(...[[-8,-1,-3,4],[-3,4,7,-6]].map(([x0,y0,x1,y1])=>{
    let u=x1-x0,w=y1-y0,t=Math.min(1,Math.max(0,((a-x0)*u+(v-y0)*w)/(u*u+w*w)))
    return Math.hypot(a-x0-u*t,v-y0-w*t)
  }))
  if(mark(b-1)<2.6)color=0x084d47ff
  if(mark(b)<2.6)color=0x00866cff
  if(mark(b)<1.5)color=0x11bc89ff
  pixel(cx+x,cy+y,color)
 }
 return tile
}
rows[8]=[sign('l5',76,37,59,73,0),sign('l5',74,43,59,73,0),sign('l5',77,34,59,73,0),sign('w3',77,24,54,74,0),sign('w3',76,27,54,74,0),sign('w3',76,27,54,74,0)]

let atlas=Buffer.alloc(1536*1872*4),frames=[]
rows.forEach((row,r)=>{frames.push([]);row.forEach((tile,f)=>{
 for(let y=0;y<208;y++)tile.copy(atlas,((208*r+y)*1536+192*f)*4,768*y,768*(y+1))
 frames[r].push(png(192,208,tile).toString('base64'))
})})
fs.writeFileSync('atlas.png',png(1536,1872,atlas))
fs.writeFileSync('anim.json',JSON.stringify({frames,timings}))

const proof=Buffer.alloc(768*936*4)
for(let y=0;y<936;y++)for(let x=0;x<768;x++){
let i=(y*2*1536+x*2)*4, v=atlas.readUInt32BE(i)
proof.writeUInt32BE(v||([0,3,5,7].includes(Math.floor(y/104))?0xfff4e7ff:0x25334aff),4*(y*768+x))}
fs.writeFileSync('check.png',png(768,936,proof))

const dir='miso-siamese-v32/'
fs.mkdirSync(dir,{recursive:true});const meta={id:'miso-siamese-v32',displayName:'米酥 · V3.2',description:'一只爱趴着的蓝眼睛暹罗幼猫。工作时敲键盘，等你时歪头，结果就绪时举起对勾牌。',spritesheetPath:'spritesheet.webp'}
fs.writeFileSync(dir+'pet.json',JSON.stringify(meta,null,2))
require("child_process").execFileSync("python",["-c","from PIL import Image;Image.open('atlas.png').save('miso-siamese-v32/spritesheet.webp',lossless=True,exact=True,method=6)"],{windowsHide:true})
let decoded=execute(['-i',dir+'spritesheet.webp','-pix_fmt','rgba','-f','rawvideo','pipe:1'])
if(!decoded.equals(atlas))throw Error('WebP mismatch')

