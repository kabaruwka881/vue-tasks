const slotsApp = Vue.createApp({

})
.component('todo-item', {
  template: '#todo-item-template',
  data(){
    return {
      completed: false
    }
  }
})
.mount('#app')
