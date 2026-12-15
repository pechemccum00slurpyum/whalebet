(() => {
  'use strict';
  let active=null,timer=0,frame=0;
  const get=(target,s)=>target instanceof Element?target.closest(s):null;
  const fine=()=>matchMedia('(hover:hover) and (pointer:fine)').matches;
  function place(){
    frame=0;
    if(!active)return;
    const {trigger,panel,rail,mobile}=active;
    if(!trigger.isConnected||!rail.getClientRects().length||!trigger.getClientRects().length){hide();return}
    const r=rail.getBoundingClientRect();
    const x=mobile?r.left:r.right;
    const width=mobile?r.width:Math.min(264,Math.max(0,innerWidth-x));
    for(const [key,value] of Object.entries({top:r.top,left:x,width,height:r.height}))panel.style.setProperty(`--sport-${key}`,`${value}px`);
    if(mobile&&rail.getAnimations().some(a=>a.playState==='running'))schedule();
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(place)}
  function hide(focus=false){
    clearTimeout(timer);
    if(!active)return;
    const {trigger,panel,previouslyInert,rail,mobile}=active;active=null;
    trigger.setAttribute('aria-expanded','false');
    if(panel.matches(':popover-open'))panel.hidePopover();
    for(const node of previouslyInert)node.inert=false;
    if(mobile)rail.removeAttribute('data-sport-open');
    if(focus&&trigger.getClientRects().length)trigger.focus({preventScroll:true});
  }
  function show(trigger){
    clearTimeout(timer);
    if(active?.trigger===trigger){schedule();return}
    hide();
    const panel=document.getElementById(trigger.getAttribute('aria-controls'));
    const rail=trigger.closest('#menu-dialog,.sidebar'),mobile=rail?.id==='menu-dialog';
    if(!panel||!rail)return;
    if(!panel.hasAttribute('popover')){panel.hidden=false;panel.setAttribute('popover','manual')}
    const previouslyInert=[];
    active={trigger,panel,rail,mobile,previouslyInert};
    trigger.setAttribute('aria-expanded','true');place();panel.showPopover();schedule();
    if(mobile){
      // Make covered parts of the parent navigation inert without moving or remounting the list.
      for(let node=panel;node&&node!==rail;node=node.parentElement){
        for(const sibling of node.parentElement.children){if(sibling!==node&&!sibling.inert){sibling.inert=true;previouslyInert.push(sibling)}}
      }
      rail.setAttribute('data-sport-open','');panel.querySelector('[data-sport-close]').focus({preventScroll:true});
    }
  }
  document.addEventListener('pointerover',event=>{
    if(event.pointerType!=='mouse'||!fine())return;
    if(active?.panel.contains(event.target)){clearTimeout(timer);return}
    const trigger=get(event.target,'.sidebar [data-sport-trigger]');
    if(trigger)show(trigger);
  });
  document.addEventListener('pointerout',event=>{
    if(!active||active.mobile||event.pointerType!=='mouse'||!fine())return;
    const {trigger,panel}=active;
    if(!(trigger.contains(event.target)||panel.contains(event.target)))return;
    if(trigger.contains(event.relatedTarget)||panel.contains(event.relatedTarget))return;
    clearTimeout(timer);
    timer=setTimeout(()=>{if(!active?.panel.contains(document.activeElement))hide()},250);
  });
  document.addEventListener('click',event=>{
    const trigger=get(event.target,'[data-sport-trigger]');
    if(trigger){
      if(active?.trigger===trigger && (!fine()||active.mobile||event.detail===0))hide(true);else show(trigger);
      return;
    }
    if(get(event.target,'[data-sport-close]')){hide(true);return}
    if(active&&!active.panel.contains(event.target))hide();
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&active){event.preventDefault();event.stopPropagation();hide(true);return}
    const trigger=get(event.target,'[data-sport-trigger]');
    if(trigger&&event.key==='ArrowDown'){event.preventDefault();show(trigger);active?.panel.querySelector('li a')?.focus();}
  },true);
  document.addEventListener('toggle',event=>{
    if(!active)return;
    const anchor=active.trigger.closest('details');
    if(event.target===anchor&&!anchor.open)hide();
    if(event.target instanceof HTMLDialogElement&&!event.target.open&&event.target.contains(active.trigger))hide();
  },true);
  document.addEventListener('scroll',event=>{if(active&&(!get(event.target,'.wb-sport-directory ul')))schedule()},true);
  addEventListener('resize',()=>{if(active)schedule()},{passive:true});
})();
