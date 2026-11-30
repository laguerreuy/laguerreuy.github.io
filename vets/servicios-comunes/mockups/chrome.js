/* Piezas comunes de los mockups de Servicios comunes. */
(function(){
var P={
 people:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M15 14c3 0 6 1.6 6 4.5"/>',
 paw:'<circle cx="7" cy="9" r="1.8"/><circle cx="11" cy="6" r="1.8"/><circle cx="15" cy="6.5" r="1.8"/><circle cx="18" cy="10" r="1.8"/><path d="M8 17c0-3 2-5 4.5-5s4.5 2 4 5c-.4 2-3 2-4.3 1.4-1.4.7-4.2.8-4.2-1.4z"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>',
 down:'<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M4 17v3h16v-3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 merge:'<path d="M6 3v6a6 6 0 0 0 6 6h0a6 6 0 0 1 6 6M18 3v6a6 6 0 0 1-3 5.2"/><path d="M3 6l3-3 3 3"/>',
 eyeoff:'<path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 8.5 4.2 9.5 6-.5.9-1.5 2.3-2.9 3.6M6.5 7.6C4.6 8.8 3.2 10.7 2.5 12c1 1.8 4.5 6 9.5 6 1.6 0 3-.4 4.3-1"/><path d="M9.9 10a3 3 0 0 0 4.1 4.1"/>',
 chevd:'<path d="M6 9l6 6 6-6"/>',chevu:'<path d="M6 15l6-6 6 6"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 google:'<circle cx="12" cy="12" r="8.5"/><path d="M12 12h6.5M15 8.5A4.5 4.5 0 1 0 16 13"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',
 collapse:'<path d="M11 17l-5-5 5-5M18 17l-5-5 5-5"/>'
};
function ic(n,s){s=s||16;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||'')+'</svg>';}
function header(user){return '<header data-f="cabecera" style="background:#FFFFFF;border-bottom:1px solid #DDE2E8;padding:8px 24px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 24px;min-height:64px">'+
 '<span style="display:flex;align-items:center;gap:10px;font-size:17px;font-weight:700"><span style="width:32px;height:32px;border-radius:8px;background:#0B6E66;color:#FFFFFF;display:flex;align-items:center;justify-content:center">'+ic('people',20)+'</span>[VETERINARIA]</span>'+
 '<span style="margin-left:auto;display:flex;align-items:center;gap:8px;color:#3A4450"><span style="width:32px;height:32px;border-radius:16px;background:#E3F1EF;color:#08524C;font-weight:700;display:flex;align-items:center;justify-content:center">'+user.split(' ').map(function(w){return w[0];}).join('').slice(0,2)+'</span>'+user+'</span></header>';}
function nav(on){var items=[['Directorio','people'],['Contactos de Google','google','4'],['Usuarios y permisos','key']];
 return '<nav data-f="menu" style="flex:1 1 200px;max-width:100%;background:#FFFFFF;border-right:1px solid #DDE2E8;padding:16px 12px;display:flex;flex-direction:column;gap:4px">'+items.map(function(it){
  return '<a href="#" class="nav'+(it[0]===on?' navon':'')+'"><span style="display:flex;align-items:center;gap:10px">'+ic(it[1],20)+'<span>'+it[0]+'</span></span>'+(it[2]?'<span style="font-size:12px;font-weight:700;min-width:22px;height:22px;padding:0 7px;border-radius:11px;background:#1F4A8A;color:#FFFFFF;display:flex;align-items:center;justify-content:center">'+it[2]+'</span>':'')+'</a>';}).join('')+
  '<p class="muted" style="margin:12px 4px 0;font-size:12px;line-height:1.45">Servicio común: se abre desde el menú de cada app.</p>'+
  '<button class="nav" data-f="menu-contraer" style="margin-top:auto;border:0;background:none;width:100%;font:inherit;font-size:14px;color:#55606C"><span style="display:flex;align-items:center;gap:10px">'+ic('collapse',20)+'<span>Contraer menú</span></span></button></nav>';}
window.MK={ic:ic};
document.querySelectorAll('[data-c]').forEach(function(el){var c=el.getAttribute('data-c');
 if(c==='header')el.outerHTML=header(el.getAttribute('data-user')||'Ana Silva');
 else if(c==='nav')el.outerHTML=nav(el.getAttribute('data-on'));});
document.querySelectorAll('i[data-i]').forEach(function(el){el.outerHTML=ic(el.getAttribute('data-i'),+el.getAttribute('data-s')||16);});
})();
