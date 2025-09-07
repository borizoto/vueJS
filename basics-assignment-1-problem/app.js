const app = Vue.createApp({
    data() {
        return {
            name: 'Boris Kalapchiev',
            age: 26,
            img: 'https://www.yt-industries.com/thumbnail/a1/7d/29/1738833061/JEFFSY-29-AL-MY25-Core2-FrostBlue_Front.png_1280x1280.png?ts=1738833063'
        }
    },
    methods: {
        generateRandomNumber() {
            const percent = Math.random();

            if (percent < 0.5) {
                return 0;
            }

            return 1;
        },

        calculateAge() {
            return this.age + 5;
        }
    }
})

app.mount('#assignment')