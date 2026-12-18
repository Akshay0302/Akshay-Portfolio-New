// Resizes each image in public/f/images to the size it is really shown at (see image-needs.json,
// measured at 1440/810/393 wide, retina), never above 2880px. Soft images get sharper, huge ones lighter.
import sharp from "sharp";
import {readdirSync,readFileSync,writeFileSync,existsSync,statSync} from "fs";
const DIR="public/f/images", MAN="optimized-images.json", CAP=2880;
const needs=JSON.parse(readFileSync("image-needs.json","utf8"));
const man=existsSync(MAN)?JSON.parse(readFileSync(MAN,"utf8")):{};
const groups={};
for(const f of readdirSync(DIR)){const m=f.match(/^(.*?)(?:~q~.*)?\.(webp|jpe?g|png)$/i);if(m)(groups[m[1]+"."+m[2].toLowerCase()]??=[]).push(f);}
const FLOOR_W=620;
let before=0,after=0,sharper=0,lighter=0;
for(const [,files] of Object.entries(groups)){
  const meta={};let src=null;
  for(const f of files){const md=await sharp(`${DIR}/${f}`,{limitInputPixels:false}).metadata();meta[f]=md;if(md.pages>1)meta[f].anim=true;if(!src||md.width*md.height>meta[src].width*meta[src].height)src=f;}
  const todo=files.filter(f=>man[f]!==statSync(`${DIR}/${f}`).size||meta[f].width<Math.min(meta[src].width,FLOOR_W));
  if(!todo.length) continue;
  if(meta[src].anim){todo.forEach(f=>man[f]=statSync(`${DIR}/${f}`).size);continue;}
  const srcBuf=readFileSync(`${DIR}/${src}`);
  for(const f of todo){
    const p=`${DIR}/${f}`,size=statSync(p).size,cw=meta[f].width,sw=meta[src].width;
    const key=decodeURIComponent(f), need=needs[key];
    const sd=+(f.match(/scale-down-to=(\d+)/)||[])[1]||0;
    let target;
    const FLOOR=640;
    if(need) target=Math.min(sw,CAP,Math.ceil(need*1.1));
    else if(sd) target=Math.min(sw,CAP,Math.max(cw,sd));
    else target=Math.min(sw,CAP);
    target=Math.max(target,Math.min(sw,FLOOR));
    if(target>=cw*0.92&&target<=cw*1.08||(target>cw&&cw>=sw)){man[f]=size;continue;}
    const ext=f.split(".").pop().toLowerCase();
    let s=sharp(target===sw&&!sd?srcBuf:srcBuf,{limitInputPixels:false}).rotate().resize({width:target,withoutEnlargement:true,kernel:"lanczos3"});
    s=ext==="webp"?s.webp({quality:84,effort:5}):ext==="png"?s.png({compressionLevel:9,effort:8}):s.jpeg({quality:85,mozjpeg:true});
    const out=await s.toBuffer();
    const up=target>cw;
    if(!up&&out.length>=size*0.95){man[f]=size;continue;}
    writeFileSync(p,out);man[f]=out.length;before+=size;after+=out.length;up?sharper++:lighter++;
  }
}
writeFileSync(MAN,JSON.stringify(man));
console.log(`made ${lighter} lighter, ${sharper} sharper; ${(before/1e6).toFixed(1)}MB -> ${(after/1e6).toFixed(1)}MB on touched files`);
