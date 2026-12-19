// Builds the static images used by the Lucid page from the mirrored originals.
import sharp from "sharp";import fs from "fs";
const D="public/f/images/",O="public/f/lucid/";
const big=id=>D+fs.readdirSync(D).filter(x=>x.startsWith(id+".")||x.startsWith(id+"~")).sort((a,b)=>fs.statSync(D+b).size-fs.statSync(D+a).size)[0];
fs.copyFileSync("overrides/lucid-mobile-app.webp",O+"mobile-app.webp"); // capture of the old "App Mockup" card
const out=async(id,name,w,fmt="webp")=>{let s=sharp(big(id)).resize({width:w,withoutEnlargement:true});s=fmt==="jpg"?s.jpeg({quality:86,mozjpeg:true}):s.webp({quality:84});const i=await s.toFile(O+name);console.log(name,i.width,i.height,(i.size/1e3|0)+"KB");};
await out("cBgX0dv4hsT6BWI739Oli9b3s","hero.jpg",2560,"jpg");
await out("KOr04cqIfO4E1rOa9vwHXTXrlhg","portrait.webp",1400);
await out("j73SAHrxTYhq8XHhxzj3j7Otw4Q","air-ux.webp",1408);
await out("tEBnP7nd2eGf3uP1xxDWOxEsik","gravity.webp",1500);
await out("Vhm3Vo2LDomvwbbIbJeeP9zWgc","skyline.webp",2400);
await out("r9qxKsi7T9JMTbLnFYppcOFIM0","photo-1.webp",2400);
await out("AnsKjpwjatewLe4GH87xWI7eCA","photo-2.webp",2400);
await out("YQLhxdX8yVgItbYo7J8SBAhl34","photo-3.webp",2400);
fs.writeFileSync(O+"lucid-logo.svg",fs.readFileSync("overrides/lucid-logo.svg","utf8"));
