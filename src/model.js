import {librarySeed} from './librarySeed.js';
import {libraryAttachments} from './libraryAttachments.js';

export const STORAGE_KEY = 'game-notes.library.v1';
export const SORT_KEY = 'game-notes.library.sort';
export const sortOptions = [['important','重要优先'],['updated','最近更新'],['oldest','最早更新'],['title','按名称']];
export function loadSort(){try{const value=localStorage.getItem(SORT_KEY);return sortOptions.some(([key])=>key===value)?value:'important';}catch{return 'important';}}
export function sortRecords(records,sort='important'){
  return [...records].sort((a,b)=>{
    if(sort==='title')return a.title.localeCompare(b.title,'zh-CN');
    if(sort==='important'&&Boolean(a.important)!==Boolean(b.important))return a.important?-1:1;
    return sort==='oldest'?Date.parse(a.updatedAt)-Date.parse(b.updatedAt):Date.parse(b.updatedAt)-Date.parse(a.updatedAt);
  });
}
export const MAX_NOTE_ATTACHMENT_BYTES = 50 * 1024 * 1024;
export const MAX_NOTE_ATTACHMENTS = 10;
export const sections = [
  {id:'core', number:'01', title:'核心赌局', general:'核心玩法', color:'purple', caption:'玩家为什么要做这个决定？', fields:[
    {key:'choice', label:'玩家反复做什么选择？', hint:'写出两个或几个具体动作，避免只写“策略”“探索”等类型词。'},
    {key:'information',label:'知道什么，不知道什么？',hint:'区分公开信息、隐藏信息，以及玩家可以推断的信息。'},
    {key:'stakes',label:'选对赚什么，选错亏什么？',hint:'分别写明收益、损失，以及两者如何影响下一步。'}]},
  {id:'agency',number:'02',title:'操控空间',general:'操控空间',color:'blue',caption:'玩家凭什么改变结果？',fields:[
    {key:'control',label:'玩家怎么主动改变胜算？',hint:'列出道具、资源、操作或谈判，以及它们改变的变量。'},
    {key:'dynamic',label:'为什么不能一直选同一个答案？',hint:'哪些状态不断变化？是否存在重复执行就能赢的固定策略？'}]},
  {id:'replay',number:'03',title:'重玩变化',general:'重玩变化',color:'amber',caption:'下一局为什么还想玩？',fields:[
    {key:'replay',label:'下一局为什么仍然值得玩？',hint:'可能是随机配置、新策略或不同剧情。如果是一次性体验，也直接写明。'}]},
  {id:'mood',number:'04',title:'氛围包装',general:'氛围包装',color:'green',caption:'怎样让选择产生情绪？',fields:[
    {key:'setting',label:'玩家在哪里，与谁互动？',hint:'描述场所、角色关系和玩家在其中的身份。'},
    {key:'feedback',label:'怎样让每次选择有重量？',hint:'声音、动画、节奏、界面与操作反馈，分别怎样配合核心玩法？'}]}
];
export const fieldKeys = sections.flatMap(s=>s.fields.map(f=>f.key));
export const seed = {
  id:'buckshot-roulette', kind:'analysis', title:'恶魔轮盘', subtitle:'Buckshot Roulette', genre:'概率博弈', tags:['风险决策','资源管理','心理惊悚'], status:'已整理', favorite:true, framework:'gamble',
  summary:'用一个“下一枪打谁”的选择，把信息、生命和行动权变成一场可计算、却无法完全确定的赌局。',
  fields:{
    choice:'下一枪打自己，还是打对手？操作只有一个核心分岔，但每次都要重新判断。',
    information:'知道这一批实弹与空包弹的数量，不知道排列顺序。随着射击与退弹，玩家可以追踪剩余弹药；放大镜能查看当前一发。',
    stakes:'对对手打出实弹，削减其生命；对自己打出空包弹，可以继续行动。对自己打出实弹则伤害自己。生命与行动权共同构成风险和收益。',
    control:'放大镜：获得信息。啤酒：退出当前弹药。手铐：让对手跳过一次行动。手锯：提高下一次实弹射击的伤害。香烟：恢复生命。道具共同围绕信息、弹仓、行动权和生命发挥作用。',
    dynamic:'剩余弹药、双方生命、持有道具与行动权不断变化。相同的枪口选择，在不同局面下可能是冒险，也可能是确定的安全操作；部分已知状态仍会出现明显最优解。',
    replay:'弹药顺序和道具配置让熟悉的规则产生不同局面。玩家会尝试更合理地安排道具、掌握出手时机。重复价值也有边界：当信息足够完整时，部分回合会变成执行计算。',
    setting:'玩家与一个危险的对手隔桌对坐，身处封闭、昏暗的房间。共享的霰弹枪让双方持续影响同一个危险对象。',
    feedback:'金属机械声、取枪与转向的动作，让决定变得具体。短暂的击发前等待延缓结果揭晓，枪声与对手反应迅速兑现后果。观察时允许思考，执行时制造紧张。'
  },
  loop:['看局面','算风险','用道具','做选择','承担后果','局面改变'],
  takeaways:'值得借鉴：少量动作、公开数量与隐藏顺序、能修改核心规则的有限道具。\n不宜照搬：枪械外观与死亡包装。先验证拿掉恐怖氛围后，决策是否仍然有趣。\n设计边界：它的单人核心偏概率与资源调度，不等同于真人之间的复杂识谎。',
  notes:'我的感受：非常精巧，简短巧思，氛围渲染很好。玩法不复杂，有赌徒性质。',
  sources:'基于本次对话的设计分析；范围为单人基础玩法，不涵盖全部扩展道具和多人模式。\nSteam：https://store.steampowered.com/app/2835570/',
  updatedAt:'2026-09-10T08:00:00.000Z'
};
export function blankRecord(kind='analysis'){return {id:crypto.randomUUID(),kind,title:'',url:'',subtitle:'',genre:'',tags:[],attachments:[],status:'草稿',favorite:false,important:false,framework:'general',summary:'',fields:Object.fromEntries(fieldKeys.map(k=>[k,''])),loop:[],takeaways:'',notes:'',sources:'',updatedAt:new Date().toISOString()};}
export function completion(record){return fieldKeys.filter(k=>record.fields[k]?.trim()).length;}
export function normalizeRecord(r){
  if (!r || typeof r !== 'object' || Array.isArray(r)) throw new Error('分析条目格式不正确');
  const kind=r.kind===undefined?'analysis':r.kind;
  const url=r.url===undefined?'':r.url;
  const important=r.important===undefined?false:r.important;
  if(typeof important!=='boolean') throw new Error('重要标记无效');
  if(typeof url!=='string'||url.length>4096) throw new Error('网址无效');
  if(url){let parsed;try{parsed=new URL(url);}catch{throw new Error('网址无效');}if(!['https:','http:'].includes(parsed.protocol)) throw new Error('网址只支持 http 或 https');}
  for (const k of ['id','title','subtitle','genre','summary','takeaways','notes','sources','updatedAt']) if(typeof r[k]!=='string'||r[k].length>(k==='notes'&&r.kind==='note'?1000000:100000)) throw new Error(`条目字段 ${k} 无效`);
  if(!r.id.trim()||!r.title.trim()) throw new Error('标题和编号不能为空');
  if(!['草稿','已整理'].includes(r.status)||!['general','gamble'].includes(r.framework)||typeof r.favorite!=='boolean') throw new Error('条目状态无效');
  for(const k of ['tags','loop']) if(!Array.isArray(r[k])||r[k].length>50||r[k].some(x=>typeof x!=='string'||x.length>1000)) throw new Error('标签或循环步骤格式不正确');
  const attachments=r.attachments===undefined?[]:r.attachments;
  if(!Array.isArray(attachments)||attachments.length>MAX_NOTE_ATTACHMENTS||attachments.some(file=>!file||typeof file!=='object'||typeof file.id!=='string'||typeof file.name!=='string'||typeof file.type!=='string'||(file.data!==undefined&&typeof file.data!=='string')||!Number.isInteger(file.size)||file.size<0||file.size>MAX_NOTE_ATTACHMENT_BYTES||file.name.length>240||file.type.length>160||(file.data!==undefined&&file.data.length>Math.ceil(MAX_NOTE_ATTACHMENT_BYTES*1.4)+100))) throw new Error('附件格式或大小无效');
  if(!r.fields||fieldKeys.some(k=>typeof r.fields[k]!=='string'||r.fields[k].length>100000)) throw new Error('分析框架缺少字段');
  if(!Number.isFinite(Date.parse(r.updatedAt))) throw new Error('更新时间无效');
  if(!['analysis','note'].includes(kind)) throw new Error('条目类型无效');
  return Object.fromEntries(['id','kind','title','url','subtitle','genre','summary','takeaways','notes','sources','updatedAt','status','framework','favorite','important','tags','loop','attachments','fields'].map(k=>[k,k==='fields'?Object.fromEntries(fieldKeys.map(f=>[f,r.fields[f]])):k==='kind'?kind:k==='url'?url:k==='important'?important:k==='attachments'?attachments:r[k]]));
}
export function parseBackup(text){
  let value;try{value=JSON.parse(text);}catch{throw new Error('文件不是有效的 JSON 备份');}
  return validatedRecords(value);
}
function validatedRecords(value){
  if(value?.version!==1||!Array.isArray(value.records)||value.records.length>5000) throw new Error('不支持的备份格式或版本');
  const records=value.records.map(normalizeRecord);if(new Set(records.map(r=>r.id)).size!==records.length) throw new Error('备份存在重复编号');return records;
}
export function backup(records){return JSON.stringify({version:1,exportedAt:new Date().toISOString(),records},null,2);}
export function mergeRecords(existing,incoming,newId=()=>crypto.randomUUID()){
  const result=[...existing];let added=0,skipped=0;
  for(const record of incoming){const found=result.find(r=>r.id===record.id);if(found&&JSON.stringify(normalizeRecord(found))===JSON.stringify(normalizeRecord(record))){skipped++;continue;}result.push({...record,id:found?newId():record.id});added++;}
  return {records:result,added,skipped};
}
export function localLibrary(records){
  return JSON.stringify({version:1,records,publishedIds:librarySeed.map(r=>r.id)});
}
export function loadLibrary(storage=globalThis){
  try{
    const text=storage.localStorage.getItem(STORAGE_KEY);
    if(!text)return {records:structuredClone(librarySeed),error:''};
    const saved=JSON.parse(text);
    const records=validatedRecords(saved);
    // Keep local edits and respect local deletions after the first upgrade.
    const known=new Set(saved.publishedIds||[]);
    for(const record of records)known.add(record.id);
    const missing=librarySeed.filter(r=>!known.has(r.id));
    return {records:records.concat(structuredClone(missing)),error:''};
  }catch{
    return {records:structuredClone(librarySeed),error:'本地资料无法读取，当前显示网站已发布的内容。原数据未被覆盖，请先导出原始数据。'};
  }
}
export function noteContent(r){return [r.subtitle&&`来源：${r.subtitle}`,r.genre&&`分类：${r.genre}`,r.tags.length&&`标签：${r.tags.join('、')}`,r.summary,r.notes,r.takeaways,r.sources].filter(Boolean).join('\n\n');}
export function noteAttachments(r){
  const uploaded=(r.attachments||[]).filter(file=>file.data||libraryAttachments[file.id]).map(file=>({name:file.name,href:file.data||libraryAttachments[file.id],type:'已上传',download:file.name}));
  const text=`${r.title}\n${r.notes}\n${r.summary}`.toLowerCase();
  const bundled=/万灵秘图|寻宝游戏|wild atlas/.test(text) ? [
    {name:'万灵秘图 · 可运行包',href:'/game-notes/wild-atlas-playable.zip',type:'下载 ZIP'},
    {name:'万灵秘图 · 运行说明',href:'/game-notes/wild-atlas-README.md',type:'查看 README'}
  ] : [];
  return [...uploaded,...bundled];
}
export function markdown(r){if(r.kind==='note') return `# ${r.title}\n\n${r.url?`网址：${r.url}\n\n`:''}${noteContent(r)}\n`;return `# ${r.title}${r.subtitle?' · '+r.subtitle:''}\n\n${r.summary}\n\n`+sections.map(s=>`## ${s.number} ${r.framework==='gamble'?s.title:s.general}\n\n`+s.fields.map(f=>`### ${f.label}\n\n${r.fields[f.key]||'待填写'}\n`).join('\n')).join('\n')+`\n## 核心循环\n\n${r.loop.join(' → ')||'待填写'}\n\n## 借鉴清单\n\n${r.takeaways}\n\n## 游玩笔记\n\n${r.notes}\n\n## 资料来源\n\n${r.sources}\n`;}
export function download(text,name,type='application/json'){const url=URL.createObjectURL(new Blob([text],{type:type+';charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
