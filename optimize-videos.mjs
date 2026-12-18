// Re-encodes the heavy videos in public/f/assets (same file names, picture only, audio untouched).
// Needs ffmpeg: FFMPEG=/path/to/ffmpeg node optimize-videos.mjs
import {readdirSync,statSync,readFileSync,writeFileSync,existsSync,renameSync,rmSync} from "fs";
import {execFileSync,spawnSync} from "child_process";
const FF=process.env.FFMPEG||"ffmpeg";
const DIR="public/f/assets", MAN="optimized-videos.json", MIN=900_000;
const SKIP=/^aegis-/; // already encoded by patches.mjs
const man=existsSync(MAN)?JSON.parse(readFileSync(MAN,"utf8")):{};
for(const f of readdirSync(DIR).filter(f=>/\.(mp4|mov)$/.test(f)&&!SKIP.test(f))){
  const p=`${DIR}/${f}`, size=statSync(p).size;
  if(size<MIN||man[f]===size) continue;
  const tmp=`${p}.tmp.mp4`;
  const info=spawnSync(FF,["-hide_banner","-i",p],{encoding:"utf8"}).stderr;
  const w=+(info.match(/Video:.* (\d{3,5})x(\d{3,5})/)||[])[1]||0;
  const crf=process.env.CRF||"27";
  const args=["-y","-v","error","-i",p,"-map","0:v:0","-map","0:a?","-c:v","libx264","-preset","slow","-crf",crf,"-pix_fmt","yuv420p","-movflags","+faststart","-c:a","copy"];
  if(w>2560) args.push("-vf","scale=2560:-2");
  args.push("-f","mp4",tmp);
  execFileSync(FF,args,{stdio:"inherit"});
  const n=statSync(tmp).size;
  if(n<size*0.9){ renameSync(tmp,p); man[f]=n; console.log(f,(size/1e6).toFixed(2),"->",(n/1e6).toFixed(2),"MB"); }
  else { rmSync(tmp); man[f]=size; console.log(f,"kept (",(n/1e6).toFixed(2),"not smaller enough)"); }
}
writeFileSync(MAN,JSON.stringify(man,null,1));
