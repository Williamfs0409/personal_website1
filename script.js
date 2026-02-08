
window.addEventListener("load",()=>{
  document.getElementById("loader").style.display="none";
});

const words=[
  "IT Student Portfolio",
  "Web2 • Web3 • AI • Blockchain",
  "Fortis fortuna adiuvat"
];
let i=0,j=0;
const typing=document.getElementById("typing");

function type(){
  if(j<words[i].length){
    typing.textContent+=words[i][j++];
    setTimeout(type,80);
  }else setTimeout(erase,1800);
}
function erase(){
  if(j>0){
    typing.textContent=words[i].substring(0,--j);
    setTimeout(erase,40);
  }else{
    i=(i+1)%words.length;
    setTimeout(type,400);
  }
}
type();

const sections=document.querySelectorAll(".section");
const obs=new IntersectionObserver(e=>{
  e.forEach(x=>x.isIntersecting&&x.target.classList.add("show"));
},{threshold:.2});
sections.forEach(s=>obs.observe(s));

document.addEventListener("mousemove",e=>{
  const img=document.querySelector(".hero-image img");
  if(!img) return;
  const x=(window.innerWidth/2-e.pageX)/60;
  const y=(window.innerHeight/2-e.pageY)/60;
  img.style.transform=`translate(${x}px,${y}px)`;
});
