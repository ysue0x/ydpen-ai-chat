<template>
  <div class="container">
    <text class="title">NATIVE MODS</text>
    <text class="out">{{ result }}</text>
  </div>
</template>
<script>
export default {
  name: 'index',
  data() { return { result: 'init' } },
  created() {
    const f = $falcon
    const names = ['buttonEvent', 'brightness', 'gsensor', 'soundPlayer', 'volume', 'wifi', 'battery', 'systemInfo', 'bluetooth', 'ota', 'resource', 'strUtils', 'pin', 'headset', 'logManager', 'record', 'capt', 'ocr']
    console.warn('[NM] typeof __loadModuleDefault=' + String(f.__loadModuleDefault))
    for (let i = 0; i < names.length; i++) {
      const n = names[i]
      try {
        const m = f.__loadModuleDefault(n)
        let ks = ''
        if (m && (typeof m === 'object' || typeof m === 'function')) {
          ks = Object.keys(m).join(',')
        }
        console.warn('[NM] ' + n + ' => ' + typeof m + ' :: ' + ks)
      } catch (e) {
        console.warn('[NM] ' + n + ' ERR ' + e)
      }
    }
    this.result = 'done'
  }
}
</script>
<style lang="less" scoped>
.container { width: 100vw; height: 100vh; flex-direction: column; background-color: #1a1b1f; padding: 2vh; }
.title { color: #e3e3e3; font-size: 8vh; font-weight: bold; }
.out { color: #c2e7ff; font-size: 5vh; }
</style>
