import axios from "axios";
import { defineStore } from "pinia";


export const useGetPost = defineStore('Post',{
    state: ()=>({
        singlePost:[],
        posts:[],
        paginated:[],
        perPage:12,
        currentPage:1
    }),
    getters: {
        totalPages: (state) => Math.ceil(state.posts.length / state.perPage)
      },
    actions:{
        async getPost(){
            const { data } = await axios('https://jsonplaceholder.typicode.com/posts')
            this.posts = data.map(post => ({
                ...post,
                tags: this.generateTags(post)
              }))
            this.updatePaginate()
        },
        updatePaginate(){
            const start = (this.currentPage - 1) * this.perPage
            this.paginated = this.posts.slice(start, start + this.perPage)
        },
        next(){
            if ( this.currentPage < this.totalPages){
                this.currentPage ++
                this.updatePaginate()
            }
        },
        pre(){
            if (this.currentPage >1){
                this.currentPage --
                this.updatePaginate()
            }
        },
        generateTags(post) {
            const possibleTags = ['علم', 'تکنولوژی', 'ورزش', 'سفر', 'آشپزی']
            const count = Math.floor(Math.random() * 2) + 1
            const shuffled = possibleTags.sort(() => 0.5 - Math.random())
            return shuffled.slice(0, count)
          },
        async singlePost(id) {
            const {data} = await axios(`https://jsonplaceholder.typicode.com/posts/${id}`)
            this.singlePost = {
                ...data,
                tags: this.generateTags(data)
              }
        },
        
    }
})