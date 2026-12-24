'use strict';
(()=>{
 const modal=document.querySelector('.vision-dialog');
 const trigger=document.querySelector('.zoom-vision');
 if(!modal?.showModal || !trigger)return;
 trigger.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  modal.showModal();
  modal.scrollTop=0;
 });
 modal.addEventListener('click',event=>{
  if(event.target===modal)modal.close();
 });
})();
