/* Anonymous aggregate product analytics. No visitor IDs, contact data or financial inputs. */
(function(){
 'use strict';
 if(!['gaxsuite.com','www.gaxsuite.com'].includes(location.hostname))return;
 const params=new URLSearchParams(location.search);
 const pick=(value,values,fallback='other')=>values.includes(value)?value:fallback;
 let ref='';try{ref=new URL(document.referrer).hostname}catch{}
 const inferred=!ref?'direct':/(^|\.)linkedin\.com$/.test(ref)?'linkedin':/(^|\.)instagram\.com$/.test(ref)?'instagram':/(^|\.)facebook\.com$/.test(ref)?'facebook':'unknown';
 const attribution={
  source:pick(params.get('utm_source')||inferred,['linkedin','instagram','facebook','whatsapp','direct','unknown']),
  medium:pick(params.get('utm_medium')||'',['post','story','estado','perfil',''],''),
  campaign:pick(params.get('utm_campaign')||'',['gax_2semanas','gax_presentacion',''],''),
  content:pick(params.get('utm_content')||'',['ahorro','plazos','metas','experiencia',''],''),
  traffic:params.get('gax_test')==='1'?'test':'live'
 };
 window.gaxAttribution=Object.freeze(attribution);
 const seen=new Set();
 const allowed=new Set(['page_view','engaged_visit','meeting_intent','diagnostic_started','question_completed','diagnostic_completed','capacity_used','time_used','goals_used','meeting_opened','form_edit_started','form_submit_attempt','form_validation_blocked','form_send_failed','form_client_confirmed','whatsapp_clicked','email_fallback_clicked']);
 function track(event,label='',once=true){
  if(!allowed.has(event))return;
  const key=event+':'+label;if(once&&seen.has(key))return;if(once)seen.add(key);
  if(!['page_view','engaged_visit','meeting_intent'].includes(event))track('engaged_visit');
  if(event==='meeting_opened')track('meeting_intent');
  try{fetch('/api/gax-event',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event,label,attribution}),keepalive:true,credentials:'same-origin'}).catch(()=>{})}catch{}
 }
 track('page_view');
 const sourceLabel=el=>['diagnostic','capacity','goals'].includes(el?.dataset?.consultContext)?el.dataset.consultContext:el?.id==='navBtnMeeting'?'nav':el?.id==='mobileMeetingButton'?'floating':el?.id==='tCloseBtn'?'closing':el?.closest('#methodModal')?'method':'other';
 document.addEventListener('click',event=>{
  const target=event.target;if(!(target instanceof Element))return;
  const opener=target.closest('[data-open-modal]');if(opener)track('meeting_opened',sourceLabel(opener));
  const wa=target.closest('a[href^="https://wa.me/"]');if(wa)track('whatsapp_clicked',wa.closest('#modal')?'contact':'advisor');
  if(target.closest('.gax-email-fallback'))track('email_fallback_clicked');
  if(target.closest('#question .answer'))track('diagnostic_started');
  if(target.closest('#nextQuestion')){
   if(document.getElementById('nextQuestion')?.disabled)return;
   const match=(document.getElementById('progressText')?.textContent||'').match(/\d+/),n=match?Number(match[0]):0;
   if(n>=1&&n<=4){track('question_completed',String(n));if(n===4)track('diagnostic_completed')}
  }
  if(target.closest('#goalChoices .goal-chip'))track('goals_used');
 },true);
 document.addEventListener('input',event=>{
  const target=event.target;if(!(target instanceof Element))return;
  if(target.matches('#income,#fixed,#variable'))track('capacity_used');
  if(target.matches('#compareMonthly,#yearsA,#yearsB'))track('time_used');
  if(target.closest('#goalConfigs'))track('goals_used');
  if(target.closest('#contactForm')&&!target.matches('[name=website]'))track('form_edit_started');
 },true);
 document.addEventListener('submit',event=>{if(event.target?.id==='contactForm')track('form_submit_attempt','',false)},true);
 document.addEventListener('invalid',event=>{
  const el=event.target;if(!(el instanceof Element)||!el.closest('#contactForm'))return;
  const field=el.id==='contactConsent'?'consent':pick(el.name,['name','email','phone']);
  track('form_validation_blocked',field);
 },true);
 document.addEventListener('gax:contact-result',event=>{
  const detail=event.detail||{};
  if(detail.status==='success')track('form_client_confirmed','',false);
  else if(detail.status==='error')track('form_send_failed',pick(detail.reason,['validation','rate_limit','service','server','network','timeout','outcome_unknown']),false);
 });
})();
