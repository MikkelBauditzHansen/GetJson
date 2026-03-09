const baseUri = "http://jsonplaceholder.typicode.com/todos"

Vue.createApp({
    data() {
        return {
            todos: [],
            error: null,
            userId: ""
        }
    },

    async created() {
        console.log("created() called")
        this.getTodos(baseUri)
    },

    methods: {

        async getTodos(uri) {
            try {
                const response = await axios.get(uri)
                this.todos = response.data
                this.error = null
            }
            catch (ex) {
                this.todos = []
                this.error = ex.message
            }
        },

        cleanList() {
            this.todos = []
            this.error = null
        },

        async getByUserId(uid) {
            if (uid == null || uid == "") {
                this.error = "No user id..."
                this.todos = []
            } else {
                const uri = baseUri + "?userId=" + uid
                console.log("getByUserId: " + uri)
                this.getTodos(uri)
            }
        }
    }

}).mount("#app")