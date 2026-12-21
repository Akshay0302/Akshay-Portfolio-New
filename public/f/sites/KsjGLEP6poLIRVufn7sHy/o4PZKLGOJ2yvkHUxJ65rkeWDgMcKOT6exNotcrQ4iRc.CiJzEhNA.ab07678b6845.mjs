import{t as e}from"./rolldown-runtime.Bi-D_2cA.ab07678b6845.mjs";async function t(e,t,i){let a=r[e],o=a?await a(t,i):void 0,s={bodyEnd:[],bodyStart:[],headEnd:[],headStart:[]};for(let t of n){if(t.pageIds&&!t.pageIds.has(e))continue;let n=t.code(o,i);n&&s[t.placement].push({...t,code:n})}return s}var n,r,i,a;function o(){return(o=e((()=>{n=[{code:(e,t)=>`<script>(function(){
var RTL=/^(ar|he|iw|fa|ur|ps|sd|ug|yi|dv)(-|$)/i,h=document.documentElement,mine=false;
function sync(){
var l=h.getAttribute("lang")||"",rtl=RTL.test(l)||/(^|\\s)translated-rtl(\\s|$)/.test(h.className);
if(rtl){if(h.getAttribute("dir")!=="rtl"){h.setAttribute("dir","rtl");mine=true}}
else if(mine){h.setAttribute("dir","ltr");mine=false}
}
sync();
new MutationObserver(sync).observe(h,{attributes:true,attributeFilter:["lang","class"]});
})();<\/script>`,id:`dM31Vr8SW`,loadMode:`always`,name:`RTL direction (browser translate)`,placement:`headStart`}],r={},i={bodyEnd:[],bodyStart:[],headEnd:[],headStart:[`ZFmZEXeB3`,`dM31Vr8SW`]},a={exports:{snippetsSorting:{type:`variable`,annotations:{framerContractVersion:`1`}},getSnippets:{type:`function`,isAsync:!0,annotations:{framerContractVersion:`1`}},__FramerMetadata__:{type:`variable`}}}})))()}o();export{a as __FramerMetadata__,t as getSnippets,i as snippetsSorting};
//# sourceMappingURL=o4PZKLGOJ2yvkHUxJ65rkeWDgMcKOT6exNotcrQ4iRc.CiJzEhNA.ab07678b6845.mjs.map