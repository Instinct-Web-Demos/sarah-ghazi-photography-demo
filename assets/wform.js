(function(){var f=document.querySelector('.wform');if(!f)return;
var T={fr:['Bonjour, je souhaite un devis pour NAME.','Nom','Evénement','Date','Invités','Message'],en:['Hello, I would like a quote for NAME.','Name','Event','Date','Guests','Message'],ar:['سلام، أريد عرض ثمن لـNAME.','الاسم','المناسبة','التاريخ','عدد الضيوف','رسالة']};
f.addEventListener('submit',function(ev){ev.preventDefault();var l=document.documentElement.lang;var t=T[l]||T.fr;
var v=function(i){var e=document.getElementById(i);return e?e.value.trim():''};
var lines=[t[0].replace('NAME',f.dataset.name)];
[['w-n',1],['w-e',2],['w-d',3],['w-g',4],['w-m',5]].forEach(function(p){if(v(p[0]))lines.push(t[p[1]]+': '+v(p[0]))});
window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(lines.join('\n')),'_blank');});})();
