export function ask(http,config,history,question,effort,done){
  const {url,key,model}=config
  if(!/^https:\/\/[^\s]+$/.test(url)||!key||!model) return done('请检查 API 配置')
  const body={model,stream:false,messages:history.slice(-8).concat({role:'user',content:question})}
  if(effort) body.reasoning_effort=effort
  let settled=false
  function finish(error,text){if(settled)return;settled=true;clearTimeout(timer);done(error,text)}
  const timer=setTimeout(()=>finish('请求超时，请重试'),60000)
  try{
    http.request({url,method:'POST',header:{Authorization:'Bearer '+key,'Content-Type':'application/json'},data:JSON.stringify(body)},res=>{
      try{
        let value=res.result===undefined?res:res.result
        if(typeof value==='string')value=JSON.parse(value)
        const text=value.choices[0].message.content
        if(typeof text!=='string'||!text.trim())throw Error()
        finish(null,text)
      }catch(e){finish('未收到回答，请检查模型与接口')}
    })
  }catch(e){finish('请求未发出')}
}
