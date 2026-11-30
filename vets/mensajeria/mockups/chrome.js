/* Piezas comunes de los mockups (encabezado, menú, lista, panel de familia, íconos). */
(function(){
var P={
 logo:'<path d="M4 18l1.5-4A7.5 7.5 0 1 1 9 18.5z"/><path d="M9 11h6M9 14h4"/>',
 alert:'<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5h.01"/>',
 phonex:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/><path d="M15 3l6 6M21 3l-6 6"/>',
 phoneout:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/><path d="M15 9l6-6M16 3h5v5"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
 clip:'<path d="M20 11.5l-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.7 17.2a1.7 1.7 0 0 1-2.4-2.4L15 7"/>',
 play:'<path d="M8 5v14l11-7z"/>',
 trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
 eyeoff:'<path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 8.5 4.2 9.5 6-.5.9-1.5 2.3-2.9 3.6M6.5 7.6C4.6 8.8 3.2 10.7 2.5 12c1 1.8 4.5 6 9.5 6 1.6 0 3-.4 4.3-1"/><path d="M9.9 10a3 3 0 0 0 4.1 4.1"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 people:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M15 14c3 0 6 1.6 6 4.5"/>',
 dots:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>',
 doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
 inbox:'<path d="M4 13l2.5-8h11L20 13v6H4z"/><path d="M4 13h4.5l1 2h5l1-2H20"/>',
 cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 card:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.2 6.2l2.1 2.1M17.7 15.7l2.1 2.1M2.5 12h3M18.5 12h3M4.2 17.8l2.1-2.1M17.7 8.3l2.1-2.1"/>',
 collapse:'<path d="M11 17l-5-5 5-5M18 17l-5-5 5-5"/>'
};
function ic(n,s){s=s||16;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||'')+'</svg>';}
function tag(name,color){return '<span class="pill pn"><span class="dot" style="background:'+color+'"></span>'+name+'</span>';}
var H='<header data-f="cabecera" style="background:#FFFFFF;border-bottom:1px solid #DDE2E8;padding:8px 24px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 24px;min-height:64px">'+
 '<span style="display:flex;align-items:center;gap:10px;font-size:17px;font-weight:700"><span style="width:32px;height:32px;border-radius:8px;background:#0B6E66;color:#FFFFFF;display:flex;align-items:center;justify-content:center">'+ic('logo',20)+'</span>Comunicaciones · [VETERINARIA]</span>'+
 '<span style="margin-left:auto;display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;color:#3A4450"><span data-f="sin-responder"><strong style="color:#8E1B12">7</strong> sin responder</span>'+
 '<span style="display:flex;align-items:center;gap:8px"><span style="width:32px;height:32px;border-radius:16px;background:#E3F1EF;color:#08524C;font-weight:700;display:flex;align-items:center;justify-content:center">LA</span>Leo Aguerre</span></span></header>';
function nav(on){var items=[['Bandeja','inbox'],['Seguimientos','clock'],['Programados','cal'],['Subscripciones','card'],['Directorio','people'],['Estadísticas','chart'],['Ajustes','gear']];
 return items.map(function(it){var t=it[0],b=t==='Bandeja'?'<span style="font-size:12px;font-weight:700;min-width:22px;height:22px;padding:0 7px;border-radius:11px;background:#B42318;color:#FFFFFF;display:flex;align-items:center;justify-content:center">7</span>':'';
 return '<a href="#" class="nav'+(t===on?' navon':'')+'"><span style="display:flex;align-items:center;gap:10px">'+ic(it[1],20)+'<span>'+t+'</span></span>'+b+'</a>';}).join('')+
 '<button class="nav" data-f="menu-contraer" style="margin-top:auto;border:0;background:none;width:100%;font:inherit;font-size:14px;cursor:pointer;color:#55606C"><span style="display:flex;align-items:center;gap:10px">'+ic('collapse',20)+'<span>Contraer menú</span></span></button>';}
function conv(o){return '<a href="#" class="conv" data-f="'+o.k+'" style="'+(o.bg?'background:'+o.bg+';border-left-color:'+o.bl:'')+'">'+
 '<span class="top"><span class="row" style="gap:6px">'+(o.call?'<span style="color:#8E1B12">'+ic('phonex')+'</span>':'')+'<span class="nm"'+(o.mono?' style="font-family:IBM Plex Mono,monospace;font-weight:500"':'')+'>'+o.n+'</span></span><span class="tm"'+(o.grey?' style="color:#55606C"':'')+'>'+o.t+'</span></span>'+
 '<span class="muted" style="font-size:13px">'+o.fam+'</span><span class="pv">'+o.pv+'</span>'+
 '<span class="row" style="gap:6px">'+o.tags+'<span class="as">'+o.as+'</span></span></a>';}
var LIST=[
 {k:'fila-urgente',n:'Lucía Rodríguez',t:'2 min',fam:'Fam. Rodríguez',pv:'Mi perra convulsionó hace un rato y no reacciona bien',tags:tag('Clínico Torres','#C2410C')+'<span class="pill p-urg">Urgencias</span><span class="pill p-red">Sin responder</span>',as:'<span class="muted">Sin responsable</span>',bg:'#FFF4F2',bl:'#B42318'},
 {k:'fila-llamada',call:1,n:'Laura Silva',t:'6 min',fam:'Fam. Acosta · Fam. Silva',pv:'Llamada perdida por línea · 2 intentos · 09:12 y 09:14',tags:tag('Clínico Solymar','#1F4A8A')+'<span class="pill p-red">Llamada perdida</span><span class="pill p-red">Sin devolver</span>',as:'Tanya',SEL:1},
 {k:'fila-desconocido',call:1,mono:1,n:'+598 94 555 018',t:'27 min',fam:'No está en el directorio',pv:'Llamada perdida por WhatsApp · 08:51',tags:tag('Adm. Solymar','#0B6E66')+'<span class="pill p-red">Llamada perdida</span><span class="pill p-red">Sin devolver</span>',as:'<span class="muted">Sin responsable</span>'},
 {k:'fila-normal',n:'Martín Acosta',t:'18 min',fam:'Fam. Acosta',pv:'¿Me pasás el link de pago de este mes?',tags:tag('Adm. Solymar','#0B6E66')+'<span class="pill p-pur">Subscripciones</span><span class="pill p-red">Sin responder</span>',as:'Leo',SEL:2},
 {k:'fila-devuelta',call:1,n:'Diego Fernández',t:'Esperando cierre',grey:1,fam:'Fam. Fernández',pv:'Llamada perdida por línea · devuelta por Lucas a las 08:40',tags:tag('Clínico Torres','#C2410C')+'<span class="pill p-red">Llamada perdida</span><span class="pill p-grn">Devuelta</span>',as:'Lucas'},
 {k:'fila-esperando',n:'Carolina Pérez',t:'Esperando al cliente',grey:1,fam:'Fam. Pérez',pv:'Te lo enviamos mañana de 9 a 13 h',tags:tag('Adm. Solymar','#0B6E66')+'<span class="pill p-blu">Compras y envíos</span><span class="pill p-blu">En curso</span>',as:'Leo'}
];
function list(sel){return LIST.map(function(o){var c=Object.assign({},o);if(o.SEL===sel){c.bg='#F2F8F7';c.bl='#0B6E66';}return conv(c);}).join('');}
var FAM='<div class="row" style="justify-content:space-between" data-f="familia-selector"><h2 class="h2">Fam. Acosta</h2><select class="inp" style="min-height:32px;width:auto;font-size:12px"><option>Fam. Acosta</option><option>Fam. Silva</option></select></div><a href="#" style="font-size:13px;margin-top:-8px" data-f="familia-ficha">Ver ficha completa</a>'+
 '<div class="row" data-f="familia-comentarios" style="padding:8px 10px;border:1px dashed #C9A227;background:#FFFDF5;border-radius:8px;color:#5E4800;font-size:13px">'+ic('eyeoff')+'<strong>2 comentarios internos</strong><a href="#" style="margin-left:auto;color:#5E4800">Mostrar</a></div>'+
 '<div class="blk" data-f="familia-integrantes"><span class="lbl" style="margin:0">Integrantes</span><span>Martín Acosta <span class="pill p-grn">Principal</span></span><span>Laura Silva <span class="pill p-gry">Sin automáticos</span></span></div>'+
 '<div class="blk" data-f="familia-mascotas"><span class="lbl" style="margin:0">Mascotas</span><span>Rocco · perro · <span class="mono muted">#4710</span></span><span>Nina · gata · <span class="mono muted">#4711</span></span></div>'+
 '<div class="blk" data-f="familia-subs"><span class="lbl" style="margin:0">Subscripciones</span><span class="row" style="justify-content:space-between"><span>Plan familiar</span><span class="pill p-red">Atrasada 2 días</span></span></div>'+
 '<div class="blk" data-f="familia-programados"><span class="lbl" style="margin:0">Programados</span><span style="font-size:13px">Recordatorio turno Rocco · 22/11 10:00</span><span style="font-size:13px">'+ic('mic',13)+' Seguimiento en audio · esperando respuesta</span></div>';
var W=[6,22,18,9,11,7,21,16,6,7,16,8,20,6,13,10,8,14,18,10,14,12,15,19,17,12,9,11,6,22,18,9,11,7];
window.MK={ic:ic,tag:tag};
document.querySelectorAll('[data-c]').forEach(function(el){var c=el.getAttribute('data-c');
 if(c==='header')el.outerHTML=H;
 else if(c==='nav'){el.outerHTML='<nav aria-label="Secciones" data-f="menu" style="flex:1 1 200px;max-width:100%;background:#FFFFFF;border-right:1px solid #DDE2E8;padding:16px 12px;display:flex;flex-direction:column;gap:4px">'+nav(el.getAttribute('data-on'))+'</nav>';}
 else if(c==='list')el.innerHTML=list(+el.getAttribute('data-sel'));
 else if(c==='fam')el.innerHTML=FAM;
});
document.querySelectorAll('i[data-i]').forEach(function(el){el.outerHTML=ic(el.getAttribute('data-i'),+el.getAttribute('data-s')||16);});
document.querySelectorAll('.wave[data-w]').forEach(function(el){var n=+el.getAttribute('data-w'),h='';for(var i=0;i<n;i++)h+='<i style="height:'+W[i%W.length]+'px"></i>';el.innerHTML=h;});
})();
