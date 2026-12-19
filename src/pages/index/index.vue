<template>
  <div class="container">
    <text class="title">API PROBE</text>
    <text class="line">falcon: {{ falconKeys }}</text>
    <text class="line">jsapi: {{ jsapiKeys }}</text>
    <text class="btn" @click="tap">tap ++</text>
    <text class="count">count = {{ count }}</text>
  </div>
</template>
<script>
export default {
  name: 'index',
  data() {
    return { falconKeys: '', jsapiKeys: '', count: 0 }
  },
  created() {
    this.probe()
  },
  methods: {
    probe() {
      try {
        const f = typeof $falcon !== 'undefined' ? $falcon : null
        const fk = f ? Object.keys(f).sort().join(',') : 'NO $falcon'
        const j = f && f.jsapi ? f.jsapi : null
        const jk = j ? Object.keys(j).sort().join(',') : 'NO jsapi'
        const gk = Object.keys(globalThis).sort().join(',')
        this.falconKeys = fk
        this.jsapiKeys = jk
        console.log('[PROBE] falcon=' + fk)
        console.log('[PROBE] jsapi=' + jk)
        console.log('[PROBE] global=' + gk)
      } catch (e) {
        console.log('[PROBE] err ' + e)
      }
    },
    tap() { this.count = this.count + 1 }
  }
}
</script>
<style lang="less" scoped>
.container { width: 100vw; height: 100vh; flex-direction: column; background-color: #1a1b1f; padding: 2vh; }
.title { color: #e3e3e3; font-size: 8vh; font-weight: bold; }
.line { color: #8e918f; font-size: 5vh; margin-top: 1vh; }
.btn { color: #00ff88; font-size: 7vh; margin-top: 2vh; }
.count { color: #c2e7ff; font-size: 7vh; }
</style>
