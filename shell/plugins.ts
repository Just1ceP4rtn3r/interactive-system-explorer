import type {SandboxFactory} from './types';
const factory=(kind:string):SandboxFactory=>()=>{let root:HTMLElement,ctx:any;return{
 mount(el,c){root=el;ctx=c},
 update(s){const values=s.whatIf[ctx.moduleId]||{};const altered=Object.entries(values).some(([k,v])=>v!==(ctx.moduleSpec.whatIf||[]).find((x:any)=>x.key===k)?.defaultValue);root.replaceChildren();const h=document.createElement('h2');h.textContent=ctx.moduleSpec.title;root.append(h);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 640 260');
 const labels=kind==='sequence-fsm'?['Send','Replicate','Ack']:kind==='predicate-checks'?['Ordered','Durable','Committed']:kind==='ablation-matrix'?['Baseline','Quorum','Counterfactual']:['Input','Mechanism','Output'];
 labels.forEach((label,i)=>{const g=document.createElementNS(svg.namespaceURI,'g');const rect=document.createElementNS(svg.namespaceURI,'rect');for(const [k,v]of Object.entries({x:40+i*195,y:kind==='layered-overview'?55+i*35:80,width:165,height:85,rx:12,fill:altered?'#b45309':i===s.stepIndex%3?'#2557d6':'#526075'}))rect.setAttribute(k,String(v));const text=document.createElementNS(svg.namespaceURI,'text');text.setAttribute('x',String(52+i*195));text.setAttribute('y',String((kind==='layered-overview'?55+i*35:80)+45));text.setAttribute('fill','white');text.textContent=label;g.append(rect,text);svg.append(g)});root.append(svg);
 const detail=document.createElement('p');detail.textContent=(altered?'Counterfactual: delayed commitment':'Baseline: acknowledgement follows durability')+' · Step '+(s.stepIndex+1)+' · '+JSON.stringify(values);root.append(detail);
 },destroy(){root?.replaceChildren()}}};
export const sandboxes=Object.fromEntries(['layered-overview','sequence-fsm','predicate-checks','ablation-matrix'].map(k=>[k,factory(k)]));
