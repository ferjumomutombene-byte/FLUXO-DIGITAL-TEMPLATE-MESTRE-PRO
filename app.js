document.addEventListener("DOMContentLoaded",()=>{
  const c=window.CONVITE;
  const params=new URLSearchParams(location.search);
  const guest=params.get("convidado");
  document.body.dataset.theme=params.get("tema")||c.tema||"editorial";

  const $=s=>document.querySelector(s);
  const set=(s,v)=>{const el=$(s);if(el)el.textContent=v};

  set("#navMonogram",c.casal.monograma);
  set("#heroEyebrow",c.abertura.eyebrow);
  set("#heroTitle",c.abertura.titulo);
  set("#heroDate",c.casal.data);
  set("#heroSubtitle",c.abertura.subtitulo);
  set("#quoteText","“"+c.versiculo.texto+"”");
  set("#quoteRef",c.versiculo.referencia);
  document.querySelector(".hero").style.setProperty("--hero-image",`url("${c.abertura.foto}")`);

  $("#timeline").innerHTML=c.historia.map(x=>`<article class="story-item"><span class="story-num">${x.numero}</span><h3>${x.titulo}</h3><p>${x.texto}</p></article>`).join("");
  $("#galleryGrid").innerHTML=c.galeria.map(x=>`<figure class="gallery-card"><img src="${x.src}" alt="${x.legenda}" loading="lazy"><figcaption class="gallery-caption">${x.legenda}</figcaption></figure>`).join("");
  $("#schedule").innerHTML=c.programacao.map(x=>`<article class="event"><div class="time">${x.hora}</div><h3>${x.titulo}</h3><p>${x.local}</p></article>`).join("");

  set("#locationName",c.local.nome);set("#locationAddress",c.local.endereco);$("#mapsBtn").href=c.local.maps;
  $("#companyLogo").src=c.empresa.logo;set("#companySlogan",c.empresa.slogan);set("#companyWhatsapp","+"+c.contacto.whatsapp);set("#companyEmail",c.contacto.email);

  const input=$("#guestName"); if(guest){input.value=guest; input.readOnly=true}
  const whatsapp=`https://wa.me/${c.contacto.whatsapp}?text=${encodeURIComponent("Olá! Sou "+(guest||"[meu nome]")+". Confirmo a minha presença no casamento de "+c.casal.noivo+" & "+c.casal.noiva+".")}`;
  $("#whatsappBtn").href=whatsapp;
  $("#emailBtn").href=`mailto:${c.contacto.email}?subject=${encodeURIComponent("Confirmação — "+c.casal.noivo+" & "+c.casal.noiva)}&body=${encodeURIComponent("Olá! Sou "+(guest||"[meu nome]")+". Confirmo a minha presença.")}`;

  // Menu
  $("#menuBtn").onclick=()=>$("#menu").classList.toggle("open");
  document.querySelectorAll("#menu a").forEach(a=>a.onclick=()=>$("#menu").classList.remove("open"));
  window.addEventListener("scroll",()=>$(".nav").classList.toggle("scrolled",scrollY>60));

  // Theme demo switcher
  const switcher=$("#themeSwitcher");
  if(!c.showThemeSwitcher) switcher.style.display="none";
  switcher.querySelectorAll("button").forEach(b=>{
    b.classList.toggle("active",b.dataset.theme===document.body.dataset.theme);
    b.onclick=()=>{document.body.dataset.theme=b.dataset.theme;switcher.querySelectorAll("button").forEach(x=>x.classList.remove("active"));b.classList.add("active");history.replaceState({}, "", location.pathname+"?tema="+b.dataset.theme+(guest?"&convidado="+encodeURIComponent(guest):""))}
  });

  // Gifts
  const key="fluxo_presentes_"+c.casal.monograma.replace(/\W/g,"");
  let reservations=JSON.parse(localStorage.getItem(key)||"{}");
  const name=()=>input.value.trim()||"Convidado";
  function renderGifts(){
    $("#giftGrid").innerHTML=c.presentes.map(g=>{
      const list=reservations[g.id]||[];
      const mine=list.some(x=>x.toLowerCase()===name().toLowerCase());
      const full=list.length>=g.limite;
      return `<article class="gift"><div><h3>${g.nome}</h3><p>${list.length}/${g.limite} reserva(s)</p></div><button ${full&&!mine?"disabled":""} data-gift="${g.id}">${mine?"CANCELAR":full?"ESGOTADO":"RESERVAR"}</button></article>`
    }).join("");
    document.querySelectorAll("[data-gift]").forEach(btn=>btn.onclick=()=>{
      const id=btn.dataset.gift,g=c.presentes.find(x=>x.id==id),n=name();
      if(!n||n==="Convidado"){toast("Digite o seu nome antes de reservar.");return}
      reservations[id]=reservations[id]||[];
      const idx=reservations[id].findIndex(x=>x.toLowerCase()===n.toLowerCase());
      if(idx>=0) reservations[id].splice(idx,1); else if(reservations[id].length<g.limite) reservations[id].push(n); else return;
      localStorage.setItem(key,JSON.stringify(reservations));renderGifts();toast(idx>=0?"Reserva cancelada.":"Presente reservado para "+n+".");
    });
  }
  input.addEventListener("input",renderGifts); renderGifts();

  function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
  setTimeout(()=>$("#preloader").classList.add("hide"),700);
});