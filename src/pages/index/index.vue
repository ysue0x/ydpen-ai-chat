<template>
  <div class="container">
    <text class="title">MODULES</text>
    <text class="out">{{ result }}</text>
  </div>
</template>
<script>
function chunkLog(tag, s) {
  let i = 0
  while (i < s.length) {
    console.warn(tag + '[' + i + '] ' + s.slice(i, i + 90))
    i += 90
  }
}
export default {
  name: 'index',
  data() { return { result: 'init' } },
  created() {
    try {
      const f = $falcon
      chunkLog('[MOD] falcon=', Object.keys(f).sort().join(','))
      let m = f._modules
      chunkLog('[MOD] _modules=', m ? Object.keys(m).sort().join(',') : String(m))
      chunkLog('[MOD] loadModule=', String(f.loadModule))
      const names = ['logManager', 'buttonEventManager', 'brightness', 'gsensor', 'ocr', 'Ocr', 'scan', 'camera', 'cameraManager', 'device', 'system', 'input', 'keyboard', 'record', 'speech', 'tts', 'wifi', 'soundPlayer', 'event', 'events', 'util']
      for (let i = 0; i < names.length; i++) {
        try {
          const r = f.loadModule(names[i])
          let ks = ''
          if (r && typeof r === 'object') ks = Object.keys(r).join(',')
          console.warn('[MOD] loadModule(' + names[i] + ') => ' + typeof r + ' ' + ks)
        } catch (e) {
          console.warn('[MOD] loadModule(' + names[i] + ') ERR ' + e)
        }
      }
      this.result = 'done'
    } catch (e) {
      this.result = 'EX ' + e
      console.warn('[MOD] EX ' + e)
    }
  }
}
</script>
<style lang="less" scoped>
.container { width: 100vw; height: 100vh; flex-direction: column; background-color: #1a1b1f; padding: 2vh; }
.title { color: #e3e3e3; font-size: 8vh; font-weight: bold; }
.out { color: #c2e7ff; font-size: 5vh; }
</style>
