const counterApp = Vue.createApp({

})
.component('click-counter', {
  template: '<button @click="clicks++">{{clicks}}</button>',
  data(){
    return {
      clicks: 0
    }
  }
})
.mount('#app')
