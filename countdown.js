(function(){
  function tick(){
    const target=new Date(window.CONVITE.casal.dataISO).getTime(), now=Date.now(), diff=Math.max(0,target-now);
    const d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);
    const f=n=>String(n).padStart(2,"0");
    ["days","hours","minutes","seconds"].forEach((id,i)=>document.getElementById(id).textContent=f([d,h,m,s][i]));
  }
  setInterval(tick,1000);tick();
})();