<script setup>
import { useToast } from 'vue-toastification'


    const props = defineProps({
        id:{
            required: true
        }
    })
    const flag = ref(false)
    const isOpen = ref(false)
    const toast = useToast()
    const comments = ref([])
    const text = ref('')
    const replyText = ref('')
    function addcomments (){
        if(text.value){
            comments.value.push({
                id: Date.now(),
                postID: props.id,
                text:text.value,
                replies:[]
            })
            text.value=''
            flag.value = !flag.value
        }
        else{
            toast.error('لطفا فیلد ها را پر کنید')
        }
    }

    function addreplies (commentsId){
        const comment = comments.value.find(i => i.id === commentsId)
        if(comment){
            comment.replies.push({id: Date.now(),text:replyText.value})
            isOpen.value = !isOpen.value
            replyText.value = ''
        }
        else{
            toast.error('لطفا فیلد های خالی را پر کنید')
        }
    }

</script>


<template>
    <hr>
    <div class="p-4">
        
        <div class="flex justify-between items-center">
            <h1 class="text-xl">Comments :</h1>
            <button @click="flag = !flag" class="bg-blue-600 p-2 ml-4 text-white rounded">Add Comment</button>
        </div>
        <div v-if="flag">
            <div class="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
                <div class="rounded shadow-xl w-[500px] h-[500px] bg-white items-center dark:bg-gray-700">
                    <button class="p-4" @click="flag = !flag">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <div class="border rounded h-[400px] py-4 m-3 flex justify-center items-center">
                        <form @submit.prevent="addcomments" action="">
                            <h3 class="mb-12 text-xl text-center">Comment Form</h3>
                            <label for="">Description : </label>
                            <textarea v-model="text" dir="rtl" placeholder="لطفا نظر خود را وارد کنید...." class="block border rounded dark:text-black my-4 w-[400px] h-[200px] resize-none outline-none focus:ring-2 focus-ring-blue-600" name="" id=""></textarea>
                            <button type="submit" class="bg-blue-500 p-3 rounded text-white hover:bg-blue-700 transition:transform ease:all duration-300">تایید</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        <div dir="rtl" class="mr-4 mt-4 w-full h-[350px] overflow-auto bg-gray-200 dark:bg-gray-700 rounded mb-4 p-4">
            <div v-for="value in comments">
                <div class="bg-gray-300 dark:bg-gray-600 my-2 p-4 rounded">
                    <h2 class="mb-2 text-lg">متن نظر : </h2>
                    <p>{{value.text}}</p>
                    <!-- <PostReply :commentId ="value.id" :commentText="value.text" :comments="comments.value"/> -->
                    
                    <div v-if="isOpen">
                        <div class="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
                            <div class="rounded shadow-xl w-[500px] h-auto bg-white items-center dark:bg-gray-700">
                                <button class="p-4" @click="isOpen = !isOpen">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                                    </svg>
                                </button>
                                <div dir="ltr" class="border rounded h-auto py-4 m-3 flex justify-center items-center">
                                    <form @submit.prevent="addreplies(value.id)" action="">
                                        <h3 class="mb-12 text-xl text-center">Reply Form</h3>
                                        <label for="">Comment :</label>
                                        <textarea :value="value.text" disabled class="resize-none block block border rounded dark:text-black my-4 w-full h-[100px] overflow-auto" name="" id=""></textarea>
                                        <br>
                                        <label for="">Description : </label>
                                        <textarea v-model="replyText" dir="rtl" placeholder="لطفا دیدگاه خود را وارد کنید...." class="block border rounded dark:text-black my-4 w-[400px] h-[200px] resize-none outline-none focus:ring-2 focus-ring-blue-600" name="" id=""></textarea>
                                        <button type="submit" class="bg-blue-500 text-end p-3 rounded text-white hover:bg-blue-700 transition:transform ease:all duration-300">تایید</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-if="value.replies.length" class="mr-8 my-4">
                        <h2 class="text-lg mb-4">دیدگاه ها : </h2>
                        <div class="my-3" v-for="data,i in value.replies">{{i+1 +'- '+ data.text }}</div>
                    </div>
                    <button @click="isOpen = !isOpen" class="bg-blue-600 p-2 rounded m-2">پاسخ</button>
                </div>
            </div>
        </div>
    </div>
    
</template>