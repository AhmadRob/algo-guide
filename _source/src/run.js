$$("[data-widget]").forEach(el=>{const f=W[el.dataset.widget];if(f){try{f(el)}catch(e){console.error(e);el.innerHTML='<div class="lab-pad">This tool could not load.</div>'}}});
}
