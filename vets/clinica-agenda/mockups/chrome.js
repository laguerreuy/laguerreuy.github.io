/* Piezas comunes de los mockups de Seguimiento clínico y agenda. */
(function(){
var P={
 paw:'<circle cx="7" cy="9" r="1.8"/><circle cx="11" cy="6" r="1.8"/><circle cx="15" cy="6.5" r="1.8"/><circle cx="18" cy="10" r="1.8"/><path d="M8 17c0-3 2-5 4.5-5s4.5 2 4 5c-.4 2-3 2-4.3 1.4-1.4.7-4.2.8-4.2-1.4z"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 bed:'<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="11" r="1.6"/>',
 people:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M15 14c3 0 6 1.6 6 4.5"/>',
 flask:'<path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3"/><path d="M7.5 15h9"/>',
 msg:'<path d="M4 18l1.5-4A7.5 7.5 0 1 1 9 18.5z"/>',
 vet:'<path d="M4 20V9l8-5 8 5v11z"/><path d="M12 10v6M9 13h6"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.2 6.2l2.1 2.1M17.7 15.7l2.1 2.1M2.5 12h3M18.5 12h3M4.2 17.8l2.1-2.1M17.7 8.3l2.1-2.1"/>',
 collapse:'<path d="M11 17l-5-5 5-5M18 17l-5-5 5-5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
 left:'<path d="M15 6l-6 6 6 6"/>', right:'<path d="M9 6l6 6-6 6"/>',
 doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>', edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>', down:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M4 17v3h16v-3"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
 play:'<path d="M8 5v14l11-7z"/>', trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', upload:'<path d="M12 16V5M7.5 9.5L12 5l4.5 4.5"/><path d="M4 17v3h16v-3"/>',
 alert:'<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5h.01"/>', scale:'<path d="M4 20h16M6 20l2-12h8l2 12"/><path d="M12 8V4"/>',
 pill:'<rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-35 12 12.5)"/>',
 merge:'<path d="M6 3v6a6 6 0 0 0 6 6h0a6 6 0 0 1 6 6M18 3v6a6 6 0 0 1-3 5.2"/><path d="M3 6l3-3 3 3"/>',
 send:'<path d="M4 12l16-8-6 16-2-6z"/>', mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 wa:'<path d="M4 20l1.4-4.2A8 8 0 1 1 8.4 18.8z"/>'
};
function ic(n,s){s=s||16;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||'')+'</svg>';}
var H='<header data-f="cabecera" style="background:#FFFFFF;border-bottom:1px solid #DDE2E8;padding:8px 24px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 24px;min-height:64px">'+
 '<span style="display:flex;align-items:center;gap:10px;font-size:17px;font-weight:700"><span style="width:32px;height:32px;border-radius:8px;background:#0B6E66;color:#FFFFFF;display:flex;align-items:center;justify-content:center">'+ic('paw',20)+'</span>Clínica · Agenda e historia</span>'+
 '<label data-f="buscador" style="position:relative;flex:0 1 380px;min-width:220px"><span style="position:absolute;left:12px;top:11px;color:#55606C">'+ic('search',18)+'</span><input class="inp" type="search" placeholder="Mascota, N.º de ficha, familia o teléfono" style="padding-left:38px;min-height:40px"></label>'+
 '<span style="margin-left:auto;display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;color:#3A4450"><a href="#" data-f="contador-sala" style="display:flex;align-items:center;gap:6px;min-height:40px;padding:0 12px;border-radius:8px;border:1px solid #C3CAD2;color:#121A23;font-weight:600;text-decoration:none">'+ic('clock')+'3 en sala de espera</a>'+
 '<span style="display:flex;align-items:center;gap:8px"><span style="width:32px;height:32px;border-radius:16px;background:#E3F1EF;color:#08524C;font-weight:700;display:flex;align-items:center;justify-content:center">AS</span>Dra. Ana Silva</span></span></header>';
function nav(on){var items=[['Agenda','cal'],['Sala de espera','clock','3','#0B6E66'],['Hospitalizados','bed','2','#B42318'],['Mascotas','paw'],['Estudios','flask'],['Mensajes','msg'],['Veterinarias asociadas','vet'],['Ajustes','gear']];
 return '<nav data-f="menu" style="flex:1 1 200px;max-width:100%;background:#FFFFFF;border-right:1px solid #DDE2E8;padding:16px 12px;display:flex;flex-direction:column;gap:4px">'+items.map(function(it){
  return '<a href="#" class="nav'+(it[0]===on?' navon':'')+'"><span style="display:flex;align-items:center;gap:10px">'+ic(it[1],20)+'<span>'+it[0]+'</span></span>'+(it[2]?'<span style="font-size:12px;font-weight:700;min-width:22px;height:22px;padding:0 7px;border-radius:11px;background:'+it[3]+';color:#FFFFFF;display:flex;align-items:center;justify-content:center">'+it[2]+'</span>':'')+'</a>';}).join('')+
  '<button class="nav" data-f="menu-contraer" style="margin-top:auto;border:0;background:none;width:100%;font:inherit;font-size:14px;color:#55606C"><span style="display:flex;align-items:center;gap:10px">'+ic('collapse',20)+'<span>Contraer menú</span></span></button></nav>';}
/* Grilla de agenda: cols = encabezados, ev = [col, fila(0=8:00, cada 15 min), span, titulo, sub, hora, estado, color, extras, key] */
var COL={blue:['#E1EBFA','#1F4A8A'],green:['#E3F1EF','#0B6E66'],purple:['#ECE6F8','#6D3FC0'],red:['#FBE9E7','#C0392B'],orange:['#FDEBDD','#C2410C']};
var DOT={'Asistió':'#08524C','Confirmada':'#1F4A8A','Por confirmar':'#7A5300','No asistió':'#3A4450','Cancelada por cliente':'#8E1B12'};
function grid(el){var cfg=JSON.parse(el.getAttribute('data-cfg'));var cols=cfg.cols,n=cols.length,hdr=cfg.sub?2:1,rows=28,cw=cfg.cw||'minmax(170px,1fr)';
 var h='<div style="display:grid;grid-template-columns:64px repeat('+n+','+cw+');grid-template-rows:'+(cfg.sub?'40px 30px ':'40px ')+'40px repeat('+rows+',26px);min-width:'+(cfg.minw||760)+'px">';
 cols.forEach(function(c,i){if(c.h)h+='<div style="grid-column:'+(i+2)+(c.span?' / span '+c.span:'')+';grid-row:1;padding:0 10px;display:flex;align-items:center;justify-content:'+(cfg.sub?'center':'flex-start')+';gap:8px;font-weight:700;border-bottom:1px solid #DDE2E8;border-left:'+(cfg.sub?'2px solid #C3CAD2':'1px solid #E4E8ED')+';'+(c.on?'background:#E3F1EF;color:#08524C':'')+'"'+(c.f?' data-f="'+c.f+'"':'')+'>'+(cfg.sub?'':'<span style="width:26px;height:26px;border-radius:13px;background:#E3F1EF;color:#08524C;font-size:11px;display:flex;align-items:center;justify-content:center">'+c.i+'</span>')+c.h+'</div>';
  if(cfg.sub)h+='<div style="grid-column:'+(i+2)+';grid-row:2;display:flex;align-items:center;justify-content:center;gap:4px;font-size:11px;font-weight:700;color:'+c.c+';border-bottom:1px solid #DDE2E8;border-left:'+(i%2?'1px solid #E4E8ED':'2px solid #C3CAD2')+'"'+(c.sf?' data-f="'+c.sf+'"':'')+'><span class="dot" style="background:'+c.c+'"></span>'+c.i+'</div>';
  h+='<div class="slotbg" style="grid-column:'+(i+2)+';grid-row:'+(hdr+2)+' / span '+rows+';'+(cfg.sub&&!(i%2)?'border-left:2px solid #C3CAD2':'')+'"></div>';});
 h+='<div style="grid-column:1;grid-row:1'+(cfg.sub?' / span 2':'')+';border-bottom:1px solid #DDE2E8"></div><div style="grid-column:1;grid-row:'+(hdr+1)+';font-size:11px;color:#55606C;display:flex;align-items:center;justify-content:flex-end;padding-right:8px;border-bottom:1px solid #DDE2E8">Todo el día</div><div style="grid-column:2 / span '+n+';grid-row:'+(hdr+1)+';border-bottom:1px solid #DDE2E8"></div>';
 for(var r=0;r<rows;r+=2){var m=8*60+r*15;h+='<div style="grid-column:1;grid-row:'+(hdr+2+r)+';font-size:12px;color:#55606C;text-align:right;padding-right:8px;transform:translateY(-8px)">'+Math.floor(m/60)+':'+(m%60?'30':'00')+'</div>';}
 (cfg.allday||[]).forEach(function(a){h+='<div style="grid-column:'+(a[0]+2)+(a[1]>1?' / span '+a[1]:'')+';grid-row:'+(hdr+1)+' / span '+(rows+1)+';background:repeating-linear-gradient(135deg,rgba(94,104,115,.16) 0 8px,rgba(94,104,115,.07) 8px 16px)"></div>';h+='<div class="ev2 blk" style="grid-column:'+(a[0]+2)+(a[1]>1?' / span '+a[1]:'')+';grid-row:'+(hdr+1)+';margin:5px;justify-content:center;font-weight:600"'+(a[3]?' data-f="'+a[3]+'"':'')+'>'+a[2]+'</div>';});
 cfg.ev.forEach(function(e){var st='grid-column:'+(e[0]+2)+';grid-row:'+(hdr+2+e[1])+' / span '+e[2]+';';var f=e[9]?' data-f="'+e[9]+'"':'';
  if(e[7]==='blk'){h+='<div class="ev2 blk" style="'+st+'"'+f+'><strong>Bloqueo</strong><span>'+e[3]+'</span></div>';return;}
  var c=COL[e[7]],canc=e[6].indexOf('Cancelada')===0;
  h+='<div class="ev2" style="'+st+'background:'+c[0]+';border-left:4px solid '+c[1]+';'+(canc?'opacity:.55;':'')+(cfg.sub?'margin:1px 2px;padding:3px 5px':'')+'"'+f+'><span style="display:flex;justify-content:space-between;gap:4px"><strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'+(canc?'text-decoration:line-through':'')+'">'+e[3]+'</strong><span class="dot" style="background:'+DOT[e[6]]+';margin-top:4px"></span></span><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+e[4]+'</span><span class="row" style="gap:4px;flex-wrap:nowrap"><span class="muted" style="font-size:11px">'+e[5]+(cfg.sub?'':' · '+e[6])+'</span>'+(e[8]||'')+'</span></div>';});
 if(cfg.now)h+='<div data-f="'+(cfg.nowf||'')+'" style="grid-column:'+cfg.now[0]+';grid-row:'+(hdr+2+cfg.now[1])+';align-self:end;height:2px;background:#B42318;position:relative;z-index:2"></div>';
 el.innerHTML=h+'</div>';}
window.MK={ic:ic};
document.querySelectorAll('[data-c]').forEach(function(el){var c=el.getAttribute('data-c');
 if(c==='header')el.outerHTML=H; else if(c==='nav')el.outerHTML=nav(el.getAttribute('data-on')); else if(c==='grid')grid(el);});
document.querySelectorAll('i[data-i]').forEach(function(el){el.outerHTML=ic(el.getAttribute('data-i'),+el.getAttribute('data-s')||16);});
document.querySelectorAll('.wave[data-w]').forEach(function(el){var W=[6,22,18,9,11,7,21,16,6,7,16,8,20,6,13,10,8,14,18,10],n=+el.getAttribute('data-w'),h='';for(var i=0;i<n;i++)h+='<i style="height:'+W[i%W.length]+'px"></i>';el.innerHTML=h;});
})();
