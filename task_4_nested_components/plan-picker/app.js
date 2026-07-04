const coffeeApp = Vue.createApp({})
.component('plan', {
  template: '#plan-template',
  props: {
    label: { type: String, required: true }
  }
})
.component('plan-picker', {
  template: '#plan-picker-template',
  data(){
    return {
      coffeePlans: ['The Single', 'The Curious', 'The Addict']
    }
  }
})
.mount('#app')
