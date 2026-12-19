<template>
  <div class="container">
    <text class="title">JSAPI FULL</text>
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
      const j = $falcon.jsapi
      const keys = Object.keys(j).sort()
      chunkLog('[JSAPI]', keys.join(','))
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i]
        try {
          const v = j[k]
          let sub = ''
          if (v && typeof v === 'object') sub = Object.keys(v).join(',')
          console.warn('[JSAPI] ' + k + ' type=' + typeof v + ' sub=' + sub)
        } catch (e) {
          console.warn('[JSAPI] ' + k + ' err ' + e)
        }
      }
      this.result = 'count=' + keys.length
    } catch (e) {
      this.result = 'EX ' + e
      console.warn('[JSAPI] EX ' + e)
    }
  }
}
</script>
<style lang="less" scoped>
.container { width: 100vw; height: 100vh; flex-direction: column; background-color: #1a1b1f; padding: 2vh; }
.title { color: #e3e3e3; font-size: 8vh; font-weight: bold; }
.out { color: #c2e7ff; font-size: 5vh; }
</style>
