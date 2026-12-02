const services = {
  consulta:{name:"Consulta inicial",price:180,mode:"ambos",icon:"✳",description:"Um primeiro encontro para olhar sua alimentação de forma ampla, sem julgamentos. Vamos conversar sobre sua história, rotina, preferências, saúde e objetivos.",includes:["Anamnese e escuta individualizada","Avaliação da rotina alimentar","Definição conjunta de objetivos iniciais","Orientações práticas para começar"]},
  retorno:{name:"Consulta de retorno",price:120,mode:"ambos",icon:"↗",description:"Um espaço para avaliar como foi colocar as estratégias em prática, reconhecer avanços e adaptar o que não funcionou.",includes:["Revisão das metas combinadas","Ajustes no planejamento alimentar","Resolução de dúvidas","Próximos passos do acompanhamento"]},
  trimestre:{name:"Ritmo de 3 meses",price:480,mode:"online",icon:"⌁",description:"Um ciclo de acompanhamento para construir mudanças com tempo, consistência e flexibilidade. O pacote reúne quatro encontros ao longo de três meses.",includes:["1 consulta inicial","3 consultas de retorno","Ajustes progressivos entre encontros","Acompanhamento estruturado por 3 meses"]},
  esportiva:{name:"Nutrição esportiva",price:200,mode:"ambos",icon:"↟",description:"Atendimento voltado a quem pratica atividade física e quer alinhar alimentação, treino, recuperação e desempenho de maneira individualizada.",includes:["Investigação da rotina de treinos","Estratégias de pré e pós-treino","Orientações de hidratação","Planejamento compatível com seus objetivos"]},
  bioimpedancia:{name:"Avaliação corporal",price:70,mode:"presencial",icon:"◎",description:"Avaliação por bioimpedância utilizada como dado complementar. Os resultados são contextualizados e nunca tratados como definição isolada da sua saúde.",includes:["Realização presencial da avaliação","Leitura orientativa dos indicadores","Contextualização junto à sua rotina","Registro para comparação futura, quando indicado"]}
};
const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];
const money = value => value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
let cart = [];
let selectedTime = "";
let currentModalId = "";
let currentDate = "";

