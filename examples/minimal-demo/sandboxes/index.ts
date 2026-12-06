export const sandboxes={'log-cutaway':()=>{let root,ctx;return{
 mount(el,c){root=el;ctx=c},
 update(s){root.replaceChildren();const h=document.createElement('h2');h.textContent='Inside the append-only log';root.append(h);const v=s.whatIf[ctx.moduleId];['Incoming write','Append record','Durable boundary'].forEach((t,i)=>{const el=document.createElement('div');el.style.cssText='box-sizing:border-box;width:calc(100% - '+i*16+'px);padding:24px;margin:16px 0;background:'+((v.delay||v.policy==='all')?'#fff0d1':'#e4ecff')+';border-left:5px solid #2557d6;transform:translateX('+i*16+'px)';el.textContent=t+' · '+(i<=s.stepIndex?'written':'waiting');root.append(el)});const p=document.createElement('p');p.textContent='Policy '+v.policy+' · Delay '+v.delay;root.append(p)},
 destroy(){root.replaceChildren()}
}}};
