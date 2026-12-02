'use strict';
const t=JSON.parse(document.getElementById('locale-data').textContent);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const images=['lake','quebec','coast'];
const tripDialog=$('#trip-dialog'),planDialog=$('#plan-dialog');
let lastFocus=null;let currentSeason=0;
function openDialog(dialog){lastFocus=document.activeElement;dialog.showModal();document.body.classList.add('modal-open');}
function closeDialog(dialog){dialog.close();}
$$('dialog').forEach(dialog=>{dialog.querySelector('.dialog-close').addEventListener('click',()=>closeDialog(dialog));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(dialog);}});dialog.addEventListener('close',()=>{if(!$$('dialog[open]').length)document.body.classList.remove('modal-open');if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});});});
const menu=$('.menu-button'),mobileNav=$('#mobile-nav');menu.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!expanded));mobileNav.hidden=expanded;});
$$('#mobile-nav a').forEach(a=>a.addEventListener('click',()=>{mobileNav.hidden=true;menu.setAttribute('aria-expanded','false');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mobileNav.hidden){mobileNav.hidden=true;menu.setAttribute('aria-expanded','false');menu.focus();}});
function openPlan(region,preferences={}){
  if(tripDialog.open)tripDialog.close();
  if(region!==undefined)$('#plan-region').value=String(region);
  if(preferences.activity)$('#plan-activity-'+preferences.activity).checked=true;
  if(preferences.guidance!==undefined)$('#plan-guidance').value=String(preferences.guidance);
  if(preferences.equipment!==undefined)$('#plan-equipment').value=String(preferences.equipment);
  $('#plan-form-wrap').hidden=false;
  $('#plan-summary').hidden=true;
  planDialog.setAttribute('aria-labelledby','plan-title');
  mobileNav.hidden=true;
  menu.setAttribute('aria-expanded','false');
  openDialog(planDialog);
  planDialog.scrollTop=0;
  if(preferences.focus)$(preferences.focus).focus();
}
$$('[data-plan]').forEach(b=>b.addEventListener('click',()=>openPlan()));
const servicePreferences={
  trekking:{activity:'trekking',focus:'#plan-activity-trekking'},
  climbing:{activity:'climbing',focus:'#plan-activity-climbing'},
  guided:{guidance:1,focus:'#plan-guidance'},
  'self-guided':{guidance:2,focus:'#plan-guidance'},
  equipment:{equipment:2,focus:'#plan-equipment'},
  custom:{focus:'#plan-region'}
};
$$('[data-service]').forEach(button=>button.addEventListener('click',()=>openPlan(undefined,servicePreferences[button.dataset.service])));
$$('[data-trip]').forEach(b=>b.addEventListener('click',()=>{const i=Number(b.dataset.trip),trip=t.trips[i];$('#trip-dialog-body').innerHTML=`<div class="dialog-photo"><img src="/assets/${images[i]}.jpg" alt="${trip.region}"></div><div class="dialog-copy"><div class="eyebrow">${trip.region}</div><h2 id="trip-dialog-title">${trip.title}</h2><p>${trip.description}</p><div class="dialog-meta"><div><small>${t.duration}</small><span>${trip.duration} ${t.days}</span></div><div><small>${t.period}</small><span>${trip.season}</span></div><div><small>${t.experience}</small><span>${trip.level}</span></div></div><h3 class="itinerary-title">${t.itinerary}</h3><ol class="itinerary">${trip.stops.map(([title,desc])=>`<li><strong>${title}</strong><p>${desc}</p></li>`).join('')}</ol><p class="itinerary-note">${t.itineraryNote}</p><button class="button" id="personalize-trip">${t.planThis}</button></div>`;$('#personalize-trip').addEventListener('click',()=>openPlan(i+1));openDialog(tripDialog);}));
const tripTraits=[{region:1,style:1,seasons:[1,2]},{region:2,style:2,seasons:[2]},{region:3,style:2,seasons:[1,2,3]}];
function filterTrips(reset=false){if(reset)$('#finder').reset();const region=Number($('#filter-0').value),style=Number($('#filter-1').value),season=Number($('#filter-2').value);let total=0;$$('[data-trip-card]').forEach((card,i)=>{const a=tripTraits[i],match=(!region||a.region===region)&&(!style||a.style===style)&&(!season||a.seasons.includes(season));card.hidden=!match;if(match)total++;});$('.no-results').hidden=total>0;const active=region||style||season;const status=$('.journey-filter-status');status.hidden=!active;if(active){status.innerHTML=`<span>${total} ${t.results}</span><button class="underlined">${t.reset}</button>`;status.querySelector('button').addEventListener('click',()=>filterTrips(true));}$('#journeys').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
$('#finder').addEventListener('submit',e=>{e.preventDefault();filterTrips();});$('.reset-filters').addEventListener('click',()=>filterTrips(true));
function setSeason(i,focus=false){currentSeason=i;$$('[data-season]').forEach((b,n)=>{b.setAttribute('aria-selected',String(n===i));b.tabIndex=n===i?0:-1;if(focus&&n===i)b.focus();});$('#season-text').textContent=t.seasonTexts[i];$('#season-image').src=`/assets/${images[i]}.jpg`;$('#season-image').alt=t.seasonTabs[i];$('#season-months').textContent=t.seasonMonths[i];$('#season-panel').setAttribute('aria-labelledby','season-tab-'+i);}
$$('[data-season]').forEach((b,i)=>{b.addEventListener('click',()=>setSeason(i));b.addEventListener('keydown',e=>{let next=i;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(i+1)%3;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(i+2)%3;else if(e.key==='Home')next=0;else if(e.key==='End')next=2;else return;e.preventDefault();setSeason(next,true);});});
$('#season-plan').addEventListener('click',()=>{$('#plan-season').value=String([1,2,3][currentSeason]);openPlan(currentSeason+1);});
$('#plan-form').addEventListener('submit',e=>{
  e.preventDefault();
  const activities=t.planServices.activities.filter(activity=>$('#plan-activity-'+activity.id).checked).map(activity=>activity.label);
  const entries=[
    [t.planLabels[0],t.regions[Number($('#plan-region').value)]],
    [t.planLabels[1],t.seasons[Number($('#plan-season').value)]],
    [t.planServices.activitiesLabel,activities.join(', ')||t.planServices.undecided],
    [t.planServices.guidanceLabel,t.planServices.guidanceOptions[Number($('#plan-guidance').value)]],
    [t.planServices.equipmentLabel,t.planServices.equipmentOptions[Number($('#plan-equipment').value)]],
    [t.planLabels[2],t.rhythms[Number($('#plan-rhythm').value)]],
    [t.planLabels[3],$('#plan-notes').value.trim()]
  ];
  $('#summary-values').replaceChildren(...entries.filter(([,value])=>value).flatMap(([label,value])=>{
    const term=document.createElement('dt'),description=document.createElement('dd');
    term.textContent=label;
    description.textContent=value;
    return [term,description];
  }));
  $('#plan-form-wrap').hidden=true;
  $('#plan-summary').hidden=false;
  planDialog.setAttribute('aria-labelledby','summary-title');
  planDialog.scrollTop=0;
  $('#summary-title').focus();
});
$('#edit-plan').addEventListener('click',()=>{$('#plan-form-wrap').hidden=false;$('#plan-summary').hidden=true;planDialog.setAttribute('aria-labelledby','plan-title');$('#plan-region').focus();});$('#finish-plan').addEventListener('click',()=>closeDialog(planDialog));$('.credits').addEventListener('click',()=>openDialog($('#credits-dialog')));
