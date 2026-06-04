const COMPANY = {name:"Halliday Security System Ltd", phone:"0725589964", whatsapp:"254725589964", email:"kanyimaina1984@gmail.com"};
document.getElementById('year').textContent = new Date().getFullYear();
let currentQuote = '';
document.getElementById('quoteForm').addEventListener('submit', function(e){
  e.preventDefault();
  const d = id => document.getElementById(id).value.trim();
  const date = new Date().toLocaleDateString();
  currentQuote = `QUOTATION REQUEST - ${COMPANY.name}
Date: ${date}

Customer: ${d('customerName')}
Phone: ${d('customerPhone')}
Email: ${d('customerEmail') || 'N/A'}
Site Location: ${d('siteLocation') || 'N/A'}
Technician: ${d('technicianName') || 'To be assigned'}

Service Needed: ${d('serviceNeeded')}
Items / Description:
${d('items') || 'N/A'}

Estimated Amount: KSh ${d('amount') || 'To be confirmed'}

Prepared by ${COMPANY.name}
Telephone: ${COMPANY.phone}
Email: ${COMPANY.email}`;
  document.getElementById('quotationText').textContent = currentQuote;
  document.getElementById('sendWhatsApp').href = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(currentQuote)}`;
  document.getElementById('sendEmail').href = `mailto:${COMPANY.email}?subject=${encodeURIComponent('Customer Quotation Request')}&body=${encodeURIComponent(currentQuote)}`;
});
function copyQuote(){navigator.clipboard.writeText(currentQuote || document.getElementById('quotationText').textContent); alert('Quotation copied.');}
function printQuote(){const w=window.open('','_blank');w.document.write(`<pre style="font-family:Arial;white-space:pre-wrap">${(currentQuote||'No quotation generated yet.').replace(/[<>&]/g,m=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[m]))}</pre>`);w.print();}
const jobsKey='halliday_jobs';
function getJobs(){return JSON.parse(localStorage.getItem(jobsKey)||'[]')}
function saveJobs(jobs){localStorage.setItem(jobsKey,JSON.stringify(jobs));renderJobs()}
document.getElementById('jobForm').addEventListener('submit',e=>{e.preventDefault();const job={title:jobTitle.value,location:jobLocation.value,tech:jobTech.value||'Not assigned',status:jobStatus.value,notes:jobNotes.value,date:new Date().toLocaleString()};saveJobs([job,...getJobs()]);e.target.reset();});
function renderJobs(){const list=document.getElementById('jobsList');const jobs=getJobs();list.innerHTML=jobs.length?jobs.map((j,i)=>`<div class="job"><b>${j.title}</b><br>Location: ${j.location}<br>Technician: ${j.tech}<br>Status: ${j.status}<br><small>${j.date}</small><p>${j.notes||''}</p><button class="btn" onclick="deleteJob(${i})">Remove</button></div>`).join(''):'<p>No jobs added yet.</p>'}
function deleteJob(i){const jobs=getJobs();jobs.splice(i,1);saveJobs(jobs)}
renderJobs();
function toggleChat(){document.getElementById('chatBox').classList.toggle('hidden')}
document.getElementById('chatToggle').onclick=toggleChat;
function sendChat(){const input=document.getElementById('chatInput');if(!input.value.trim())return;chatBody.innerHTML+=`<p><b>You:</b> ${input.value}</p><p><b>Halliday:</b> Thank you. Please click WhatsApp for immediate response, or leave your phone number.</p>`;input.value='';chatBody.scrollTop=chatBody.scrollHeight;}
