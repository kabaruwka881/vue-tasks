const counterApp = Vue.createApp({

})
.component('click-counter', {
  template: '#click-counter-template',
  data(){
    return {
      clicks: 0
    }
  }
})
.mount('#app')
