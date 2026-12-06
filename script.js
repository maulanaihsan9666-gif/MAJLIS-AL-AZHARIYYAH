var WA_NUM="6289509624042", REK="[087898607154]"; // isi nomor WhatsApp (format 628...) dan nomor rekening
var val=0, amts=document.querySelectorAll(".amt"), n=document.getElementById("n");
amts.forEach(function(b){b.onclick=function(){amts.forEach(function(x){x.classList.remove("on")});b.classList.add("on");val=+b.dataset.v;n.value=""}});
n.oninput=function(){amts.forEach(function(x){x.classList.remove("on")});val=+n.value||0};
document.getElementById("rek").textContent=REK;
document.getElementById("cp").onclick=function(){var b=this;try{navigator.clipboard.writeText(REK).then(function(){b.textContent="Tersalin";setTimeout(function(){b.textContent="Salin"},1500)})}catch(e){}};
document.getElementById("wa").onclick=function(){
 var j=document.getElementById("j").value, nm=document.getElementById("nm").value||"Hamba Allah";
 var rp=val?"Rp "+val.toLocaleString("id-ID"):"[nominal]";
 var t="Assalamu\u2019alaikum, saya "+nm+" telah berinfak untuk "+j+" sebesar "+rp+". Mohon dicatat. Jazakumullahu khairan.";
 window.open("https://wa.me/"+WA_NUM+"?text="+encodeURIComponent(t),"_blank");
};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
