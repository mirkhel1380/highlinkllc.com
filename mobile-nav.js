
/* Highlink shared navigation and footer. All pages use the same responsive shell. */
(function(){
  function init(){
    var path=location.pathname.split('/').pop()||'index.html';
    var categories=['business-registration.html','website-hosting.html','ai-seo.html','vpn-security.html'];
    var articles=['how-to-register-llc-usa.html','how-to-register-uk-ltd-non-resident.html','how-to-choose-web-hosting-small-business.html','how-to-choose-business-domain.html','best-seo-tools-small-business.html','how-ai-tools-help-small-business.html','why-online-businesses-need-vpn-privacy.html','online-security-tips-small-business.html','how-to-build-professional-online-presence.html'];
    var kind=path==='index.html'?'hl-home':categories.indexOf(path)>=0?'hl-category':path==='blog.html'?'hl-blog':articles.indexOf(path)>=0?'hl-article':['about.html','contact.html'].indexOf(path)>=0?'hl-info':['terms.html','privacy-policy.html'].indexOf(path)>=0?'hl-legal':'hl-detail';
    document.body.classList.add('hl-site',kind);
    var groups=[
      {label:'Services',id:'services',cols:[
        ['Business Registration','business-registration.html',[['USA Business','usa-business-registration.html'],['LLC Formation','llc-formation.html'],['Registered Agents','registered-agent-services.html'],['UK Business','uk-business-registration.html'],['UK LTD Formation','uk-ltd-formation.html']]],
        ['Website & Hosting','website-hosting.html',[['Website Builders','website-builders.html'],['Web Hosting','web-hosting.html'],['Domain Services','domain-services.html'],['Cloud Hosting','cloud-hosting.html']]],
        ['AI & SEO','ai-seo.html',[['AI Tools','ai-tools.html'],['Moz Pro & Local','seo-tools.html'],['Chatbots','chatbots-automation.html'],['AI Productivity','ai-productivity.html']]],
        ['VPN & Security','vpn-security.html',[['VPN Services','vpn-services.html'],['Protection Tools','protection-tools.html'],['Device Tools','device-tools.html'],['Online Safety','online-safety.html']]]
      ]},
      {label:'Resources',id:'guides',cols:[
        ['Business Guides','blog.html',[['Start a U.S. LLC','how-to-register-llc-usa.html'],['Register a UK LTD','how-to-register-uk-ltd-non-resident.html'],['Professional Online Presence','how-to-build-professional-online-presence.html']]],
        ['Digital Guides','blog.html',[['Choose Web Hosting','how-to-choose-web-hosting-small-business.html'],['SEO Tools Guide','best-seo-tools-small-business.html'],['Online Security Tips','online-security-tips-small-business.html']]]
      ]},
      {label:'Company',id:'company',cols:[
        ['Highlink','about.html',[['About Highlink','about.html'],['Contact Us','contact.html']]],
        ['Information','solutions.html',[['All Solutions','solutions.html'],['Request a Solution','request-solution.html'],['Privacy Policy','privacy-policy.html'],['Terms & Conditions','terms.html'],['Commercial disclosures','affiliate-disclosure.html']]]
      ]}
    ];
    function e(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
    function col(c){
      return '<div class="hl-menu-col"><a href="/'+c[1]+'">'+e(c[0])+' ↗</a>'+c[2].map(function(l){return '<a href="/'+l[1]+'">'+e(l[0])+'</a>'}).join('')+'</div>';
    }
    function group(g){
      return '<div class="hl-menu'+(g.id!=='services'?' hl-menu--small':'')+'"><button class="hl-trigger" type="button" aria-expanded="false" aria-haspopup="true" aria-controls="hl-'+g.id+'">'+g.label+' <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="hl-menu-panel" id="hl-'+g.id+'"><div class="hl-menu-inner"><div class="hl-menu-caption">'+(g.id==='services'?'Explore the categories':g.id==='guides'?'Practical reading':'Highlink information')+'</div><div class="hl-menu-grid">'+g.cols.map(col).join('')+'</div></div></div></div>';
    }
    var themeButton='<button type="button" class="hl-theme-button" aria-label="Switch to dark theme" title="Switch color theme" aria-pressed="false"><svg class="hl-theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg><svg class="hl-theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></svg></button>';
    var head='<header class="hl-header"><div class="hl-nav-shell"><a class="hl-brand" href="/"><img src="/highlink-favicon.png?v=4" width="40" height="40" decoding="async" alt="Highlink logo"><span class="hl-brand-name">Highlink</span></a><nav class="hl-nav" aria-label="Main navigation" id="hl-navigation"><a href="/"' +(path==='index.html'?' aria-current="page"':'')+'>Home</a><a href="/solutions.html"'+(path==='solutions.html'?' aria-current="page"':'')+'>All Solutions</a>'+groups.map(group).join('')+'<a class="hl-cta" href="/request-solution.html">Get started <span aria-hidden="true">↗</span></a></nav>'+themeButton+'<button class="hl-hamburger" aria-label="Open menu" aria-controls="hl-navigation" aria-expanded="false" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><div class="hl-shade" aria-hidden="true"></div></div>'+'</header>';
    var footLink=function(t,h){return '<a href="/'+h+'">'+e(t)+'</a>'};
    var column=function(t,a){return '<div class="hl-foot-col"><h4>'+t+'</h4>'+a.map(function(x){return footLink(x[0],x[1])}).join('')+'</div>'};
    var foot='<footer class="hl-footer"><div class="hl-container"><div class="hl-foot-grid"><div><div class="hl-foot-logo"><img src="/highlink-favicon.png?v=4" width="39" height="39" loading="lazy" decoding="async" alt="">Highlink</div><p class="hl-foot-intro">Business and digital solutions, project inquiries and practical resources.</p><a class="hl-foot-mail" href="mailto:contact@highlinkllc.com">contact@highlinkllc.com</a></div>'+
      column('Business',[['Business Registration','business-registration.html'],['USA Business','usa-business-registration.html'],['UK Business','uk-business-registration.html'],['LLC Formation','llc-formation.html']])+
      column('Website',[['Website & Hosting','website-hosting.html'],['Website Builders','website-builders.html'],['Domain Services','domain-services.html'],['Cloud Hosting','cloud-hosting.html']])+
      column('Tools',[['Resource Finder','resource-finder.html'],['AI & SEO','ai-seo.html'],['Moz Pro & Local','seo-tools.html'],['VPN & Security','vpn-security.html'],['Business Guides','blog.html']])+
      column('Company',[['Agency Solutions','solutions.html'],['Request a Project','request-solution.html'],['About','about.html'],['Contact','contact.html'],['Commercial disclosures','affiliate-disclosure.html'],['Privacy','privacy-policy.html'],['Terms','terms.html']])+
      '</div><div class="hl-foot-bottom"><span>© 2026 Highlink. All rights reserved.</span><span>Business &amp; Technology Solutions</span></div></div></footer>';
    var prior=document.querySelector('header');
    if(prior)prior.outerHTML=head;
    var priorFooter=document.querySelector('footer');
    if(priorFooter)priorFooter.outerHTML=foot;
    // Agency introduction for the five main service entry points. Existing guides and referrals remain intact.
    var categoryIntros={
      'business-registration.html':{title:'Plan your business launch with more clarity.',copy:'Compare formation routes and independent providers, or send an inquiry about your business setup questions.',service:'formation'},
      'website-hosting.html':{title:'Build a stronger digital foundation.',copy:'Explore hosting, domains and website tools. Have a new website project? Tell us what you need.',service:'website'},
      'ai-seo.html':{title:'Turn digital tools into measurable priorities.',copy:'Explore SEO, AI and marketing resources, or submit a request to discuss a growth project.',service:'seo'},
      'ai-tools.html':{title:'Explore practical AI and automation solutions.',copy:'Compare productivity and AI tools, or outline a chatbot or automation project for individual review.',service:'automation'},
      'vpn-security.html':{title:'Make informed choices about online security.',copy:'Find security and privacy resources, compare providers and share questions about a digital project.',service:'security'}
    };
    var agencyIntro=categoryIntros[path],mainElement=document.querySelector('main');
    if(agencyIntro&&mainElement&&!document.getElementById('hl-agency-category')){
      var agencyBanner=document.createElement('section');
      agencyBanner.className='hl-agency-category';
      agencyBanner.id='hl-agency-category';
      agencyBanner.setAttribute('aria-label','Highlink agency solutions');
      agencyBanner.innerHTML='<div class="hl-container"><div><span class="hl-agency-category-kicker">HIGHLINK / BUSINESS & DIGITAL SOLUTIONS</span><h2>'+e(agencyIntro.title)+'</h2><p>'+e(agencyIntro.copy)+'</p></div><div class="hl-agency-category-actions"><a class="hl-agency-category-primary" href="/request-solution.html?service='+agencyIntro.service+'">Request a solution →</a><a class="hl-agency-category-secondary" href="/solutions.html">All solutions</a></div></div>';
      mainElement.parentNode.insertBefore(agencyBanner,mainElement);
    }
    // Keep an affiliate disclosure beside sponsored provider comparisons, not only in the footer.
    var paidProviderLink=document.querySelector('.provider-card a[rel~="sponsored"]');
    if(paidProviderLink){
      var providerGrid=paidProviderLink.closest('.grid-2,.grid-3,.llc-provider-grid');
      if(providerGrid && !providerGrid.parentNode.querySelector('.hl-affiliate-near-grid')){
        var notice=document.createElement('p');
        notice.className='hl-affiliate-near-grid';
        notice.innerHTML='Some provider links below are paid affiliate links. Highlink may earn a commission from qualifying purchases. <a href="/affiliate-disclosure.html">How affiliate links work</a>.';
        providerGrid.parentNode.insertBefore(notice,providerGrid);
      }
    }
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
    function setMenu(m,open){m.classList.toggle('is-open',open);m.querySelector('button').setAttribute('aria-expanded',open?'true':'false')}
    function closeMenus(except){menus.forEach(function(m){if(m!==except)setMenu(m,false)})}
    function closeNav(){
      nav.classList.remove('hl-nav-open');shade.classList.remove('is-visible');
      document.body.classList.remove('hl-lock');toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Open menu');closeMenus();
    }
    menus.forEach(function(m){
      var b=m.querySelector('.hl-trigger');
      b.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();var open=!m.classList.contains('is-open');closeMenus(m);setMenu(m,open)});
      m.addEventListener('mouseenter',function(){if(matchMedia('(min-width:821px) and (hover:hover)').matches){closeMenus(m);setMenu(m,true)}});
      m.addEventListener('mouseleave',function(){if(innerWidth>820)setMenu(m,false)});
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

    // A dismissible announcement, visible on arrival without covering content.
    var announcement=document.createElement('div');
    announcement.className='hl-announcement';
    announcement.innerHTML='<span class="hl-announce-mark" aria-hidden="true">✦</span><span>Explore our business, web, SEO and technology solutions.</span><a href="/solutions.html">Explore services →</a><button type="button" aria-label="Dismiss announcement">×</button>';
    var dismissed=false;try{dismissed=sessionStorage.getItem('hl-announcement-v5')==='1'}catch(ignore){}
    if(!dismissed){h.insertBefore(announcement,h.firstChild);announcement.querySelector('button').addEventListener('click',function(){announcement.remove();try{sessionStorage.setItem('hl-announcement-v5','1')}catch(ignore){}})}

  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