const menuToggle = $("#menu-toggle");
const mainNav = $("#main-nav");
menuToggle.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"×":"☰";});
$$(".main-nav a").forEach(link=>link.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";}));

$$(".filter-btn").forEach(button=>button.addEventListener("click",()=>{
  $$(".filter-btn").forEach(b=>b.classList.remove("active"));button.classList.add("active");
  const filter=button.dataset.filter;
  $$(".service-card[data-id]").forEach(card=>{const mode=card.dataset.mode;card.hidden=filter!=="todos"&&mode!=="ambos"&&mode!==filter;});
}));

function openServiceModal(id){
  const item=services[id];if(!item)return;currentModalId=id;
  $("#modal-icon").textContent=item.icon;$("#modal-title").textContent=item.name;
  $("#modal-description").textContent=item.description;$("#modal-price").textContent=money(item.price);
  $("#modal-includes").innerHTML=item.includes.map(text=>`<li>${text}</li>`).join("");
  $("#service-modal").classList.add("open");$("#service-modal").setAttribute("aria-hidden","false");
}
function closeServiceModal(){$("#service-modal").classList.remove("open");$("#service-modal").setAttribute("aria-hidden","true");}
$$(".details-btn").forEach(button=>button.addEventListener("click",()=>openServiceModal(button.dataset.id)));
$("#modal-close").addEventListener("click",closeServiceModal);
$("#service-modal").addEventListener("click",event=>{if(event.target.id==="service-modal")closeServiceModal();});
$("#modal-add").addEventListener("click",()=>{closeServiceModal();$("#booking-service").value=currentModalId;$("#agenda").scrollIntoView({behavior:"smooth"});$("#booking-feedback").textContent="Atendimento selecionado. Escolha a modalidade, a data e o horário.";});

const timeOptions=["08:30","09:30","10:30","11:30","14:00","15:00","16:00","17:00"];
const occupiedByDay={1:["09:30","15:00"],2:["08:30","11:30"],3:["10:30","16:00"],4:["09:30","14:00"],5:["11:30","17:00"],6:["08:30","15:00"],0:["10:30","14:00"]};
const dateInput=$("#booking-date");
const today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
const minDate=today.toISOString().split("T")[0];dateInput.min=minDate;
function renderTimes(){
  const date=dateInput.value;const serviceId=$("#booking-service").value;
  selectedTime="";$("#selected-slot").textContent="Nenhum horário selecionado.";
  if(!date||!serviceId){$("#time-slots").innerHTML='<p class="empty-slots">Escolha um atendimento e uma data para ver os horários.</p>';return;}
  const weekday=new Date(`${date}T12:00:00`).getDay();
  const occupied=occupiedByDay[weekday]||[];
  $("#time-slots").innerHTML="";
  timeOptions.forEach(time=>{
    const button=document.createElement("button");button.type="button";button.className="time-slot";button.textContent=time;
    const alreadyBooked=occupied.includes(time);
    button.disabled=alreadyBooked;
    if(alreadyBooked){button.title="Horário já ocupado";}
    button.addEventListener("click",()=>{
      $$(".time-slot").forEach(slot=>slot.classList.remove("selected"));button.classList.add("selected");
      selectedTime=time;$("#selected-slot").textContent=`Selecionado: ${formatDate(date)} às ${time}.`;
    });
    $("#time-slots").appendChild(button);
  });
}
function formatDate(date){return new Date(`${date}T12:00:00`).toLocaleDateString("pt-BR",{day:"2-digit",month:"long",year:"numeric"});}
$("#booking-service").addEventListener("change",()=>{
  const id=$("#booking-service").value;
  if(id && services[id].mode!=="ambos") $("#booking-mode").value=services[id].mode;
  $("#booking-feedback").textContent="";
  renderTimes();
});
dateInput.addEventListener("change",renderTimes);
$("#booking-mode").addEventListener("change",()=>{
  const id=$("#booking-service").value;if(!id)return;
  const mode=$("#booking-mode").value;const available=services[id].mode;
  if(available!=="ambos"&&available!==mode){$("#booking-feedback").textContent=`Este atendimento está disponível somente na modalidade ${available==="online"?"online":"presencial"}.`;$("#booking-mode").value=available;}
  else $("#booking-feedback").textContent="";
});
$("#add-to-summary").addEventListener("click",()=>{
  const id=$("#booking-service").value;const mode=$("#booking-mode").value;const date=dateInput.value;
  if(!id){$("#booking-feedback").textContent="Selecione um atendimento antes de continuar.";return;}
  if(services[id].mode!=="ambos"&&services[id].mode!==mode){$("#booking-feedback").textContent=`Este atendimento é somente ${services[id].mode}.`;return;}
  if(!date||!selectedTime){$("#booking-feedback").textContent="Escolha uma data e um horário disponível.";return;}
  if(date<minDate){$("#booking-feedback").textContent="Escolha uma data a partir de hoje.";return;}
  cart.push({id,mode,date,time:selectedTime,quantity:1});renderCart();
  $("#booking-feedback").textContent="Adicionado ao resumo! Você pode ajustar ou remover o item abaixo.";
  $("#agendamento").scrollIntoView({behavior:"smooth"});
});

function renderCart(){
  const container=$("#summary-items");container.innerHTML="";
  if(!cart.length){container.innerHTML='<div class="empty-summary">Seu resumo está vazio.<br><span>Escolha um atendimento na agenda.</span></div>';}
  cart.forEach((item,index)=>{
    const service=services[item.id];const row=document.createElement("div");row.className="summary-item";
    row.innerHTML=`<div><strong>${service.name}</strong><small>${item.mode==="online"?"Online":"Presencial"} • ${formatDate(item.date)} às ${item.time}</small></div><div class="item-controls"><button type="button" data-action="minus" aria-label="Diminuir quantidade">−</button><b>${item.quantity}</b><button type="button" data-action="plus" aria-label="Aumentar quantidade">+</button><button type="button" class="remove-item" data-action="remove" aria-label="Remover item">×</button></div><div class="item-price">${money(service.price*item.quantity)}</div>`;
    row.querySelectorAll("button").forEach(button=>button.addEventListener("click",()=>{
      const action=button.dataset.action;
      if(action==="plus")item.quantity++;
      if(action==="minus")item.quantity=Math.max(1,item.quantity-1);
      if(action==="remove")cart.splice(index,1);
      renderCart();
    }));
    container.appendChild(row);
  });
  const total=cart.reduce((sum,item)=>sum+services[item.id].price*item.quantity,0);
  $("#summary-total").textContent=money(total);$("#item-count").textContent=`${cart.length} ${cart.length===1?"item":"itens"}`;
  updateInstallment();
}
function getTotal(){return cart.reduce((sum,item)=>sum+services[item.id].price*item.quantity,0);}
function updateInstallment(){
  const count=Number($("#installments").value)||1;const total=getTotal();
  $("#installment-value").textContent=total?`${count}x de ${money(total/count)}`:"";
}
$$('input[name="payment"]').forEach(radio=>radio.addEventListener("change",()=>{
  const credit=$('input[name="payment"]:checked').value==="credit";
  $("#installment-wrap").classList.toggle("hidden",!credit);
  const labels={pix:"PIX selecionado: a simulação considera pagamento à vista.",debit:"Cartão de débito selecionado: pagamento à vista.",credit:"Cartão de crédito selecionado: escolha a quantidade de parcelas sem juros."};
  $("#payment-note").textContent=labels[$('input[name="payment"]:checked').value];updateInstallment();
}));
$("#installments").addEventListener("change",updateInstallment);

$("#patient-cpf").addEventListener("input",event=>{
  let value=event.target.value.replace(/\D/g,"").slice(0,11);
  value=value.replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d{1,2})$/,"$1-$2");
  event.target.value=value;
});
$("#patient-whatsapp").addEventListener("input",event=>{
  let value=event.target.value.replace(/\D/g,"").slice(0,11);
  if(value.length>10)value=value.replace(/^(\d{2})(\d{5})(\d{0,4}).*/,"($1) $2-$3");
  else if(value.length>6)value=value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/,"($1) $2-$3");
  else if(value.length>2)value=value.replace(/^(\d{2})(\d{0,5})/,"($1) $2");
  event.target.value=value;
});

