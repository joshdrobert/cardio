function update(){
$('kind').textContent=picker[active].querySelector('small').textContent
if(active!==0)return
document.querySelectorAll('.field').forEach((row,i)=>{
let cell=row.querySelector('.points')
if(!cell){cell=document.createElement('span');cell.className='points';row.append(cell)}
const n=Number(raw(i))*(i===4?2:1)
cell.textContent=raw(i)===''?'—':n+' pt'+(n===1?'':'s')
cell.dataset.positive=n>0
})
}
function refresh(){ $('fields').inert=demo;document.body.dataset.tool=active;update() }
new MutationObserver(refresh).observe($('fields'),{childList:true})
new MutationObserver(refresh).observe($('status'),{childList:true})
refresh()
