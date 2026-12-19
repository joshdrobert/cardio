'use strict';
const $=id=>document.getElementById(id)
const picker=[...document.querySelectorAll('.picker a')]
let current, last, demo=false, transfer,active,version=0
const rounds=(n,d=3)=>n===0?'0':Math.abs(n)<.001?Number(n.toPrecision(3)).toString():Number(n.toFixed(d)).toString()
const choices=(name,i)=>name==='CHA₂DS₂-VA'&&i===2?['Under 65','65–74','75 or older']:name==='Duke treadmill score'&&i===2?['None','Nonlimiting','Exercise-limiting']:null
function field([label,min,max,example],i){
 const k='v'+i,opt=current.options?.[i]??choices(current.name,i)
 const unit=label.match(/ \(([^()]+)\)$/)?.[1]||''
 const title=current.options?.[i]?label.split(' (')[0]:opt?(current.name==='CHA₂DS₂-VA'?'Age (years)':'Angina during exercise'):label.replace(/ \([^()]+\)$/,'')
 if(unit==='yes/no')return '<div class="field" role="group" aria-labelledby="label'+i+'"><span id="label'+i+'">'+title+'</span><div class="switch">'+['No','Yes'].map((x,j)=>'<label><input type="radio" name="'+k+'" value="'+j+'">'+x+'</label>').join('')+'</div></div>'
 if(opt)return '<label class="field">'+title+'<span class="control"><select id="'+k+'"><option value="">Choose</option>'+opt.map((x,j)=>'<option value="'+(j+min)+'">'+x+'</option>').join('')+'</select></span></label>'
 const integer=unit==='integer'
 return '<label class="field">'+title+'<span class="control"><input id="'+k+'" type="text" autocomplete="off" inputmode="'+(integer?'numeric':min<0?'text':'decimal')+'" placeholder="'+(integer||unit==='fraction'?min+'–'+max:'Enter value')+'" maxlength="18"><span class="unit">'+(integer?'':unit)+'</span></span></label>'
}
function raw(i){return $('v'+i)?.value??document.querySelector('[name=v'+i+']:checked')?.value??''}
function set(i,v){if($('v'+i))$('v'+i).value=v;else document.querySelectorAll('[name=v'+i+']').forEach(e=>e.checked=String(v)===e.value)}
function cross(name,[a,b,c,d,e,f]){if(name==='Pulmonary artery pulsatility index'&&(a<=b))return 'Systolic PA pressure must exceed diastolic PA pressure.';if(name==='Pulmonary vascular resistance'&&(b>a))return 'Verify pressures. Wedge pressure exceeds mean PA pressure.';if(name==='Systemic vascular resistance'&&(b>a))return 'Verify pressures. Right atrial pressure exceeds MAP.';if(name==='Fractional shortening'&&(b>a))return 'Systolic diameter cannot exceed diastolic diameter.';
 if(name==='Left ventricular ejection fraction'&&b>a)return 'End-systolic volume cannot exceed end-diastolic volume.'
 return ''
}
function calculate(){
 version++;$('manualCopy')?.remove();$('insight')?.remove();$('fields').inert=demo;if($('quick'))$('quick').inert=demo;$('breakdown').replaceChildren();$('mode').hidden=!demo;$('clear').textContent=demo?'Start blank':'Clear';last=null;transfer=null;$('copy').disabled=true;$('copy').textContent='Copy result';$('pair').hidden=true;$('value').textContent='';$('summary').textContent=''
 const nums=[];let error='',missing=0
 current.fields.forEach(([label,min,max],i)=>{
  const rawValue=raw(i).trim().replace('−','-'),x=Number(rawValue)
  const invalid=rawValue!==''&&(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(rawValue)||!Number.isFinite(x)||x<min||x>max||(label.endsWith('(integer)')&&!Number.isInteger(x)))
  $('v'+i)?.setAttribute('aria-invalid',String(invalid))
  if(invalid&&!error)error=label.replace(' (integer)','')+' requires '+(label.endsWith('(integer)')?'a whole number':'a value')+' from '+min+' to '+max+'.'
  if(rawValue==='')missing++
  nums.push(x)
 })
 if(!missing&&!error)error=cross(current.name,nums)
 $('status').textContent=error?'Check measurements':demo?'Example result':missing?'Measurements':'Result'
 if(error||missing){$('summary').textContent=error||('Complete '+missing+' more '+(missing===1?'field':'fields')+' to calculate.');return}
 const result=functions[active](...nums)
 if(!Number.isFinite(result)){$('summary').textContent='Check the values and units.';return}
 explain(nums,result);last=rounds(result)+' '+current.unit
 $('value').textContent=rounds(result);$('summary').textContent=' '+current.unit
 $('copy').disabled=false;measurementCheck(nums,result)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('value').animate([{opacity:.6,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:180})
 const pair=(id,values,text)=>{transfer={id,values,demo};$('pair').hidden=false;$('pair').textContent=text+' →'}
}
function show(idx,carry){
 active=idx;current=models[idx];demo=carry?.demo??false;const m=current
 picker.forEach((e,i)=>i===idx?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'))
 document.title=m.name+' · Cardia Folio'
 $('title').textContent=m.name;$('purpose').textContent=m.purpose;$('hint').textContent=m.limit
 $('fields').innerHTML=m.fields.map(field).join('')
 $('equation').textContent=m.formula
 $('paper').href=m.url;$('paper').textContent=(m.title.length>145?(m.title.slice(0,140).split(' ').slice(0,-1).join(' ')+'…'):m.title)+' ↗';$('paper').title=m.title;$('ref').textContent=m.cite;$('loc').textContent=m.locator
 if(carry?.demo)m.fields.forEach((f,i)=>set(i,f[3]));if(carry)carry.values.forEach((v,i)=>{if(v!==null)set(i,v)})
 calculate()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('work').animate([{opacity:.98,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:240})
}
function route(){
 const id=Number(document.body.dataset.page)
 const carry=transfer?.id===id&&transfer?.selected?transfer:null;show(id,carry)
}
$('pair').onclick=()=>{if(transfer){transfer.selected=true;location.hash=models[transfer.id].slug}}
$('example').onclick=()=>{current.fields.forEach((f,i)=>set(i,f[3]));demo=true;calculate()}
$('clear').onclick=()=>{show(active);$('fields').querySelector('input,select')?.focus({preventScroll:true})}
$('fields').oninput=()=>{calculate()}
$('copy').onclick=async()=>{
 if(last===null)return
 const v=version,text=(demo?'Example · ':'')+current.name+' — '+last+'\n'+current.fields.map(([l],i)=>l+' '+(l.includes('yes/no')?(raw(i)==='1'?'Yes':'No'):$('v'+i)?.selectedOptions?.[0]?.textContent??raw(i))).join(' · ')+'\n'+current.url
 try{await navigator.clipboard.writeText(text);if(v===version)$('copy').textContent='Copied'}catch{if(v===version){$('manualCopy')?.remove();const note=document.createElement('textarea');note.id='manualCopy';note.readOnly=true;note.setAttribute('aria-label','Result with measurements and source');note.value=text;$('fields').before(note);note.focus();note.select();$('copy').textContent='Select and copy'}}
}
addEventListener('hashchange',()=>{route();$('title').focus({preventScroll:true});if(innerWidth<761)$('work').scrollIntoView({block:'start'})})
addEventListener('pageshow',e=>{if(e.persisted)show(active)})
route()

function explain([a,b,c,d,e,f,g,h],r){
 const box=$('breakdown'),fmt=x=>rounds(x,3)
 const facts=(...pairs)=>pairs.map(([l,v])=>'<div class="fact"><span>'+l+'</span><b>'+v+'</b></div>').join('')
 const segments=(arr,lab)=>'<div class="meter" aria-label="'+lab+'">'+arr.map(x=>'<i style="flex:'+x+'"></i>').join('')+'</div>'
 const split=(values,labels)=>segments(values,'Relative contributions')+facts(...values.map((v,i)=>[labels[i],fmt(v)]))
 const rule=(x,y,xlab,ylab,unit='mm')=>{
  const w=240/Math.max(x,y,1)
  return '<div class="rule">'+[[x,xlab],[y,ylab]].map(([z,l])=>'<div><div>'+l+' <b>'+fmt(z)+' '+unit+'</b></div><svg viewBox="0 0 252 15" aria-hidden="true"><path d="M4 8H248" stroke="currentColor" opacity=".15"/><path d="M4 2V14M4 8H'+(4+z*w)+'m0 -6v12" stroke="currentColor" stroke-width="2.5"/></svg></div>').join('')+'</div>'
 }
 const ring=(n,label)=>{
   const size=226.195
   return '<div class="dial"><svg viewBox="0 0 86 86" aria-hidden="true"><circle cx="43" cy="43" r="36" fill="none" stroke="currentColor" opacity=".12" stroke-width="8"/><circle cx="43" cy="43" r="36" fill="none" stroke="currentColor" transform="rotate(-90 43 43)" stroke-dasharray="'+size+'" stroke-dashoffset="'+(size*(1-n/100))+'" stroke-width="8" class="dialline"/></svg><div><b>'+fmt(n)+'%</b><br>'+label+'</div></div>'
 }
 const marks=n=>'<div class="marks">'+Array.from({length:n},(_,i)=>'<span class="'+(i<r?'on':'')+'">'+(i+1)+'</span>').join('')+'</div>'
 let body=''
 switch(current.name){case 'Cardiac index':body=facts(['Absolute flow',fmt(a)+' L/min'],['Indexed to',fmt(b)+' m²']);break;case 'Cardiac power output':body=facts(['Pressure × flow',fmt(a*b)],['Conversion divisor',451]);break;case 'Pulmonary artery pulsatility index':body=facts(['PA pulse pressure',fmt(a-b)+' mmHg'],['RAP',fmt(c)+' mmHg']);break;case 'Pulmonary vascular resistance':body=facts(['Transpulmonary gradient',fmt(a-b)+' mmHg'],['Resistance',fmt(r*80)+' dyn·s/cm⁵']);break;case 'Systemic vascular resistance':body=facts(['Pressure gradient',fmt(a-b)+' mmHg'],['Unscaled resistance',fmt(r/80)+' Wood units']);break;case 'RV systolic pressure':body=facts(['RV to RA gradient',fmt(4*a*a)+' mmHg'],['Added RAP',fmt(b)+' mmHg']);break;case 'LV mass':body=facts(['Outer diameter',fmt(a+b+c)+' cm'],['Cube difference',fmt((a+b+c)**3-a**3)+' cm³']);break;case 'Relative wall thickness':body=facts(['Twice posterior wall',fmt(2*b)+' cm'],['Cavity diameter',fmt(a)+' cm']);break;case 'Fractional shortening':body=facts(['Diameter change',fmt(a-b)+' cm'],['Residual diameter',fmt(100*b/a)+'%']);break;case 'Doppler stroke volume':body=facts(['LVOT area',fmt(Math.PI*a*a/4)+' cm²'],['Distance',fmt(b)+' cm']);break;case 'Fridericia QTc':body=facts(['RR interval',fmt(b/1000)+' s'],['Correction divisor',fmt(Math.cbrt(b/1000))]);break;case 'Cardiac output':body=facts(['Volume per minute',fmt(a*b)+' mL'],['Cycle length',fmt(60/b)+' s']);break;
 case 'CHA₂DS₂-VA':body=marks(8)+facts(['Age points',c],['Stroke / TIA / embolism',2*e],['Other points',a+b+d+f]);break
 case 'Duke treadmill score':body=facts(['Exercise time',fmt(a)],['ST deduction','−'+fmt(5*b)],['Angina deduction','−'+4*c]);break
 case 'Aortic valve area':body=facts(['LVOT cross-section',fmt(.785*a*a)+' cm²'],['VTI ratio',fmt(b/c)]);break
 case 'Left ventricular ejection fraction':body=ring(r,'Volume ejected')+facts(['Stroke volume',fmt(a-b)+' mL']);break
 }
 box.innerHTML=body
}

$('motion').onclick=()=>{const stopped=document.body.classList.toggle('paused');$('motion').textContent=stopped?'Resume motion':'Pause motion';$('motion').setAttribute('aria-pressed',String(stopped))}
function reflectInputs(){
 const invalid=Array.from(document.querySelectorAll('#fields [aria-invalid="true"]'))
 document.querySelectorAll('.inlineIssue').forEach(e=>e.remove())
 for(const node of invalid){
  const issue=document.createElement('span')
  issue.className='inlineIssue'
  issue.textContent=$('summary').textContent
  const row=node.closest('.field')
  if(row&&node===invalid[0])row.append(issue)
 }
}
new MutationObserver(reflectInputs).observe($('summary'),{childList:true})


function measurementCheck([a,b,c]){
 if(!['aortic-valve-area','doppler-stroke-volume'].includes(current.slug))return
 const rows=[-1,0,1].map(step=>{
  const diameter=a+step/10
  if(diameter<current.fields[0][1]||diameter>current.fields[0][2])return ''
  const x=functions[active](diameter,b,c)
  return '<div><span>'+['−1 mm','Entered','+1 mm'][step+1]+'</span><b>'+rounds(x)+' '+current.unit+'</b></div>'
 }).join('')
 $('breakdown').insertAdjacentHTML('afterend','<section class="insight" id="insight"><strong>LVOT caliper sensitivity</strong><p>Simulated shifts in diameter with Doppler values held fixed.</p>'+rows+'<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8115410/" target="_blank" rel="noopener">BSE measurement guidance ↗</a></section>')
}
