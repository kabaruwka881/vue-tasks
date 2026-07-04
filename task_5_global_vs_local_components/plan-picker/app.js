let PlanItem = {
  template: '#plan-template',
  props: {
    label: { type: String, required: true }
  }
}

let PlanBoard = {
  components: { plan: PlanItem },
  template: '#plan-picker-template',
  data(){
    return {
      coffeePlans: ['The Single', 'The Curious', 'The Addict']
    }
  }
}

const coffeeApp = Vue.createApp({
  components: { PlanPicker: PlanBoard }
})
.mount('#app')
