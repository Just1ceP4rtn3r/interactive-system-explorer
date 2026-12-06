import type {ExplorerSpec,ExplorerState,ExplorerCommand,ExplorerBus} from './types';
export function createBus(spec:ExplorerSpec):ExplorerBus{
 const defaults=()=>Object.fromEntries(spec.modules.map(m=>[m.id,Object.fromEntries((m.whatIf||[]).map(c=>[c.key,c.defaultValue]))]));
 let state:ExplorerState={microStep:Object.fromEntries(spec.modules.map(m=>[m.id,0])),revision:0,mode:'guided',view:'macro',focus:[],traceModuleId:null,chapterId:spec.chapters[0].id,caseId:spec.cases[0].id,variantId:spec.cases[0].defaultVariantId,stepIndex:0,playing:false,whatIf:defaults(),breadcrumb:[]};
 const listeners=new Set<(s:Readonly<ExplorerState>)=>void>();
 const bus:ExplorerBus={getState:()=>state,subscribe:f=>{listeners.add(f);return()=>listeners.delete(f)},dispatch(c:ExplorerCommand){
 let s=structuredClone(state);
 const current=()=>spec.cases.find(x=>x.id===s.caseId)!;
 const events=()=>current().variants.find(v=>v.id===s.variantId)!.events;
 const sync=()=>{s.stepIndex=Math.max(0,Math.min(events().length-1,s.stepIndex));s.traceModuleId=events()[s.stepIndex].moduleId;s.focus=[s.traceModuleId]};
 switch(c.type){
 case 'micro/step':{const steps=spec.modules.find(m=>m.id===c.moduleId)?.microWalkthrough;if(!steps||!Number.isInteger(c.index)||c.index<0||c.index>=steps.length)throw Error('Invalid micro step');s.microStep[c.moduleId]=c.index;break;}
 case 'mode/set':s.mode=c.mode;break;
 case 'view/set':s.view=c.view;if(c.view==='micro'&&!s.focus.length)s.focus=[spec.modules.find(m=>m.role==='protagonist')!.id];break;
 case 'focus/set':s.focus=c.ids;if(c.openMicro)s.view='micro';break;
 case 'trace/set':s.traceModuleId=c.moduleId;break;
 case 'chapter/select':{const ch=spec.chapters.find(x=>x.id===c.id)!;Object.assign(s,{chapterId:ch.id,view:ch.view,focus:ch.focus,caseId:ch.caseId,variantId:ch.variantId||spec.cases.find(x=>x.id===ch.caseId)!.defaultVariantId,stepIndex:ch.stepIndex||0,playing:false,traceModuleId:null});break;}
 case 'case/select':s.caseId=c.caseId;s.variantId=c.variantId||current().defaultVariantId;s.stepIndex=0;s.playing=false;sync();break;
 case 'transport/play':s.playing=true;if(s.stepIndex===events().length-1)s.stepIndex=0;sync();break;
 case 'transport/pause':s.playing=false;break;
 case 'transport/step':s.stepIndex+=c.direction;sync();break;
 case 'transport/seek':s.stepIndex=c.stepIndex;sync();break;
 case 'transport/reset':s.stepIndex=0;s.playing=false;sync();break;
 case 'whatif/set':s.whatIf[c.moduleId][c.key]=c.value;break;
 case 'whatif/reset':if(c.moduleId)s.whatIf[c.moduleId]=defaults()[c.moduleId];else s.whatIf=defaults();break;
 }
 if(['chapter/select','focus/set','view/set'].includes(c.type))s.breadcrumb=[{label:'Macro',view:'macro',focus:[]},{label:s.focus.map(id=>spec.modules.find(m=>m.id===id)!.title).join(' / ')||s.view,view:s.view,focus:s.focus,chapterId:s.chapterId}];
 s.revision++;state=s;listeners.forEach(f=>f(state));
 }};
 bus.dispatch({type:'chapter/select',id:spec.chapters[0].id});return bus;
}
