(() => {
  'use strict';
  const selectors=[['#chat-dialog','.sim-chat-feed'],['#wb-cashier','.wb-cashier-body'],['#wb-cashier','.wb-cashier-nav']];
  const overlays=new Map();
  let frame=0;
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  const resize=new ResizeObserver(schedule);
  function update(){
    frame=0;
    for(const [rootSelector,paneSelector] of selectors){
      const root=document.querySelector(rootSelector),pane=root?.querySelector(paneSelector);
      const old=overlays.get(paneSelector);
      if(old&&old.pane!==pane){resize.unobserve(old.pane);resize.unobserve(old.root);old.node.remove();overlays.delete(paneSelector)}
      if(!root||!pane)continue;
      let layer=overlays.get(paneSelector);
      if(!layer){
        const node=document.createElement('span');node.className='wb-scroll-fades';node.dataset.pane=paneSelector;node.setAttribute('aria-hidden','true');
        root.append(node);resize.observe(root);resize.observe(pane);layer={node,pane,root};overlays.set(paneSelector,layer);
      }
      const {node}=layer, d=root.getBoundingClientRect(), r=pane.getBoundingClientRect();
      const scrollable=root.open&&r.width>0&&r.height>0&&/auto|scroll/.test(getComputedStyle(pane).overflowY)&&pane.scrollHeight>pane.clientHeight+1;
      const top=Math.max(0,pane.scrollTop);
      node.toggleAttribute('data-scroll-up',scrollable&&top>1);
      node.toggleAttribute('data-scroll-down',scrollable&&pane.scrollHeight-pane.clientHeight-top>1);
      if(scrollable){
        const x=r.left-d.left-root.clientLeft+pane.clientLeft,y=r.top-d.top-root.clientTop+pane.clientTop;
        node.style.left=`${x}px`;node.style.top=`${y}px`;node.style.width=`${pane.clientWidth}px`;node.style.height=`${pane.clientHeight}px`;
      }
    }
  }
  document.addEventListener('scroll',schedule,{capture:true,passive:true});
  document.addEventListener('transitionend',schedule);
  addEventListener('resize',schedule,{passive:true});
  const observer=new MutationObserver(records=>{if(records.some(r=>!r.target.closest?.('.wb-scroll-fades')))schedule()});
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','open','class']});
  schedule();
})();

(() => {
  'use strict';
  const selector='.shelf > .shelf-grid';
  const grids=new Set(), dirty=new Set();
  let frame=0, discover=true;
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync)};
  const queue=grid=>{dirty.add(grid);schedule()};
  const size=new ResizeObserver(entries=>{for(const {target} of entries)queue(target)});
  function sync(){
    frame=0;
    if(discover){
      discover=false;
      for(const grid of grids)if(!grid.isConnected||!grid.matches(selector)){
        size.unobserve(grid);grids.delete(grid);dirty.delete(grid);grid.removeAttribute('data-wb-right-more');
      }
      for(const grid of document.querySelectorAll(selector))if(!grids.has(grid)){
        grids.add(grid);size.observe(grid);dirty.add(grid);
      }
    }
    const states=[];
    for(const grid of dirty)if(grids.has(grid)){
      const left=Math.max(0,grid.scrollLeft);
      const more=grid.clientWidth>0&&grid.scrollWidth-grid.clientWidth-left>1
        &&!!grid.querySelector(':scope > .game')&&/^(auto|scroll)$/.test(getComputedStyle(grid).overflowX);
      states.push([grid,more]);
    }
    dirty.clear();
    for(const [grid,more] of states)grid.toggleAttribute('data-wb-right-more',more);
  }
  document.addEventListener('scroll',event=>{if(grids.has(event.target))queue(event.target)},{capture:true,passive:true});
  const changes=new MutationObserver(records=>{
    const shelfChanged=node=>node.nodeType===1&&(node.matches(selector)||!!node.querySelector('.shelf-grid'));
    for(const {target,addedNodes,removedNodes} of records){
      const grid=target.closest?.(selector);
      if(grid&&grids.has(grid)){dirty.add(grid);continue}
      if([...addedNodes,...removedNodes].some(shelfChanged))discover=true;
    }
    if(discover||dirty.size)schedule();
  });
  changes.observe(document.body,{childList:true,subtree:true});
  schedule();
})();
