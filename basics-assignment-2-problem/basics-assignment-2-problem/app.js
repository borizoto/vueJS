const app = Vue.createApp({
    data() {
        return {
            outputOnInput: '',
            outputOnEnter: ''
        }
    },
    methods: {
        showAlert() {
            alert('You have clicked the alert button!');
        },
        showUserInput(event) {
            this.outputOnInput = event.target.value;
        },
        showUserInputEnter(event) {
            this.outputOnEnter = event.target.value;
        }
    }
});

app.mount('#assignment')