$("#patient-form").addEventListener("submit",event=>{
  event.preventDefault();$("#form-feedback").textContent="";
  if(!cart.length){$("#form-feedback").textContent="Adicione pelo menos um atendimento ao resumo.";$("#agenda").scrollIntoView({behavior:"smooth"});return;}
  const form=event.currentTarget;
  if(!form.reportValidity())return;
  const cpf=$("#patient-cpf").value.replace(/\D/g,"");
  if(cpf.length!==11){$("#form-feedback").textContent="Confira o CPF: ele deve conter 11 números.";$("#patient-cpf").focus();return;}
  const phone=$("#patient-whatsapp").value.replace(/\D/g,"");
  if(phone.length<10){$("#form-feedback").textContent="Informe um WhatsApp com DDD.";$("#patient-whatsapp").focus();return;}
  const patient={name:$("#patient-name").value.trim(),cpf:$("#patient-cpf").value,phone:$("#patient-whatsapp").value,email:$("#patient-email").value.trim(),goal:$("#patient-goal").value.trim()};
  const payment=$('input[name="payment"]:checked').value;
  const paymentName={pix:"PIX (simulação)",debit:"Cartão de débito (simulação)",credit:`Cartão de crédito — ${$("#installments").value}x sem juros (simulação)`}[payment];
  const total=getTotal();
  const lines=cart.map(item=>`<div class="receipt-line"><span>${services[item.id].name} × ${item.quantity}<br>${formatDate(item.date)} • ${item.time} • ${item.mode==="online"?"Online":"Presencial"}</span><strong>${money(services[item.id].price*item.quantity)}</strong></div>`).join("");
  $("#receipt-content").innerHTML=`<p><strong>RAIZ & RITMO — COMPROVANTE DEMONSTRATIVO</strong></p><div class="receipt-line"><span>Paciente</span><strong>${escapeHTML(patient.name)}</strong></div><div class="receipt-line"><span>CPF</span><strong>${escapeHTML(patient.cpf)}</strong></div><div class="receipt-line"><span>WhatsApp</span><strong>${escapeHTML(patient.phone)}</strong></div><div class="receipt-line"><span>E-mail</span><strong>${escapeHTML(patient.email)}</strong></div>${lines}<div class="receipt-line"><span>Pagamento</span><strong>${paymentName}</strong></div><div class="receipt-line"><span>Total</span><strong>${money(total)}</strong></div><p><strong>Objetivo informado:</strong><br>${escapeHTML(patient.goal)}</p><p>Este comprovante representa uma simulação acadêmica. Nenhuma consulta foi efetivamente marcada e nenhum pagamento foi realizado.</p>`;
  $("#confirmation").classList.add("open");$("#confirmation").setAttribute("aria-hidden","false");
});
function escapeHTML(value){return value.replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
function closeConfirmation(){$("#confirmation").classList.remove("open");$("#confirmation").setAttribute("aria-hidden","true");}
$("#confirmation-close").addEventListener("click",closeConfirmation);
$("#print-receipt").addEventListener("click",()=>window.print());
$("#new-booking").addEventListener("click",()=>{
  closeConfirmation();cart=[];renderCart();$("#patient-form").reset();$("#booking-service").value="";dateInput.value="";selectedTime="";renderTimes();$("#selected-slot").textContent="Nenhum horário selecionado.";$("#installment-wrap").classList.add("hidden");$("#payment-note").textContent="PIX selecionado: a simulação considera pagamento à vista.";$("#inicio").scrollIntoView({behavior:"smooth"});
});
$("#confirmation").addEventListener("click",event=>{if(event.target.id==="confirmation")closeConfirmation();});
renderCart();