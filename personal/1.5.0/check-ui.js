// Run as a test-only script after the offline page initializes.
const verify=(pass,label)=>{if(!pass)throw Error(label)};
const press=(id)=>document.getElementById(id).click();
for (const lng of ['pl','ru','en']) {
  $('lang').value=lng;
  $('lang').dispatchEvent(new Event('change'));
  press('quote');press('reset');
  verify($('title').textContent.includes('10%')&&$('hero').classList.contains('less'),'initial');
  $('presets').firstElementChild.click();
  verify($('disc').value==='9'&&$('dp').value==='34'&&!$('hero').classList.contains('less'),'offer');
  $('presets').children[1].click();
  verify($('hero').classList.contains('less'),'late');
  $('presets').firstElementChild.click();
  verify($('dp').value==='66','late advance');
  $('presets').lastElementChild.click();
  verify(mode==='team','team');
  $('hours').value='9';
  $('hours').dispatchEvent(new Event('input'));
  verify($('delta').textContent.replace(/\D/g,'')==='12960','hours');
  $('presets').firstElementChild.click();
  verify($('hero').classList.contains('less')&&$('rows').textContent.includes('9 h'),'synchronized cost');
  press('beauty');press('reset');
  verify($('delta').textContent.includes('+220'),'salon');
  $('presets').firstElementChild.click();
  verify($('delta').textContent.includes('−60'),'organic visits');
  press('rest');press('reset');
  verify($('delta').textContent.includes('−200'),'campaign');
  $('presets').firstElementChild.click();
  verify($('pay').value==='104'&&$('delta').textContent.includes('+60'),'break-even');
  for(const tab of ['quote','team','beauty','rest']){
    press(tab);press('reset');
    $('math').open=true;
    verify(!/NaN|undefined|Infinity/.test(document.body.innerText),'numeric outputs');
    verify(document.documentElement.scrollWidth <= document.documentElement.clientWidth+1,'width '+tab+' '+lng);
  }
}
document.body.dataset.result='passed';
