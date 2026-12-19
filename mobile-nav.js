
/* Highlink shared navigation and footer. All pages use the same responsive shell. */
(function(){
  function init(){
    var path=location.pathname.split('/').pop()||'index.html';
    if(!path.includes('.'))path+='.html';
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
    var head='<header class="hl-header"><div class="hl-nav-shell"><a class="hl-brand" href="/"><img src="/highlink-favicon.png?v=4" width="40" height="40" decoding="async" alt="Highlink logo"><span class="hl-brand-name">Highlink</span></a><nav class="hl-nav" aria-label="Main navigation" id="hl-navigation"><a href="/"' +(path==='index.html'?' aria-current="page"':'')+'>Home</a><a href="/solutions.html"'+(path==='solutions.html'?' aria-current="page"':'')+'>All Solutions</a>'+groups.map(group).join('')+'<a class="hl-cta" href="/request-solution.html">Get started <span aria-hidden="true">↗</span></a></nav>'+themeButton+'<button class="hl-hamburger" aria-label="Open menu" aria-controls="hl-navigation" aria-expanded="false" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><div class="hl-shade" aria-hidden="true"></div></div>'+'</header>';
    var footLink=function(t,h){return '<a href="/'+h+'">'+e(t)+'</a>'};
    var column=function(t,a){return '<div class="hl-foot-col"><h4>'+t+'</h4>'+a.map(function(x){return footLink(x[0],x[1])}).join('')+'</div>'};
    var foot='<footer class="hl-footer"><div class="hl-container"><div class="hl-foot-grid"><div><div class="hl-foot-logo"><img src="/highlink-favicon.png?v=4" width="39" height="39" loading="lazy" decoding="async" alt="">Highlink</div><p class="hl-foot-intro">Business and digital solutions, project inquiries and practical resources.</p><a class="hl-foot-mail" href="mailto:contact@highlinkllc.com">contact@highlinkllc.com</a></div>'+
      column('Business',[['Business Registration','business-registration.html'],['USA Business','usa-business-registration.html'],['UK Business','uk-business-registration.html'],['LLC Formation','llc-formation.html']])+
      column('Website',[['Website & Hosting','website-hosting.html'],['Website Builders','website-builders.html'],['Domain Services','domain-services.html'],['Cloud Hosting','cloud-hosting.html']])+
      column('Tools',[['Resource Finder','resource-finder.html'],['AI & SEO','ai-seo.html'],['Moz Pro & Local','seo-tools.html'],['VPN & Security','vpn-security.html'],['Business Guides','blog.html']])+
      column('Company',[['Agency Solutions','solutions.html'],['Request a Project','request-solution.html'],['About','about.html'],['Contact','contact.html'],['Privacy','privacy-policy.html'],['Terms','terms.html']])+
      '</div><div class="hl-foot-bottom"><span>© 2026 Highlink. All rights reserved.</span><span>Business &amp; Technology Solutions</span></div></div></footer>';
    var prior=document.querySelector('header');
    if(prior)prior.outerHTML=head;else document.body.insertAdjacentHTML('afterbegin',head);
    var priorFooter=document.querySelector('footer');
    if(priorFooter)priorFooter.outerHTML=foot;else document.body.insertAdjacentHTML('beforeend',foot);
    // Use the existing page masthead rather than injecting a duplicate heading.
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

    // Site search: isolated controls, local index, and theme-aware styles.
    (function initSiteSearch(){
      var index=[["Home","/","Pages","Business & Digital Solutions Agency | Highlink Explore Highlink business and digital solutions, company formation, websites, SEO, AI automation, security and project guidance."],["Business Guides & Articles","/blog.html","Articles","Small Business Guides: LLC, Hosting, SEO & AI | Highlink Read practical small business guides on US LLC and UK LTD registration, hosting, domains, AI tools, SEO, VPNs, and online security."],["About Highlink","/about.html","Pages","About Highlink Learn about Highlink, our mission, approach, business registration and digital resources, third-party partners, and how we help entrepreneurs make informed decisions."],["Contact Highlink | Agency Projects & Business Inquiries","/contact.html","Pages","Contact Highlink | Agency Projects & Business Inquiries Contact Highlink for business and digital project inquiries, partnerships, website and SEO questions, and information about independent service providers."],["Business Registration","/business-registration.html","Services","Business Registration Guides: US LLC & UK LTD | Highlink Explore US LLC registration, UK LTD formation, registered agents, and business setup guides. Learn key steps and compare third-party services."],["USA Business Registration","/usa-business-registration.html","Services","US LLC Formation & Business Registration Guide | Highlink Learn about US LLC formation, state registration, registered agent services, and setup resources for entrepreneurs starting a US business."],["UK Business Registration","/uk-business-registration.html","Services","UK LTD Formation & Company Registration Guide | Highlink Explore UK limited company formation, registered office options, and business registration steps, including resources for non-UK founders."],["Website & Hosting","/website-hosting.html","Services","Website Builders, Domains & Web Hosting Guides | Highlink Compare website builders, domain registration, WordPress hosting, and cloud hosting options. Find resources for launching a business website."],["Website Builders","/website-builders.html","Services","Website Builders for Small Businesses | Highlink Explore website builders and e-commerce platforms for small businesses. Compare features, setup needs, and tools for creating an online presence."],["Web Hosting","/web-hosting.html","Services","Compare Web Hosting: WPX, Bluehost & More | Highlink Compare WordPress and small business web hosting options including WPX, Bluehost, InMotion, Kamatera, and SITE123. Learn which type fits your needs."],["Domain Services","/domain-services.html","Services","Domain Registration & Management Guide | Highlink Compare domain registration and management services. Learn how to choose a business domain, renew it, and manage DNS and account security."],["Cloud Hosting","/cloud-hosting.html","Services","Cloud & VPS Hosting for Growing Websites | Highlink Explore cloud hosting and VPS options for websites and applications. Compare control, scalability, technical needs, and hosting resources."],["AI & SEO","/ai-seo.html","Services","AI Tools & SEO Software for Small Business | Highlink Explore AI tools for content research and planning, and SEO software for keyword research, website audits, and rank tracking for small businesses."],["AI Tools","/ai-tools.html","Services","AI Tools for Content, Research & Productivity | Highlink Compare AI tools for writing, research, productivity, and automation. Explore practical applications and choose tools for your workflow."],["SEO Tools","/seo-tools.html","Services","Moz Pro vs Moz Local: Which SEO Tool to Choose? | Highlink Moz Pro vs Moz Local: compare SEO tools, listings, keyword research, rankings, reviews, and which product fits your small business."],["Chatbots & Automation","/chatbots-automation.html","Services","AI Chatbots & Business Automation Tools | Highlink Explore AI chatbots and business automation tools for customer support, messaging, and workflows. Compare options for small businesses."],["AI Productivity","/ai-productivity.html","Services","AI Productivity Tools for Small Businesses | Highlink Learn how AI productivity tools can support writing, research, planning, and everyday business tasks. Explore practical software options."],["VPN & Security","/vpn-security.html","Services","VPN & Online Security Tools for Businesses | Highlink Explore VPN services, online privacy, device protection, and security resources. Learn practical ways to protect business accounts and data."],["VPN Services","/vpn-services.html","Services","VPN Services for Privacy & Online Security | Highlink Explore VPN services for online privacy and safer connections. Learn what VPNs can and cannot protect, and compare useful features."],["Protection Tools","/protection-tools.html","Services","Online Protection & Security Software | Highlink Explore online security tools for small businesses, including malware protection, safer browsing, and account security resources."],["Device Tools","/device-tools.html","Services","Device Security & Monitoring Tools | Highlink Explore device security tools and practical ways to protect computers and business accounts. Compare features and understand privacy considerations."],["Online Safety","/online-safety.html","Services","Online Safety & Privacy Tips for Business | Highlink Learn online safety fundamentals for small businesses, from strong passwords and phishing awareness to safer accounts and device protection."],["Privacy Policy","/privacy-policy.html","Pages","Privacy Policy | Highlink Read Highlink's detailed Privacy Policy covering contact information, website technical data, theme preferences, cookies, affiliate tracking, third-party providers, and your choices."],["Terms & Conditions","/terms.html","Pages","Terms & Conditions | Highlink Read detailed Highlink Terms & Conditions covering website use, informational content, third-party services, affiliate relationships, purchases, privacy, and limitations."],["How to Register an LLC in the USA","/how-to-register-llc-usa.html","Articles","How to Register an LLC in the USA | Highlink Learn how to register a U.S. LLC, from choosing a state and registered agent to filing formation documents, getting an EIN, and setting up business banking."],["How to Register a UK LTD Company as a Non-Resident","/how-to-register-uk-ltd-non-resident.html","Articles","How to Register a UK LTD Company as a Non-Resident | Highlink Learn how non-residents can register a UK LTD company, including company name, registered office, director requirements, Companies House registration, tax registration, banking, and ongoing compliance."],["How to Choose the Best Web Hosting for a Small Business","/how-to-choose-web-hosting-small-business.html","Articles","How to Choose the Best Web Hosting for a Small Business | Highlink Learn how to choose the best web hosting for a small business by comparing speed, uptime, security, support, pricing, backups, scalability, and hosting types."],["How to Choose a Professional Business Domain Name","/how-to-choose-business-domain.html","Articles","How to Choose a Professional Business Domain Name | Highlink Learn how to choose a professional business domain name that is short, memorable, trustworthy, brand-friendly, and suitable for SEO and long-term business growth."],["Best SEO Software for Small Businesses: Free and Paid","/best-seo-tools-small-business.html","Articles","Best SEO Software for Small Businesses: Free and Paid | Highlink Compare free and paid SEO tools for small businesses. Choose software for tracking Google Search, finding keywords, auditing your site, or managing listings."],["How AI Tools Can Help Small Businesses Save Time","/how-ai-tools-help-small-business.html","Articles","How AI Tools Can Help Small Businesses Save Time | Highlink Learn how AI tools can help small businesses save time with research, writing, customer communication, automation, planning, organization, and everyday business tasks."],["Why Online Businesses Should Care About VPN and Privacy","/why-online-businesses-need-vpn-privacy.html","Articles","Why Online Businesses Should Care About VPN and Privacy | Highlink Learn why VPN services, online privacy, secure connections, account protection, and safer browsing matter for online businesses and remote work."],["Essential Online Security Tips for Small Businesses","/online-security-tips-small-business.html","Articles","Essential Online Security Tips for Small Businesses | Highlink Learn essential online security tips for small businesses, including strong passwords, two-factor authentication, software updates, phishing awareness, backups, device security, and safer browsing."],["How to Build a Professional Online Presence for Your Business","/how-to-build-professional-online-presence.html","Articles","How to Build a Professional Online Presence for Your Business | Highlink Learn how to build a professional online presence for your business using a strong domain, website, hosting, SEO, branding, social media, online security, and useful digital tools."],["LLC Formation","/llc-formation.html","Services","Compare LLC Formation Services & Providers | Highlink Compare LLC formation services for US businesses, including state filing considerations, registered agent options, and provider features."],["Registered Agent Services","/registered-agent-services.html","Services","Registered Agent Services for US LLCs | Highlink Learn what a registered agent does and compare registered agent service options for US LLCs, including coverage, notices, and renewal costs."],["Business Setup Resources","/business-setup-resources.html","Services","Business Setup Checklist & Online Tools | Highlink Explore practical tools for setting up a business after registration, including banking, business domains, websites, and digital operations."],["UK LTD Formation","/uk-ltd-formation.html","Services","Compare UK LTD Company Formation Services | Highlink Compare UK limited company formation services, registered office options, and setup features before choosing a company formation provider."],["Registered Office Services","/registered-office-services.html","Services","UK Registered Office Address Services Guide | Highlink Compare UK registered office address services and learn how official correspondence, privacy, and address requirements affect your choice."],["UK Company Formation Resources","/uk-company-formation-resources.html","Services","UK Company Formation Checklist & Resources | Highlink Explore UK company formation resources, including Companies House filings, registered offices, company setup costs, and ongoing obligations."],["Local SEO Checklist for Small Businesses","/local-seo-checklist-small-business.html","Articles","Local SEO Checklist for Small Businesses | Highlink A practical local SEO checklist: business profiles, accurate listings, customer reviews, and how to decide whether you need Moz Local."],["WordPress Hosting Migration Checklist: Questions to Ask","/wordpress-hosting-migration-checklist.html","Articles","WordPress Hosting Migration Checklist: Questions to Ask | Highlink Moving a WordPress site to a new host? Use a practical checklist to compare migration policies, backups, email, DNS, and managed hosting such as WPX."],["Resource Finder","/resource-finder.html","Services","Find Business Tools & Guides | Highlink Resource Finder Search Highlink business formation, WPX web hosting, Moz SEO, AI tools, VPN and small business guides. Find the resource that fits your goal."],["Affiliate Disclosure","/affiliate-disclosure.html","Pages","Affiliate Disclosure | Highlink Learn how Highlink uses affiliate links, what referral commissions mean, and how provider relationships relate to our informational guides."],["All Solutions","/solutions.html","Services","Business & Digital Solutions | Highlink Services Explore Highlink agency inquiries and partner solutions: company formation, website projects, SEO, AI automation, hosting, VPN and cybersecurity resources."],["Request a Solution","/request-solution.html","Pages","Request a Business or Digital Solution | Highlink Tell Highlink about your website, business setup, SEO or automation project. Submit a no-obligation inquiry for review of your needs and possible next steps."],["Shopify","/website-builders.html","Brands","Website Builders"],["SITE123","/website-builders.html","Brands","Website Builders"],["Bluehost","/website-builders.html","Brands","Website Builders"],["InMotion Hosting","/website-builders.html","Brands","Website Builders"],["InterServer","/website-builders.html","Brands","Website Builders"],["FlashCloud","/website-builders.html","Brands","Website Builders"],["WPX Hosting","/web-hosting.html","Brands","Web Hosting"],["Bluehost","/web-hosting.html","Brands","Web Hosting"],["InMotion Hosting","/web-hosting.html","Brands","Web Hosting"],["Kamatera","/web-hosting.html","Brands","Web Hosting"],["SITE123","/web-hosting.html","Brands","Web Hosting"],["Namecheap","/domain-services.html","Brands","Domain Services"],["Domain.com","/domain-services.html","Brands","Domain Services"],["Kamatera","/cloud-hosting.html","Brands","Cloud Hosting"],["Bluehost","/cloud-hosting.html","Brands","Cloud Hosting"],["InMotion Hosting","/cloud-hosting.html","Brands","Cloud Hosting"],["OpenArt","/ai-tools.html","Brands","AI Tools"],["Genspark","/ai-tools.html","Brands","AI Tools"],["Talkpal","/ai-tools.html","Brands","AI Tools"],["Manychat","/ai-tools.html","Brands","AI Tools"],["Moz Pro","/seo-tools.html","Brands","SEO Tools"],["Moz Local","/seo-tools.html","Brands","SEO Tools"],["Zikap","/seo-tools.html","Brands","SEO Tools"],["Manychat","/chatbots-automation.html","Brands","Chatbots & Automation"],["Genspark","/ai-productivity.html","Brands","AI Productivity"],["Sider","/ai-productivity.html","Brands","AI Productivity"],["NordVPN","/vpn-services.html","Brands","VPN Services"],["Surfshark","/vpn-services.html","Brands","VPN Services"],["Webroot","/protection-tools.html","Brands","Protection Tools"],["SentryPC","/device-tools.html","Brands","Device Tools"],["Inc Authority","/llc-formation.html","Brands","LLC Formation"],["LLC Attorney","/llc-formation.html","Brands","LLC Formation"],["Registered Agents Inc. (RAINC)","/llc-formation.html","Brands","LLC Formation"],["Inc Authority","/registered-agent-services.html","Brands","Registered Agent Services"],["LLC Attorney","/registered-agent-services.html","Brands","Registered Agent Services"],["Airwallex","/business-setup-resources.html","Brands","Business Setup Resources"],["Namecheap","/business-setup-resources.html","Brands","Business Setup Resources"],["Domain.com","/business-setup-resources.html","Brands","Business Setup Resources"],["Your Company Formation","/uk-ltd-formation.html","Brands","UK LTD Formation"],["Rapid Formations","/uk-ltd-formation.html","Brands","UK LTD Formation"],["Your Company Formation","/registered-office-services.html","Brands","Registered Office Services"],["Rapid Formations","/registered-office-services.html","Brands","Registered Office Services"],["Your Company Formation","/uk-company-formation-resources.html","Brands","UK Company Formation Resources"],["Rapid Formations","/uk-company-formation-resources.html","Brands","UK Company Formation Resources"],["Namecheap Business Starter Kit","/usa-business-registration.html#namecheap-business-starter-kit","Brands","US LLC formation, domain, hosting, business email, marketing tools"]];
      var searchStyle=document.createElement('style');
      searchStyle.textContent=`
.hl-header .hl-search-actions{display:flex;align-items:center;flex:0 0 auto;gap:8px}
.hl-header .hl-search-actions .hl-theme-button{margin-left:0!important}
.hl-header .hl-search-button{display:grid!important;place-items:center;width:38px;height:38px;flex:0 0 38px;border-radius:50%!important;border:1px solid #344865!important;background:#1b304e!important;color:#e2edff!important;cursor:pointer;padding:0!important;box-shadow:none!important}
html[data-hl-theme="dark"] .hl-header .hl-search-button{background:#f0f4fa!important;border-color:#dce5ef!important;color:#23588d!important}
.hl-header .hl-search-button:hover,.hl-header .hl-search-button[aria-expanded="true"]{border-color:#61a5ff!important;box-shadow:0 0 0 2px #61a5ff55!important}
.hl-header .hl-search-button svg,.hl-header .hl-search-panel svg{width:19px;height:19px;display:block;flex:none}
.hl-header .hl-search-panel[hidden]{display:none!important}
.hl-header .hl-search-panel{position:absolute;top:calc(100% + 6px);right:18px;z-index:3080;display:block;width:min(440px,calc(100vw - 32px));box-sizing:border-box;max-height:min(520px,calc(100vh - 105px));overflow:auto;background:var(--hl-surface,#fff)!important;color:var(--hl-ink,#172c46)!important;border:1px solid var(--hl-border,#dce5ef);border-radius:15px;padding:14px;box-shadow:0 12px 35px #0b1a3340;text-align:left;overscroll-behavior:contain}
.hl-header .hl-search-field{display:flex;align-items:center;gap:10px;border:1px solid var(--hl-border,#dce5ef);border-radius:10px;padding:0 11px;background:var(--hl-raised,#f5f8fc);color:var(--hl-muted,#53677c)}
.hl-header .hl-search-field:focus-within{border-color:var(--hl-action,#2a69b0);box-shadow:0 0 0 2px #61a5ff33}
.hl-header .hl-search-field input{display:block!important;flex:1;min-width:0;width:100%;height:44px;border:0!important;border-radius:0!important;background:transparent!important;color:var(--hl-ink,#172c46)!important;-webkit-text-fill-color:currentColor!important;box-shadow:none!important;outline:0!important;padding:0!important;margin:0!important;font:inherit!important;font-size:16px!important}
.hl-header .hl-search-field input::placeholder{color:var(--hl-muted,#53677c)!important;opacity:1}
.hl-header .hl-search-close{display:grid!important;place-items:center;padding:0!important;width:32px;height:32px;flex:0 0 32px;background:transparent!important;border:0!important;color:var(--hl-muted,#53677c)!important;cursor:pointer;border-radius:7px}
.hl-header .hl-search-close:hover{background:var(--hl-icon-bg,#e6eef8)!important}
.hl-header .hl-search-label{display:block;color:var(--hl-muted,#53677c)!important;font-size:11px;font-weight:750;letter-spacing:.07em;text-transform:uppercase;margin:15px 4px 6px}
.hl-header .hl-search-result{display:flex!important;align-items:center;gap:10px;width:100%;box-sizing:border-box;padding:10px!important;margin:3px 0!important;border:1px solid var(--hl-border,#dce5ef);border-radius:9px;background:var(--hl-raised,#f5f8fc)!important;color:var(--hl-ink,#172c46)!important;text-decoration:none!important;font-size:13px;font-weight:650;line-height:1.35;white-space:normal!important;overflow-wrap:anywhere;min-height:42px}
.hl-header .hl-search-result:hover,.hl-header .hl-search-result:focus-visible{background:var(--hl-icon-bg,#e6eef8)!important;border-color:var(--hl-action,#2a69b0);outline:0}
.hl-header .hl-search-result>svg{color:var(--hl-action,#2a69b0)}
.hl-header .hl-search-result>span{flex:1;min-width:0}
.hl-header .hl-search-result small{display:block;font-size:11px;font-weight:450;margin-top:3px;color:var(--hl-muted,#53677c)}
.hl-header .hl-search-note{font-size:13px;color:var(--hl-muted,#53677c)!important;margin:14px 4px 3px;line-height:1.45}
.hl-header .hl-search-button:focus-visible,.hl-header .hl-search-close:focus-visible{outline:2px solid #61a5ff!important;outline-offset:2px}
@media(min-width:821px) and (max-width:1050px){.hl-header .hl-nav-shell:has(.hl-search-actions){gap:8px!important;padding-inline:18px!important}.hl-header .hl-search-actions{gap:5px}}
@media(max-width:820px){.hl-header .hl-nav-shell:has(.hl-search-actions){position:relative}.hl-header .hl-search-actions{margin-left:auto;gap:6px}.hl-header .hl-search-button{width:36px;height:36px;flex-basis:36px}.hl-header .hl-search-panel{right:0;max-height:calc(100dvh - 90px)}}
@media(max-width:360px){.hl-header .hl-nav-shell:has(.hl-search-actions){gap:5px!important;padding-inline:10px!important}.hl-header .hl-search-actions{gap:4px}}
`;
      document.head.appendChild(searchStyle);
      var actions=document.createElement('div');
      actions.className='hl-search-actions';
      var searchIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.4 4.4"/></svg>';
      var closeIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
      var arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
      var button=document.createElement('button');
      button.type='button';button.className='hl-search-button';button.setAttribute('aria-label','Search website');button.title='Search website';button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','hl-site-search');button.innerHTML=searchIcon;
      themeToggle.before(actions);actions.append(button,themeToggle);
      var panel=document.createElement('div');
      panel.id='hl-site-search';panel.className='hl-search-panel';panel.hidden=true;panel.setAttribute('role','search');panel.setAttribute('aria-label','Site search');
      panel.innerHTML='<div class="hl-search-field">'+searchIcon+'<input type="search" aria-label="Search services, brands and articles" placeholder="Search Highlink..." autocomplete="off" spellcheck="false"><button class="hl-search-close" type="button" aria-label="Close search">'+closeIcon+'</button></div><div class="hl-search-results" aria-live="polite"></div>';
      h.querySelector('.hl-nav-shell').appendChild(panel);
      var input=panel.querySelector('input'),results=panel.querySelector('.hl-search-results');
      function normalize(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
      function find(query){
        var q=normalize(query);if(!q)return [];
        var words=q.split(' ');
        return index.map(function(row){
          var name=normalize(row[0]),url=normalize(row[1]),details=normalize(row[3]),all=name+' '+url+' '+details;
          if(!words.every(function(w){return all.includes(w)}))return null;
          var score=(name===q?100:name.startsWith(q)?65:name.includes(q)?45:0)+(url.includes(q)?18:0)+(details.includes(q)?8:0);
          words.forEach(function(w){if(name.includes(w))score+=12;if(url.includes(w))score+=4});
          return {row:row,score:score};
        }).filter(Boolean).sort(function(a,b){return b.score-a.score||a.row[0].localeCompare(b.row[0])}).map(function(a){return a.row});
      }
      function note(message){var node=document.createElement('p');node.className='hl-search-note';node.textContent=message;results.appendChild(node)}
      function render(){
        results.replaceChildren();
        var query=input.value.trim(),matches=find(query);
        if(!normalize(query)){note('Search services, brands, articles and pages.');return}
        if(!matches.length){note('No results found. Try a different search.');return}
        ['Services','Brands','Articles','Pages'].forEach(function(category){
          var items=matches.filter(function(row){return row[2]===category}).slice(0,5);
          if(!items.length)return;
          var label=document.createElement('div');label.className='hl-search-label';label.textContent=category;results.appendChild(label);
          items.forEach(function(row){
            var link=document.createElement('a');link.className='hl-search-result';link.href=row[1];
            var name=document.createElement('span');name.textContent=row[0];
            if(category==='Brands'){var sub=document.createElement('small');sub.textContent=row[3];name.appendChild(sub)}
            link.innerHTML=searchIcon;link.appendChild(name);link.insertAdjacentHTML('beforeend',arrow);results.appendChild(link);
          });
        });
      }
      function hide(returnFocus){if(panel.hidden)return;panel.hidden=true;button.setAttribute('aria-expanded','false');if(returnFocus)button.focus()}
      function show(){closeNav();closeMenus();panel.hidden=false;button.setAttribute('aria-expanded','true');render();input.focus()}
      button.addEventListener('click',function(){if(panel.hidden)show();else hide(true)});
      panel.querySelector('.hl-search-close').addEventListener('click',function(){hide(true)});
      input.addEventListener('input',render);
      panel.addEventListener('keydown',function(ev){
        if(ev.key==='Enter'&&ev.target===input){var first=results.querySelector('a');if(first){ev.preventDefault();first.click()}}
        if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){var links=Array.from(results.querySelectorAll('a'));if(!links.length)return;ev.preventDefault();var pos=links.indexOf(document.activeElement);if(ev.key==='ArrowDown')links[(pos+1)%links.length].focus();else if(pos<=0)input.focus();else links[pos-1].focus()}
      });
      document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&!panel.hidden){ev.preventDefault();ev.stopImmediatePropagation();hide(true)}},true);
      document.addEventListener('click',function(ev){if(!panel.contains(ev.target)&&!button.contains(ev.target))hide(false)});
      nav.addEventListener('pointerover',function(){hide(false)});
      toggle.addEventListener('click',function(){hide(false)});
    })();



  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
