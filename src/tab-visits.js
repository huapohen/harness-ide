// Track only live tabs. Replaced previews must never be reopened on close.
export function tabVisits(){
 const items=[];
 function visit(tab){if(!tab)return;forget(tab);items.push({tab});}
 function forget(tab){const i=items.findIndex(x=>x.tab===tab);if(i>=0)items.splice(i,1);}
 return {visit,forget,replaced:forget,clear:()=>items.splice(0),last:()=>items.at(-1)};
}
