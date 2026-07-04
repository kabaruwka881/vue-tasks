const coffeeApp = Vue.createApp({
  data(){
    return {
      coffeePlans: ['The Single', 'The Curious', 'The Addict']
    }
  }
})
.component('plan', {
  template: '#plan-template',
  props: {
    label: { type: String, required: true }
  }
})
.mount('#app')
