/*
  Shared header and footer for root-level pages.
  New pages need only: body[data-page], [data-site-header], [data-site-footer],
  the site-shell.css link, and this script before </body>.
*/
(()=>{
  const page=document.body?.dataset.page||'';
  const headerHost=document.querySelector('[data-site-header]');
  const footerHost=document.querySelector('[data-site-footer]');
  const actionTemplate=document.querySelector('#site-header-actions');
  const actions=actionTemplate?actionTemplate.innerHTML.trim():'';
  const brandContent='<span class="site-mark-frame"><img class="site-mark" src="assets/logo-preview.png" alt="DDI Codebook Studio"></span><span><h1>DDI Codebook Studio</h1><p>Interactive metadata builder · DDI-Codebook 2.6</p></span>';
  const brand='<a class="site-brand" href="index.html" aria-label="DDI Codebook Studio home">'+brandContent+'</a>';
  const announcement='<nav class="site-announcement" aria-label="Updates and invitations"><span class="announcement-icon" aria-hidden="true">📢</span><div class="announcement-viewport"><div class="announcement-track"><a class="announcement-copy" href="about.html#updates" target="_blank" rel="noopener noreferrer">Discover new features in the Studio</a><a class="announcement-copy" href="feedback.html" target="_blank" rel="noopener noreferrer" tabindex="-1">Share your use case with us</a><a class="announcement-copy" href="feedback.html" target="_blank" rel="noopener noreferrer" tabindex="-1">Help us improve — share your feedback</a><a class="announcement-copy" href="about.html#updates" target="_blank" rel="noopener noreferrer" aria-hidden="true" tabindex="-1">Discover new features in the Studio</a></div></div></nav>';
  const mainNavigation='<nav class="site-nav" aria-label="Main navigation"><a href="documentation.html"'+(page==='documentation'?' aria-current="page"':'')+'><span class="site-nav-icon" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10.5h8"/></svg></span><span>Documentation</span></a></nav>';
  if(headerHost)headerHost.innerHTML='<header class="site-header">'+brand+announcement+mainNavigation+actions+'</header>';
  const announcementViewport=headerHost?.querySelector('.announcement-viewport');
  if(announcementViewport){
    const announcementElement=announcementViewport.closest('.site-announcement');
    let announcementExpired=false;
    const hideAnnouncement=()=>{if(announcementExpired&&!announcementElement.matches(':hover')&&!announcementElement.contains(document.activeElement))announcementElement.classList.add('is-finished');};
    window.setTimeout(()=>{announcementExpired=true;hideAnnouncement();},12000);
    announcementElement.addEventListener('mouseleave',hideAnnouncement);
    announcementElement.addEventListener('focusout',()=>queueMicrotask(hideAnnouncement));
    const items=[...announcementViewport.querySelectorAll('.announcement-copy:not([aria-hidden])')];
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>{for(const entry of entries)entry.target.tabIndex=entry.intersectionRatio>=.75?0:-1;},{root:announcementViewport,threshold:[.75]});
      items.forEach(item=>observer.observe(item));
    }else{
      announcementViewport.classList.add('no-observer');items.forEach(item=>item.tabIndex=0);
    }
  }
  if(actionTemplate)actionTemplate.remove();
  let feedbackDismissed=false;
  try{feedbackDismissed=sessionStorage.getItem('ddi-feedback-dismissed')==='1';}catch(error){}
  if(page!=='feedback'&&!feedbackDismissed){
    const widget=document.createElement('div');widget.className='floating-feedback';
    widget.innerHTML='<a class="site-feedback" href="feedback.html" target="_blank" rel="noopener noreferrer" aria-label="Share feedback (opens in a new tab)"><span class="site-feedback-icon" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-5.2A7.5 7.5 0 1 1 20 11.5Z"/><path d="M8 10h8M8 13h5"/></svg></span><span>Share feedback</span></a><button class="feedback-dismiss" type="button" aria-label="Dismiss feedback invitation">×</button>';
    document.body.append(widget);
    widget.querySelector('.feedback-dismiss').addEventListener('click',()=>{try{sessionStorage.setItem('ddi-feedback-dismissed','1');}catch(error){}widget.remove();});
  }
  const links=[
    ['about','about.html','About'],
    ['', 'https://ddialliance.org/','DDI reference'],
    ['', 'https://github.com/DDI-Metadata-Builder/ddi-metadata-builder.github.io','GitHub'],
    ['license','license.html','License'],
    ['feedback','feedback.html','Feedback']
  ];
  const navigation=links.map(([key,href,label])=>'<a href="'+href+'"'+(key===page?' aria-current="page"':'')+(key?'':' target="_blank" rel="noopener noreferrer"')+'>'+label+'</a>').join('');
  if(footerHost)footerHost.innerHTML='<footer class="site-footer"><div class="footer-inner"><div class="footer-top"><nav class="footer-links" aria-label="Project information">'+navigation+'</nav></div><div class="footer-bottom">© 2026 Xiaoyao Han · DDI-Codebook schema materials are licensed separately under CC BY 4.0.</div></div></footer>';
})();
