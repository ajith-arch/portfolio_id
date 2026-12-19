const items=[
['Employee dashboard','Find the next activity and see how it fits into the wider learning path.','home'],
['Course overview','Review the objectives and see what counts as a successful submission.','firefly'],
['Prompt engineering','Compare two photographs and translate the creative brief into a prompt.','lesson'],
['Responsible AI scenario','Decide how to handle a confidential client brief under time pressure.','scenario'],
['Feedback and remediation','See the consequences of an unsafe decision and try a safer approach.','scenario?feedback'],
['Guided simulation','Choose a 16:9 format, generate a sample preview and check the composition.','generate'],
['Performance assessment','Inspect the campaign asset, prompt, revision and weighted rubric.','project'],
['Workflow job aid','Use a four-part prompt framework and a checklist before sharing work.','guide']]
const $=s=>document.querySelector(s),dialog=$('dialog')
const extra=[['My Learning','index'],['Prompt practice','lesson'],['Web guide','guide'],['Resources','home']]
document.querySelectorAll('[data-shot]').forEach(el=>el.onclick=()=>show(+el.dataset.shot-1))
let current=0
function show(i){
 current=(i+12)%12
 const [title,desc,path]=items[current]||[extra[current-8][0],extra[current-8][0],extra[current-8][1]]
 $('#name').textContent=String(current+1).padStart(2,'0')+' / '+title
 $('#live').href='../'+path.replace('scenario?feedback','scenario.html?feedback')+(path.includes('?')?'':'.html')
 $('#original').href=$('#scroll img').src='images/'+(current+1)+'.png'
 $('#scroll img').alt=desc
 if(!dialog.open)dialog.showModal()
 $('#scroll').scrollTop=0
}
items.forEach(([title,desc],i)=>{
 const card=document.createElement('button')
 card.innerHTML='<div class="thumb"><img src="images/'+(i+1)+'.webp" alt=""></div><h3><em>0'+(i+1)+'</em>'+title+'<span>↗</span></h3><p>'+desc+'</p>'
 card.onclick=()=>show(i)
 $('#grid').append(card)
})
$('dialog button').onclick=()=>dialog.close()
$('#prev').onclick=()=>show(current-1)
$('#next').onclick=()=>show(current+1)
dialog.onkeydown=e=>{if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)}
