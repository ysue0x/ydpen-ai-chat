<template>
  <div class="container">
    <text class="title">HTTP PROBE 2</text>
    <text class="out">{{ result }}</text>
    <text class="btn" @click="run">run</text>
  </div>
</template>
<script>
export default {
  name: 'index',
  data() { return { result: 'init...' } },
  created() { this.run() },
  methods: {
    run() {
      const self = this
      try {
        const j = $falcon.jsapi
        const h = j.http
        const lines = []
        lines.push('typeof h=' + (typeof h))
        lines.push('keys(h)=' + Object.keys(h || {}).join(','))
        lines.push('typeof h.request=' + (typeof (h && h.request)))
        lines.push('arity=' + (h && h.request ? h.request.length : -1))
        lines.push('typeof j["http.request"]=' + typeof j['http.request'])
        lines.push('keys(j)=' + Object.keys(j).join(','))
        self.result = lines.join(' | ')
        for (let i = 0; i < lines.length; i++) console.warn('[P2] ' + lines[i])
      } catch (e) {
        self.result = 'EX ' + e
        console.warn('[P2] EX ' + e)
      }
    }
  }
}
</script>
<style lang="less" scoped>
.container { width: 100vw; height: 100vh; flex-direction: column; background-color: #1a1b1f; padding: 2vh; }
.title { color: #e3e3e3; font-size: 8vh; font-weight: bold; }
.out { color: #c2e7ff; font-size: 4.4vh; margin-top: 1vh; }
.btn { color: #00ff88; font-size: 7vh; }
</style>
