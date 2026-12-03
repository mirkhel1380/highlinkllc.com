
/* Highlink shared navigation and footer. All pages use the same responsive shell. */
(function(){
  function init(){
    var path=location.pathname.split('/').pop()||'index.html';
    var categories=['business-registration.html','website-hosting.html','ai-seo.html','vpn-security.html'];
    var articles=['how-to-register-llc-usa.html','how-to-register-uk-ltd-non-resident.html','how-to-choose-web-hosting-small-business.html','how-to-choose-business-domain.html','best-seo-tools-small-business.html','how-ai-tools-help-small-business.html','why-online-businesses-need-vpn-privacy.html','online-security-tips-small-business.html','how-to-build-professional-online-presence.html'];
    var kind=path==='index.html'?'hl-home':categories.indexOf(path)>=0?'hl-category':path==='blog.html'?'hl-blog':articles.indexOf(path)>=0?'hl-article':['about.html','contact.html'].indexOf(path)>=0?'hl-info':['terms.html','privacy-policy.html'].indexOf(path)>=0?'hl-legal':'hl-detail';
    document.body.classList.add('hl-site',kind);
    if(document.body.dataset.hlSharedReady==='1')return;
    document.body.dataset.hlSharedReady='1';
    var groups=[
      {label:'Services',id:'services',cols:[
        ['Business Registration','business-registration.html',[['USA Business','usa-business-registration.html'],['LLC Formation','llc-formation.html'],['Registered Agents','registered-agent-services.html'],['Registered Office','registered-office-services.html'],['UK Business','uk-business-registration.html'],['UK LTD Formation','uk-ltd-formation.html']]],
        ['Website & Hosting','website-hosting.html',[['Website Builders','website-builders.html'],['Web Hosting','web-hosting.html'],['Domain Services','domain-services.html'],['Cloud Hosting','cloud-hosting.html']]],
        ['AI & SEO','ai-seo.html',[['AI Tools','ai-tools.html'],['SEO Tools','seo-tools.html'],['Chatbots','chatbots-automation.html'],['AI Productivity','ai-productivity.html']]],
        ['VPN & Security','vpn-security.html',[['VPN Services','vpn-services.html'],['Protection Tools','protection-tools.html'],['Device Tools','device-tools.html'],['Online Safety','online-safety.html']]]
      ]},
      {label:'Resources',id:'guides',cols:[
        ['Business Guides','blog.html',[['Start a U.S. LLC','how-to-register-llc-usa.html'],['Register a UK LTD','how-to-register-uk-ltd-non-resident.html'],['Professional Online Presence','how-to-build-professional-online-presence.html']]],
        ['Digital Guides','blog.html',[['Choose Web Hosting','how-to-choose-web-hosting-small-business.html'],['SEO Tools Guide','best-seo-tools-small-business.html'],['Online Security Tips','online-security-tips-small-business.html']]]
      ]},
      {label:'Company',id:'company',cols:[
        ['Highlink','about.html',[['About Highlink','about.html'],['Contact Us','contact.html']]],
        ['Information','solutions.html',[['All Solutions','solutions.html'],['Request a Solution','request-solution.html'],['Privacy Policy','privacy-policy.html'],['Terms & Conditions','terms.html']]]
      ]}
    ];
    function e(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
    var descriptions={'business-registration.html':'Company formation and business essentials','website-hosting.html':'Build and maintain your online presence','ai-seo.html':'Search visibility and smarter workflows','vpn-security.html':'Digital privacy and account protection','blog.html':'Practical guides for your next step','about.html':'Learn more about Highlink','solutions.html':'Find the right solution for your needs'};
    var glyphs={'business-registration.html':'<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M8 7V4h8v3M4 12h16"/>','website-hosting.html':'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 22h8M12 18v4"/>','ai-seo.html':'<path d="M3 20h18M6 16v-5m6 5V7m6 9V3M4 7l5-4"/>','vpn-security.html':'<path d="m12 3 8 4v5c0 5-3 8-8 10-5-2-8-5-8-10V7z"/><path d="m8 12 3 3 5-6"/>'};
    function col(c){
      var icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(glyphs[c[1]]||'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8"/>')+'</svg>';
      return '<div class="hl-menu-col"><a class="hl-menu-title" href="/'+c[1]+'"><span class="hl-menu-icon">'+icon+'</span><span><strong>'+e(c[0])+'</strong><small>'+e(descriptions[c[1]]||'Explore related information')+'</small></span></a>'+c[2].map(function(l){return '<a class="hl-menu-item" href="/'+l[1]+'">'+e(l[0])+'<span aria-hidden="true">↗</span></a>'}).join('')+'</div>';
    }
    function group(g){
      return '<div class="hl-menu'+(g.id!=='services'?' hl-menu--small':'')+'"><button class="hl-trigger" type="button" aria-expanded="false" aria-controls="hl-'+g.id+'">'+g.label+' <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="hl-menu-panel" id="hl-'+g.id+'"><div class="hl-menu-inner"><div class="hl-menu-caption">'+(g.id==='services'?'BUSINESS & DIGITAL SOLUTIONS':g.id==='guides'?'GUIDES & RESOURCES':'ABOUT HIGHLINK')+'</div><div class="hl-menu-grid">'+g.cols.map(col).join('')+'</div><div class="hl-menu-end"><span>Find a clear next step for your business.</span><a href="/'+(g.id==='services'?'solutions.html':g.id==='guides'?'resource-finder.html':'contact.html')+'">Explore more →</a></div></div></div></div>';
    }
    var themeButton='<button type="button" class="hl-theme-button" aria-label="Switch to dark theme" title="Switch color theme" aria-pressed="false"><svg class="hl-theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg><svg class="hl-theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></svg></button>';
    var head='<header class="hl-header"><div class="hl-nav-shell"><a class="hl-brand" href="/"><img src="/highlink-favicon.png?v=4" width="40" height="40" decoding="async" alt="Highlink logo"><span class="hl-brand-name">Highlink</span></a><nav class="hl-nav" aria-label="Main navigation" id="hl-navigation"><a href="/"' +(path==='index.html'?' aria-current="page"':'')+'>Home</a><a href="/solutions.html"'+(path==='solutions.html'?' aria-current="page"':'')+'>All Solutions</a>'+groups.map(group).join('')+'<a href="/compare.html"'+(path==='compare.html'?' aria-current="page"':'')+'>Compare</a><a class="hl-cta" href="/request-solution.html">Get started <span aria-hidden="true">↗</span></a></nav>'+themeButton+'<button class="hl-hamburger" aria-label="Open menu" aria-controls="hl-navigation" aria-expanded="false" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><div class="hl-shade" aria-hidden="true"></div></div>'+'</header>';
    var footLink=function(t,h){return '<a href="/'+h+'">'+e(t)+'</a>'};
    var column=function(t,a){return '<div class="hl-foot-col"><h4>'+t+'</h4>'+a.map(function(x){return footLink(x[0],x[1])}).join('')+'</div>'};
    var foot='<footer class="hl-footer"><div class="hl-container"><div class="hl-foot-grid"><div><div class="hl-foot-logo"><img src="/highlink-favicon.png?v=4" width="39" height="39" loading="lazy" decoding="async" alt="">Highlink</div><p class="hl-foot-intro">Business and digital solutions, project inquiries and practical resources.</p><a class="hl-foot-mail" href="mailto:contact@highlinkllc.com">contact@highlinkllc.com</a></div>'+
      column('Business',[['Business Registration','business-registration.html'],['USA Business','usa-business-registration.html'],['UK Business','uk-business-registration.html'],['LLC Formation','llc-formation.html']])+
      column('Website',[['Website & Hosting','website-hosting.html'],['Website Builders','website-builders.html'],['Domain Services','domain-services.html'],['Cloud Hosting','cloud-hosting.html']])+
      column('Tools',[['Resource Finder','resource-finder.html'],['Compare Providers','compare.html'],['AI & SEO','ai-seo.html'],['Moz Pro & Local','seo-tools.html'],['VPN & Security','vpn-security.html'],['Business Guides','blog.html']])+
      column('Company',[['Agency Solutions','solutions.html'],['Request a Project','request-solution.html'],['About','about.html'],['Contact','contact.html'],['Privacy','privacy-policy.html'],['Terms','terms.html']])+
      '</div><div class="hl-foot-bottom"><span>© 2026 Highlink. All rights reserved.</span><span>Business &amp; Technology Solutions</span></div></div></footer>';
    var prior=document.querySelector('header');
    if(prior)prior.outerHTML=head;else document.body.insertAdjacentHTML('afterbegin',head);
    var priorFooter=document.querySelector('footer');
    if(priorFooter)priorFooter.outerHTML=foot;else document.body.insertAdjacentHTML('beforeend',foot);
    // Use the existing page masthead rather than injecting a duplicate heading.
    // A short commercial notice stays directly with each sponsored action.
    document.querySelectorAll('main a[rel~="sponsored"]').forEach(function(link){
      // Comparison tables have their own shared commercial disclosure.
      if(link.closest('.hl-compare') && link.closest('.hl-compare').textContent.includes('Some provider links may earn Highlink a commission.'))return;
      if(link.parentElement.querySelector('.hl-commercial-caption'))return;
      var note=document.createElement('small');
      note.className='hl-commercial-caption';
      note.textContent='Highlink may earn a commission from this link.';
      link.insertAdjacentElement('afterend',note);
    });
    document.querySelectorAll('.hl-compare').forEach(function(section){
      var options=section.querySelector('.hl-compare-options'),heads=Array.from(section.querySelectorAll('thead [data-provider]'));
      if(!options||heads.length<2)return;
      var checks=[];
      function addCheck(label,checked){var wrap=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.checked=checked;wrap.appendChild(input);wrap.appendChild(document.createTextNode(label));options.appendChild(wrap);return input;}
      heads.forEach(function(head){var input=addCheck(head.querySelector('.hl-compare-name').textContent,true);checks.push(input);});
      var reset=document.createElement('button');reset.type='button';reset.textContent='Show all';options.appendChild(reset);
      var differences=addCheck('Show differences only',false);
      function update(){
        var selected=checks.map(function(input,i){return input.checked?i:null}).filter(function(i){return i!==null});
        if(!selected.length){checks[0].checked=true;selected=[0]}
        section.style.setProperty('--cmp-count',String(selected.length));
        section.querySelectorAll('[data-provider]').forEach(function(cell){cell.hidden=selected.indexOf(Number(cell.dataset.provider))===-1});
        section.querySelectorAll('tbody tr').forEach(function(row){var cells=Array.from(row.querySelectorAll('td:not([hidden])'));var same=cells.length>1&&cells.every(function(cell){return cell.textContent.trim().toLowerCase()===cells[0].textContent.trim().toLowerCase()});row.hidden=differences.checked&&same&&!row.classList.contains('hl-compare-actions')});
        checks.forEach(function(input){input.disabled=selected.length===1&&input.checked});
        differences.disabled=selected.length<2;
      }
      checks.concat([differences]).forEach(function(input){input.addEventListener('change',update)});
      reset.addEventListener('click',function(){checks.forEach(function(input){input.checked=true});differences.checked=false;update()});
      options.hidden=false;update();
    });
    var h=document.querySelector('header.hl-header');
    if(!h)return;
    var themeToggle=h.querySelector('.hl-theme-button');
    var root=document.documentElement;
    function applyTheme(mode){
      var dark=mode==='dark';
      root.setAttribute('data-hl-theme',dark?'dark':'light');
      themeToggle.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');
      themeToggle.setAttribute('title',dark?'Switch to light theme':'Switch to dark theme');
      themeToggle.setAttribute('aria-pressed',dark?'true':'false');
    }
    var initialTheme=root.getAttribute('data-hl-theme')==='dark'?'dark':'light';
    applyTheme(initialTheme);
    themeToggle.addEventListener('click',function(){
      var mode=root.getAttribute('data-hl-theme')==='dark'?'light':'dark';
      applyTheme(mode);
      try{localStorage.setItem('hl-theme',mode)}catch(ignore){}
    });
    var nav=h.querySelector('.hl-nav'),toggle=h.querySelector('.hl-hamburger'),shade=h.querySelector('.hl-shade'),menus=[].slice.call(h.querySelectorAll('.hl-menu'));
    var hoverTimers=new Map();
    function cancelClose(m){clearTimeout(hoverTimers.get(m));hoverTimers.delete(m)}
    function setMenu(m,open){cancelClose(m);m.classList.toggle('is-open',open);m.querySelector('button').setAttribute('aria-expanded',open?'true':'false')}
    function closeMenus(except){menus.forEach(function(m){if(m!==except)setMenu(m,false)})}
    function closeNav(){
      nav.classList.remove('hl-nav-open');shade.classList.remove('is-visible');
      document.body.classList.remove('hl-lock');toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Open menu');closeMenus();
    }
    menus.forEach(function(m){
      var b=m.querySelector('.hl-trigger');
      b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();var open=!m.classList.contains('is-open');closeMenus(m);setMenu(m,open)});
      m.addEventListener('mouseenter',function(){if(matchMedia('(min-width:821px) and (hover:hover)').matches){cancelClose(m);closeMenus(m);setMenu(m,true)}});
      m.addEventListener('mouseleave',function(){if(matchMedia('(min-width:821px) and (hover:hover)').matches){cancelClose(m);hoverTimers.set(m,setTimeout(function(){if(!m.matches(':hover')&&!m.contains(document.activeElement))setMenu(m,false)},350))}});
      m.addEventListener('focusin',function(){cancelClose(m);closeMenus(m);setMenu(m,true)});
      m.addEventListener('focusout',function(ev){if(!m.contains(ev.relatedTarget)&&!m.matches(':hover'))setMenu(m,false)});
    });
    toggle.addEventListener('click',function(){
      if(nav.classList.contains('hl-nav-open')){closeNav();return}
      nav.classList.add('hl-nav-open');shade.classList.add('is-visible');document.body.classList.add('hl-lock');
      toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Close menu');
    });
    shade.addEventListener('click',closeNav);
    nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeNav)});
    document.addEventListener('click',function(ev){if(!h.contains(ev.target))closeMenus()});
    document.addEventListener('keydown',function(ev){if(ev.key==='Escape'){closeNav();toggle.focus()}});
    window.addEventListener('resize',function(){if(innerWidth>820)closeNav()});


  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
