(()=>{"use strict";
const $=id=>document.getElementById(id),canvas=$("maze"),ctx=canvas.getContext("2d"),W=21,H=15,T=40;
const NORMAL=[
["FAKE NEWS","Anda menerima berita tular tentang perubahan jadual sekolah. Apakah tindakan paling tepat sebelum berkongsi berita itu?",["Terus kongsi supaya semua orang tahu","Semak pengumuman rasmi dan sahkan melalui sumber dipercayai","Percaya kerana ramai telah berkongsi","Kongsi dengan nota mungkin benar"],1,"Maklumat perlu disahkan melalui sumber rasmi atau sumber yang boleh dipercayai."],
["SUMBER MAKLUMAT","Antara berikut, yang manakah petunjuk paling kukuh bahawa sesuatu artikel boleh dipercayai?",["Tajuk sensasi dan banyak tanda seru","Penulis, tarikh, bukti dan rujukan yang jelas","Jumlah perkongsian yang tinggi","Reka bentuk laman yang menarik"],1,"Identiti penulis, tarikh, bukti dan rujukan membantu menilai kredibiliti."],
["JEJAK DIGITAL","Apakah maksud jejak digital?",["Rekod aktiviti yang ditinggalkan semasa menggunakan peranti dan internet","Fail yang hanya disimpan dalam komputer","Kata laluan akaun media sosial","Sejarah cetakan dokumen"],0,"Aktiviti dalam talian boleh meninggalkan rekod digital."],
["KATA KUNCI CARIAN","Anda ingin mencari panduan keselamatan siber untuk murid sekolah. Kata kunci manakah paling berkesan?",["Internet","Keselamatan","Panduan keselamatan siber untuk murid sekolah","Komputer dan telefon"],2,"Kata kunci khusus membantu mendapatkan hasil carian yang lebih relevan."],
["PRIVASI","Orang yang tidak dikenali meminta alamat rumah anda. Apakah tindakan paling selamat?",["Berikan alamat supaya mudah berjumpa","Minta dia merahsiakannya","Jangan kongsi maklumat peribadi dan maklumkan orang dewasa dipercayai","Berikan alamat sekolah sahaja"],2,"Jangan berkongsi maklumat peribadi dengan individu yang tidak dikenali."],
["MEDIA SOSIAL","Apakah tindakan yang menunjukkan etika komunikasi digital yang baik?",["Membalas komen dengan hinaan","Menyebarkan tangkap layar perbualan peribadi","Menghormati pandangan dan menggunakan bahasa sopan","Membuat akaun palsu untuk mengusik orang"],2,"Komunikasi digital perlu berhemah dan menghormati orang lain."],
["FAKTA & PENDAPAT","Apakah perbezaan utama antara fakta dengan pendapat?",["Fakta boleh disokong bukti, pendapat ialah pandangan seseorang","Fakta sentiasa lebih panjang","Pendapat mesti datang daripada pakar","Tiada perbezaan"],0,"Fakta boleh disemak melalui bukti, manakala pendapat menyatakan pandangan."],
["KONTEKS MEDIA","Anda menemui gambar lama yang dikongsi semula sebagai kejadian hari ini. Apakah yang patut disemak?",["Warna gambar sahaja","Tarikh, konteks asal dan sumber gambar","Jumlah komen","Nama orang yang berkongsi sahaja"],1,"Tarikh dan konteks asal penting untuk mengelakkan salah maklumat."],
["PENGURUSAN MAKLUMAT","Mengapakah maklumat daripada beberapa sumber perlu dibandingkan?",["Supaya tugasan menjadi lebih panjang","Untuk memilih laman yang paling cantik","Untuk mengesahkan ketepatan dan mengesan percanggahan","Supaya tidak perlu membaca sumber asal"],2,"Perbandingan sumber membantu menilai ketepatan dan mengenal pasti percanggahan."]
];
const HARD=[
["PENILAIAN SUMBER LANJUTAN","Dua laman melaporkan angka berbeza tentang isu yang sama. Apakah kaedah penilaian paling kukuh sebelum memetik angka tersebut?",["Pilih angka daripada laman paling atas dalam carian","Pilih angka yang paling hampir dengan pendapat sendiri","Jejak kedua-dua angka kepada data asal, semak kaedah pengumpulan dan tarikh penerbitan","Ambil purata tanpa menyemak konteks"],2,"Semak sumber primer, metodologi dan tarikh. Kedudukan carian tidak membuktikan ketepatan."],
["HAK CIPTA & LESEN","Imej Creative Commons menetapkan atribusi dan penggunaan bukan komersial. Anda mahu menggunakannya dalam bahan promosi berbayar. Apakah tindakan tepat?",["Gunakan imej dan letakkan pautan sahaja","Gunakan kerana semua imej Creative Commons bebas untuk semua tujuan","Semak syarat lesen dan dapatkan kebenaran atau pilih bahan yang membenarkan penggunaan komersial","Potong tanda air"],2,"Patuhi syarat lesen. Penggunaan komersial memerlukan lesen atau kebenaran yang sesuai."],
["ALGORITMA & BIAS","Dua pengguna mencari isu sama tetapi menerima cadangan berita berbeza. Apakah penjelasan paling munasabah?",["Enjin carian sentiasa rawak","Sistem pemperibadian mungkin menggunakan sejarah carian, lokasi dan interaksi pengguna","Salah seorang pasti menerima berita palsu","Internet memaparkan semua kandungan secara sama rata"],1,"Sistem cadangan boleh mempersonalisasikan kandungan berdasarkan data dan tingkah laku."],
["MISINFORMASI & DISINFORMASI","Apakah perbezaan paling tepat antara misinformasi dengan disinformasi?",["Misinformasi ialah maklumat salah yang dikongsi tanpa niat menipu; disinformasi disebarkan dengan sengaja untuk mengelirukan","Kedua-duanya hanya merujuk kepada iklan","Disinformasi sentiasa berbentuk video","Misinformasi hanya berlaku dalam media cetak"],0,"Perbezaan utama ialah niat untuk mengelirukan."],
["KESELAMATAN DATA","Aplikasi kalkulator meminta akses lokasi, kenalan dan mikrofon. Apakah keputusan paling wajar?",["Benarkan semua akses","Semak keperluan kebenaran, hadkan akses tidak relevan dan pilih aplikasi lebih sesuai","Kongsi akaun dengan rakan","Matikan kata laluan telefon"],1,"Kebenaran aplikasi perlu sepadan dengan fungsi. Hadkan pengumpulan data tidak diperlukan."],
["PENGESAHAN KANDUNGAN DIGITAL","Video kelihatan menunjukkan tokoh membuat kenyataan kontroversi. Apakah langkah pengesahan paling menyeluruh?",["Nilai berdasarkan jumlah tontonan","Terus percaya jika wajah dan suara meyakinkan","Cari rakaman asal dan laporan sumber bebas, semak konteks, tarikh serta kemungkinan manipulasi","Kongsi dahulu dan tunggu pembetulan"],2,"Video boleh dimanipulasi atau dikeluarkan daripada konteks. Semak sumber asal dan pengesahan bebas."]
];
let name="",gender="boy",world=1,paused=false,audioMuted=false,grid=[],player={x:1,y:1},spawn={x:1,y:1},portal={x:1,y:1},exit={x:1,y:1},points={},done=new Set(),usedN=new Set(),usedH=new Set(),question=null,cp=0,locked=false,active=false,code="",toastTimer,selectedAnswerIndex=0;
function screen(id){["setup","game","portal","win"].forEach(s=>$(s).classList.toggle("hidden",s!==id));}
document.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{gender=b.dataset.char;document.querySelectorAll(".choice").forEach(x=>x.classList.toggle("active",x===b));});
$("setupForm").onsubmit=e=>{e.preventDefault();name=$("playerName").value.trim();if(!name)return;done.clear();usedN.clear();usedH.clear();world=1;paused=false;active=true;build();screen("game");hud();draw();startGameMusic();toast("Misi bermula! Cari tiga checkpoint di Maze 1.");};
$("enterFinal").onclick=()=>{world=2;active=true;locked=false;build();screen("game");hud();draw();toast("Maze terakhir! Soalan lebih mencabar menanti.");startGameMusic();};
$("newPlayer").onclick=()=>{active=false;$("playerName").value="";screen("setup");};
$("exitButton").onclick=()=>{if(done.size===5)win();};
$("continue").onclick=()=>{ $("questionModal").classList.add("hidden");locked=false;if(world===1&&done.size===3){screen("portal");active=false;paused=false;}else{hud();draw();}};
$("retry").onclick=()=>{ $("retry").classList.add("hidden");showQuestion(cp);};
$("certificate").onclick=certificate;
$("copyCode").onclick=async()=>{try{await navigator.clipboard.writeText(code);toast("Kod tuntutan disalin.");}catch{toast("Kod tuntutan: "+code);}};
let repeatMoveTimer=null;
document.querySelectorAll("[data-dir]").forEach(b=>{
 b.addEventListener("pointerdown",e=>{e.preventDefault();move(b.dataset.dir);clearInterval(repeatMoveTimer);repeatMoveTimer=setInterval(()=>move(b.dataset.dir),145);});
 ["pointerup","pointerleave","pointercancel","lostpointercapture"].forEach(ev=>b.addEventListener(ev,()=>clearInterval(repeatMoveTimer)));
});
function consoleAction(key){
 const modalOpen=!$("questionModal").classList.contains("hidden");
 if(key==="A"){
  if(modalOpen){if(!$ ("continue").classList.contains("hidden"))$("continue").click();else if(!$ ("retry").classList.contains("hidden"))$("retry").click();else{const options=[...$("answers").querySelectorAll(".answer:not(:disabled)")];const chosen=options[selectedAnswerIndex]||options[0];if(chosen)chosen.click();}}
  else if(done.size===5&&world===2)$("exitButton").click();
  return;
 }
 if(key==="B"){
  if(modalOpen&&!$("retry").classList.contains("hidden"))$("retry").click();
  else if(modalOpen&&!$("continue").classList.contains("hidden"))$("continue").click();
  else toast("B: Kembali / batal. Pilih jawapan untuk meneruskan.");
  return;
 }
 if(key==="MENU"||key==="START"){
  if(modalOpen)return;
  paused=!paused;active=!paused;toast(paused?"PERMAINAN DIJEDA":"PERMAINAN DISAMBUNGKAN");return;
 }
 if(key==="SELECT"){
  audioMuted=!audioMuted;$("gameMusic").muted=audioMuted;$("winMusic").muted=audioMuted;toast(audioMuted?"AUDIO DIMATIKAN":"AUDIO DIHIDUPKAN");return;
 }
 if(key==="L"||key==="R"){
  const a=$("gameMusic"),b=$("winMusic"),delta=key==="L"?-.1:.1;
  a.volume=Math.max(0,Math.min(1,a.volume+delta));b.volume=Math.max(0,Math.min(1,b.volume+delta));toast("VOLUME "+Math.round(a.volume*100)+"%");
 }
}
document.querySelectorAll("[data-console]").forEach(b=>b.addEventListener("click",()=>consoleAction(b.dataset.console)));
document.addEventListener("keydown",e=>{
 const key=e.key.toLowerCase();
 if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(key))e.preventDefault();
 if(key==="arrowup")move("up");else if(key==="arrowdown")move("down");else if(key==="arrowleft")move("left");else if(key==="arrowright")move("right");
 else if(key==="a"||key==="enter")consoleAction("A");else if(key==="b"||key==="escape")consoleAction("B");else if(key===" ")consoleAction("START");
});
function rand(n){return Math.floor(Math.random()*n);}
function mazeGen(seed){let s=seed>>>0,r=n=>{s=(s*1664525+1013904223)>>>0;return s%n;},a=Array.from({length:H},()=>Array(W).fill(1)),stack=[{x:1,y:1}];a[1][1]=0;while(stack.length){let p=stack[stack.length-1],dirs=[[0,-2],[2,0],[0,2],[-2,0]];for(let i=dirs.length-1;i>0;i--){let j=r(i+1);[dirs[i],dirs[j]]=[dirs[j],dirs[i]];}let moved=false;for(let [dx,dy] of dirs){let x=p.x+dx,y=p.y+dy;if(x>0&&x<W-1&&y>0&&y<H-1&&a[y][x]){a[p.y+dy/2][p.x+dx/2]=0;a[y][x]=0;stack.push({x,y});moved=true;break;}}if(!moved)stack.pop();}for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(a[y][x]&&r(100)<8){let n=[[0,-1],[1,0],[0,1],[-1,0]].filter(([dx,dy])=>a[y+dy]?.[x+dx]===0);if(n.length>1)a[y][x]=0;}return a;}
function build(){grid=mazeGen(world===1?Math.random()*1e9:Math.random()*1e9);spawn={x:1,y:1};player={...spawn};let floors=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!grid[y][x])floors.push({x,y});let far=[...floors].sort((a,b)=>dist(b,spawn)-dist(a,spawn));let ids=world===1?[1,2,3]:[4,5];points={};let picks=[];for(let i=0;i<ids.length;i++){let target=far[Math.floor(far.length*(.24+i*.28))];if(!target||picks.some(p=>dist(p,target)<4))target=far.find(p=>!picks.some(q=>dist(q,p)<4));picks.push(target);points[ids[i]]=target;}let reserved=[spawn,...picks];let rest=far.filter(p=>!reserved.some(q=>q.x===p.x&&q.y===p.y));let gate=rest[0];if(world===1)portal=gate;else exit=gate;$("worldTitle").textContent=world===1?"WORLD 1 — THE DATA FOREST":"WORLD 2 — THE CYBER CITADEL";$("worldCaption").textContent=world===1?"WORLD 1 OF 2 • 3 CHECKPOINTS":"WORLD 2 OF 2 • FINAL CHALLENGE";}
function dist(a,b){return Math.abs(a.x-b.x)+Math.abs(a.y-b.y);}
function wall(x,y){return x<0||y<0||x>=W||y>=H||grid[y][x]!==0;}
function move(d){
 if(locked){if(!$ ("questionModal").classList.contains("hidden")){navigateAnswers(d);}return;}
 if(!active)return;
 let v={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[d],x=player.x+v[0],y=player.y+v[1];if(wall(x,y))return;player={x,y};draw();let hit=Object.entries(points).find(([id,p])=>p.x===x&&p.y===y&&!done.has(+id));if(hit){open(+hit[0]);return;}
if(world===1&&x===portal.x&&y===portal.y&&done.size===3){active=false;screen("portal");return;}
if(world===2&&x===exit.x&&y===exit.y&&done.size===5)win();}
function open(id){cp=id;locked=true;let pool=id<=3?NORMAL:HARD,used=id<=3?usedN:usedH,available=pool.map((_,i)=>i).filter(i=>!used.has(i));if(!available.length){used.clear();available=pool.map((_,i)=>i);}const selected=available[rand(available.length)];question=pool[selected];used.add(selected);
showQuestion(id);}
function navigateAnswers(d){
 const options=[...$("answers").querySelectorAll(".answer:not(:disabled)")];if(!options.length)return;
 const delta=(d==="down"||d==="right")?1:-1;selectedAnswerIndex=(selectedAnswerIndex+delta+options.length)%options.length;
 options.forEach((b,i)=>b.classList.toggle("selected-answer",i===selectedAnswerIndex));
}
function showQuestion(id){selectedAnswerIndex=0;$("level").textContent=id<=3?"BEGINNER • CHECKPOINT "+id:"ADVANCED • CHECKPOINT "+id;$("category").textContent=question[0];$("qTitle").textContent="CHECKPOINT 0"+id;$("prompt").textContent=question[1];$("feedback").textContent="";$("continue").classList.add("hidden");$("retry").classList.add("hidden");let area=$("answers");area.innerHTML="";question[2].forEach((a,i)=>{let b=document.createElement("button");b.className="answer";b.textContent=String.fromCharCode(65+i)+". "+a;b.onclick=()=>answer(i,b);area.appendChild(b);});if(area.firstElementChild)area.firstElementChild.classList.add("selected-answer");$("questionModal").classList.remove("hidden");}
function answer(i,b){let correct=question[3];[...$("answers").children].forEach((x,j)=>{x.disabled=true;if(j===correct)x.classList.add("correct");});if(i===correct){b.classList.add("correct");done.add(cp);$("feedback").textContent="BETUL! KUNCI BERJAYA DIKUMPULKAN. "+question[4];$("feedback").style.color="#70efaa";$("continue").classList.remove("hidden");hud();}else{b.classList.add("wrong");$("feedback").textContent="Jawapan belum tepat. Baca penerangan dan cuba lagi.";$("feedback").style.color="#ff9ab0";let why=document.createElement("p");why.textContent=question[4];why.style.fontSize="14px";$("answers").appendChild(why);$("retry").classList.remove("hidden");}}
function hud(){let n=done.size,local=world===1?[1,2,3].filter(x=>done.has(x)).length:[4,5].filter(x=>done.has(x)).length;$("playerTag").textContent=name.toUpperCase().slice(0,18);$("worldProgress").textContent="MAZE "+world+" / 2";$("progressCount").textContent=world===1?local+" / 3":local+" / 2";$("progress").style.width=(world===1?local/3:local/2)*100+"%";$("keyCount").textContent=n+" / 5";[...$("keys").children].forEach((x,i)=>{x.textContent=done.has(i+1)?"★":"?";x.classList.toggle("found",done.has(i+1));});["o1","o2","o3","o4"].forEach((id,i)=>$(id).classList.toggle("done",[n>=3,n>=3,n===5,n===5][i]));$("status").innerHTML="";for(let i=1;i<=5;i++){let row=document.createElement("div");row.className=done.has(i)?"done":"";row.innerHTML="<span>CHECKPOINT 0"+i+"</span><b>"+(done.has(i)?"SELESAI":"MENUNGGU")+"</b>";$("status").appendChild(row);}let ready=n===5;$("exitButton").disabled=!ready;$("exitButton").classList.toggle("ready",ready);$("exitButton").textContent=ready?"✦ PINTU KELUAR — BUKA SEKARANG":"🔒 PINTU KELUAR DIKUNCI";}
function draw(){ctx.clearRect(0,0,840,600);let ox=0,oy=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){let px=x*T,py=y*T;if(grid[y][x]){ctx.fillStyle=world===1?"#2c4773":"#354064";ctx.fillRect(px,py,T,T);ctx.fillStyle="#526f9d";ctx.fillRect(px+2,py+2,T-4,5);ctx.fillStyle="#152541";ctx.fillRect(px+3,py+9,T-6,T-12);}else{ctx.fillStyle=(x+y)%2?"#192c4c":"#1c3153";ctx.fillRect(px,py,T,T);}ctx.strokeStyle="#0b1730";ctx.strokeRect(px,py,T,T);}Object.entries(points).forEach(([id,p])=>{let x=p.x*T,y=p.y*T;if(done.has(+id)){ctx.fillStyle="#2d8b70";ctx.fillRect(x+10,y+10,20,20);ctx.fillStyle="#8affc4";ctx.font="bold 17px monospace";ctx.fillText("✓",x+13,y+26);}else{ctx.fillStyle="#ffd166";ctx.fillRect(x+17,y+7,7,8);ctx.fillRect(x+19,y+15,4,15);ctx.fillRect(x+23,y+25,8,4);ctx.fillStyle="#fff1bd";ctx.fillRect(x+18,y+9,3,3);ctx.fillStyle="#ffd166";ctx.font="bold 9px monospace";ctx.fillText(id,x+29,y+10);}});let gate=world===1?portal:exit,gx=gate.x*T,gy=gate.y*T;ctx.fillStyle=world===1?"#328d9a":"#d3a23c";ctx.fillRect(gx+6,gy+5,28,34);ctx.fillStyle="#101a35";ctx.fillRect(gx+11,gy+10,18,29);ctx.fillStyle="#ffd166";ctx.fillRect(gx+24,gy+24,3,3);ctx.fillStyle="#fff";ctx.font="bold 7px monospace";ctx.fillText(world===1?"PORTAL":"EXIT",gx+4,gy+4);character();}
function character(){let x=player.x*T,y=player.y*T;ctx.fillStyle="#080f20";ctx.fillRect(x+9,y+32,23,5);ctx.fillStyle="#efbd91";ctx.fillRect(x+13,y+5,15,15);ctx.fillStyle=gender==="boy"?"#3a2a31":"#4c2d50";ctx.fillRect(x+12,y+3,17,7);if(gender==="girl")ctx.fillRect(x+9,y+8,5,15);ctx.fillStyle="#18233c";ctx.fillRect(x+17,y+12,2,3);ctx.fillRect(x+23,y+12,2,3);ctx.fillStyle=gender==="boy"?"#4da5e8":"#e878a7";ctx.fillRect(x+11,y+21,20,13);ctx.fillStyle="#e8f0ff";ctx.fillRect(x+17,y+23,8,5);ctx.fillStyle="#293d61";ctx.fillRect(x+12,y+33,7,5);ctx.fillRect(x+24,y+33,7,5);}
function toast(s){let t=$("toast");t.textContent=s;t.classList.remove("hidden");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.add("hidden"),2600);}
function win(){active=false;paused=false;stopGameMusic();playWinMusic();code="PQ-"+randomCode();$("winner").textContent=name;$("claimCode").textContent=code;screen("win");}
function startGameMusic(){const a=$("gameMusic"),b=$("winMusic");if(!a)return;b.pause();b.currentTime=0;a.currentTime=0;a.volume=.55;a.play().catch(()=>{});}
function stopGameMusic(){const a=$("gameMusic");if(a){a.pause();a.currentTime=0;}}
function playWinMusic(){const a=$("winMusic");if(a){a.currentTime=0;a.volume=.7;a.play().catch(()=>{});}}
const fullscreenButton=$("fullscreenButton");
if(fullscreenButton){
 fullscreenButton.addEventListener("click",async()=>{
  const shell=$("appShell");
  try{
   if(document.fullscreenElement){await document.exitFullscreen();}
   else if(shell.requestFullscreen){await shell.requestFullscreen();}
   else{shell.classList.toggle("pseudo-fullscreen");}
  }catch(err){shell.classList.toggle("pseudo-fullscreen");}
  updateFullscreenLabel();
 });
 document.addEventListener("fullscreenchange",updateFullscreenLabel);
 function updateFullscreenLabel(){const on=!!document.fullscreenElement||$("appShell").classList.contains("pseudo-fullscreen");fullscreenButton.innerHTML=on?"<span>⛶</span> EXIT FULLSCREEN":"<span>⛶</span> FULLSCREEN";}
}
function randomCode(){let chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",out="",bytes=new Uint8Array(8);if(window.crypto&&window.crypto.getRandomValues)window.crypto.getRandomValues(bytes);else bytes.forEach((_,i)=>bytes[i]=Math.random()*256);bytes.forEach(b=>out+=chars[b%chars.length]);return out;}
function certificate(){let c=document.createElement("canvas");c.width=1600;c.height=1100;let g=c.getContext("2d");g.fillStyle="#f8f5e9";g.fillRect(0,0,1600,1100);g.fillStyle="#132443";g.fillRect(28,28,1544,1044);g.fillStyle="#f8f5e9";g.fillRect(49,49,1502,1002);g.strokeStyle="#c99b43";g.lineWidth=8;g.strokeRect(82,82,1436,936);g.textAlign="center";g.fillStyle="#263d68";g.font="bold 29px Georgia";g.fillText("PIXEL QUEST • MEDIA & INFORMATION LITERACY",800,220);g.fillStyle="#c09136";g.font="bold 27px Georgia";g.fillText("CERTIFICATE OF ACHIEVEMENT",800,315);g.fillStyle="#172747";g.font="bold 76px Georgia";g.fillText("CERTIFICATE",800,425);g.fillStyle="#58647a";g.font="30px Georgia";g.fillText("This certificate is proudly presented to",800,510);g.fillStyle="#bd8a2f";g.font="bold 68px Georgia";g.fillText(name,800,620);g.strokeStyle="#d6a94e";g.lineWidth=2;g.beginPath();g.moveTo(290,655);g.lineTo(1310,655);g.stroke();g.fillStyle="#34435d";g.font="27px Georgia";g.fillText("For successfully completing all five Media and Information Literacy checkpoints.",800,735);g.fillStyle="#263d68";g.font="bold 34px Georgia";g.fillText("MEDIA LITERACY EXPLORER",800,820);g.fillStyle="#69758b";g.font="23px Georgia";g.fillText("Digital Achievement Award",800,865);g.fillStyle="#c09136";g.font="bold 22px Georgia";g.fillText("✦ FIVE CHECKPOINTS COMPLETED ✦",800,935);g.fillStyle="#34435d";g.font="21px Georgia";g.fillText("CLAIM CODE: "+code+" • "+new Date().toLocaleDateString("en-MY"),800,980);let url=c.toDataURL("image/png"),w=window.open("","_blank");if(!w){let a=document.createElement("a");a.href=url;a.download="Pixel-Quest-Certificate.png";a.click();return;}w.document.write('<html><head><title>Pixel Quest Certificate</title><style>body{margin:0;background:#e9edf4;font-family:Arial}.bar{text-align:center;background:#132443;color:white;padding:14px}.bar button{padding:10px 20px;background:#ffd166;border:0;font-weight:bold}img{display:block;width:min(100%,1200px);margin:20px auto}@media print{@page{size:landscape;margin:0}.bar{display:none}img{width:100%;margin:0}}</style></head><body><div class="bar"><button onclick="window.print()">PRINT / SAVE AS PDF</button> Pilih Save as PDF.</div><img src="'+url+'"></body></html>');w.document.close();}
})();