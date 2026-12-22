import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
const source=fs.readFileSync('src/index.tsx','utf8');
const cut=(from,to)=>source.slice(source.indexOf(from),source.indexOf(to));
const body=cut('const coerceMenuChildren','const isGameContextMenu')+cut('const patchAppMenuClass =',"// Steam's newer client bundles");

const walk=(node,test)=>{if(!node||typeof node!=='object')return null;if(test(node))return node;
  for(const child of Array.isArray(node)?node:[node.props,node.children]){const hit=walk(child,test);if(hit)return hit}return null};
const properties=()=>({key:'properties',props:{onSelected(){return 'AppProperties'}},onSelected(){return 'AppProperties'}});
// As in Steam: the class draws an inner menu, whose class builds the item list.
class Inner {constructor(props){this.props=props}render(){return {props:{children:[this.props.children]}}}shouldComponentUpdate(){return true}}
const innerType=props=>({type:Inner,props});
class AppMenu {constructor(appid,items){this.props={overview:{appid}};this.items=items}AddToNewCollection(){}AddToFavorites(){}BuildManageSubmenu(){}
  render(){return {type:innerType,props:{children:this.items}}}}
const open=(appid,items=[{key:'play'},properties()])=>{const outer=new AppMenu(appid,items).render();const el=outer.type(outer.props);new el.type(el.props).render();return items};

const context={DeckyUI:{findVar:f=>[class {},AppMenu].find(f)},React:{createElement:(type,props)=>({type,key:props.key,props})},MenuItem:'MenuItem',
  Navigation:{Navigate:path=>context.path=path},toaster:{},focusedAppId:null,readAppIdFromLocation:()=>null,logClient(){},console,
  extractAppId:(...v)=>v.find(Boolean)??null,findInReactTree:walk,findInTree:walk,
  afterPatch:(obj,key,handler)=>{const original=obj[key];obj[key]=function(...args){return handler.call(this,args,original.apply(this,args))};return {unpatch(){obj[key]=original}}}};
vm.createContext(context);
vm.runInContext(ts.transpile(body+'\nglobalThis.cleanup=patchAppMenuClass();',{target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.React}),context);
const keys=items=>items.map(item=>item.key);
for(const appid of [42,77]){ // first menu, then a later one for another game
  const items=open(appid);
  assert.deepEqual(keys(items),['play','themedeck-change-music','properties']);
  items[1].props.onSelected();assert.equal(context.path,`/themedeck/${appid}`);
}
assert.deepEqual(keys(open(5,[{key:'submenu'}])),['submenu']);
context.cleanup();assert.deepEqual(keys(open(42)),['play','properties']);
console.log('App menu class hook: inner menu insert, per-game id, submenu, and cleanup passed');
