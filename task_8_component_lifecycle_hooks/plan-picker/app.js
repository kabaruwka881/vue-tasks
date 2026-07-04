let PlanOption = {
  template: '#plan-picker-item-template',
  props: {
    label: { type: String, required: true },
    active: { type: Boolean, default: false },
  },
  methods:{
    pick(){
      this.$emit('pick', this.label)
    }
  }
}

let PlanBoard = {
  components: { 'plan-picker-item': PlanOption },
  template: '#plan-picker-template',
  data(){
    return {
      coffeePlans: ['The Single', 'The Curious', 'The Addict'],
      chosenPlan: null
    }
  },
  methods:{
    choosePlan(option){
      this.chosenPlan = option
    }
  }
}

const coffeeApp = Vue.createApp({
  components: { PlanPicker: PlanBoard }
})
.mount('#app')
