<template>
<div class="root">
  <scroller v-if="menu" class="side">
    <text class="link" @click="menu=false">收起设置</text>
    <text class="link" @click="cycleModel">模型 · {{ models[model] || '未配置' }}</text>
    <text class="link" @click="level=(level+1)%4">思考 · {{ labels[level] }}</text>
    <text class="link" @click="large=!large">字号 · {{large?'大':'标准'}}</text>
    <text class="link" @click="load">重载配置</text>
    <text class="link" @click="exit">退出应用</text>
  </scroller>
  <div class="main">
    <div class="row">
      <text class="link" @click="menu=!menu">菜单</text>
      <text class="title">墨问</text>
      <text class="link" @click="reset">{{confirmClear?'确认清空':'新对话'}}</text>
      <text class="link" @click="save">保存</text>
    </div>
    <scroller class="feed">
      <div v-if="!messages.length">
        <text class="hero">想弄懂什么？</text>
        <text class="hint">临时对话 · 仅点保存才写入本地</text>
        <text class="link" @click="example">试一试：用例句解释 curious</text>
      </div>
      <div v-for="(item,i) in messages" :key="i">
        <text class="who">{{item.role==='user'?'你':'墨问'}}</text>
        <text class="answer" :style="{fontSize:large?'8vh':'6.8vh'}">{{item.content}}</text>
      </div>
    </scroller>
    <text v-if="status" class="hint">{{status}}</text>
    <div class="row">
      <text class="link" @click="choose(0)">文字</text>
      <text class="link" @click="choose(1)">图片</text>
      <text class="link" @click="choose(2)">拍摄</text>
      <input class="field" :value="draft" @input="edit" placeholder="输入问题" />
      <text class="send" @click="send">{{busy?'等待':'发送'}}</text>
    </div>
  </div>
</div>
</template>
<script>
import fs from 'fs'
import { ask } from '../../chat'
export default {
 name:'index',
 data(){return {messages:[],draft:'',status:'',menu:false,large:false,busy:false,saving:false,confirmClear:false,models:[],model:0,level:0,labels:['默认','低','中','高'],mode:0}},
 created(){this.load()},
 methods:{
  async load(){
   if(this.busy)return
   this._config=null;this.models=[];this.model=0
   try{
    const cfg=JSON.parse(await fs.readFile($falcon.$dataDir+'/api.json'))
    if(!cfg.key||!cfg.url||!Array.isArray(cfg.models)||!cfg.models.length)throw Error()
    this._config=cfg;this.models=cfg.models;this.status='配置已加载'
   }catch(e){this.status='未配置接口 · 需要本机 api.json'}
  },
  cycleModel(){if(this.models.length)this.model=(this.model+1)%this.models.length},
  edit(e){if(!this.busy)this.draft=String((e.detail||e).value||'')},
  example(){if(!this.busy)this.draft='用例句解释 curious'},
  choose(i){this.mode=i;this.status=['文字输入 · 扫描待接入','图片扫描待接入','相机预览待接入'][i]},
  reset(){if(this.busy||this.saving)return;if((this.messages.length||this.draft)&&!this.confirmClear){this.confirmClear=true;this.status='再点一次清空临时内容';return}this.messages=[];this.draft='';this.status='';this.confirmClear=false},
  exit(){this.$page.finish()},
  send(){
   const q=this.draft.trim();if(this.busy||!q)return
   if(!this._config){this.status='请先配置接口';return}
   this.busy=true;this.confirmClear=false;this.status='正在回答…'
   const cfg=this._config
   ask($falcon.jsapi.http,{url:cfg.url,key:cfg.key,model:this.models[this.model]},this.messages,q,['','low','medium','high'][this.level],(error,text)=>{
    this.busy=false;this.status=error||''
    if(!error){this.messages.push({role:'user',content:q},{role:'assistant',content:text});if(this.draft.trim()===q)this.draft=''}
   })
  },
  async save(){
   if(this.busy||this.saving||!this.messages.length)return
   this.saving=true;this.confirmClear=false
   try{await fs.writeFile($falcon.$dataDir+'/chat-'+Date.now()+'.json',JSON.stringify(this.messages));this.status='已保存当前快照 · 后续内容不自动保存'}catch(e){this.status='保存失败，请检查存储'}finally{this.saving=false}
  }
 }
}
</script>
<style lang="less" scoped>
.root { width:100vw; height:100vh; flex-direction:row; background-color:#10161e; }
.main { flex:1; padding:2vh; flex-direction:column; }
.side { width:32vw; background-color:#1c2734; }
.row { flex-direction:row; align-items:center; }
.link { color:#a8dccc; font-size:6vh; padding:4vh 2vh; }
.title { flex:1; color:#ffffff; font-size:7vh; font-weight:bold; }
.feed { flex:1; padding:2vh; }
.hero { color:#f4faf9; font-size:9vh; margin-bottom:3vh; }
.hint { color:#abbacc; font-size:5.4vh; padding:1vh; }
.who { color:#72dac0; font-size:5.6vh; }
.answer { color:#f2f6fa; margin-bottom:4vh; }
.field { flex:1; height:15vh; background-color:#253040; color:#ffffff; font-size:6vh; border-radius:4vh; padding:2vh; }
.send { color:#092a25; background-color:#78e2c5; font-size:6vh; padding:4vh 2vh; border-radius:4vh; margin-left:1vh; }
</style>
