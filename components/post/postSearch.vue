<script setup>
import { useGetPost } from '~/stores/api/Post';

    const searchWords = ref('')
    const post = useGetPost()
    onBeforeMount(() => {
        post.getPost()
    })
    const resault = computed(()=>{
        return post.posts.filter(post => post.title.includes(searchWords.value))
    })

    const emit = defineEmits(['close'])
    const props = defineProps({
        openModal:{
            required: true
        }
    })
</script>

<template>
    <div v-if="props.openModal">
        <div class="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
            <div class="rounded shadow-xl w-[600px] h-[500px] bg-white items-center overflow-auto dark:bg-gray-700">
                <div class="m-4 flex flex-col justify-center items-center">
                    <div class="flex items-center justify-center mx-4">
                        <button @click="emit('close')" class="ml-4 border p-2 px-3">✖</button>
                        <input v-model="searchWords" class="w-[400px] h-[40px] border focus:outline-none dark:text-black" type="text" placeholder="....search in posts">
                        <div class="border p-[7px]">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                            </svg>
                        </div>
                    </div>
                
                    <div v-if="searchWords" class="w-full">
                        <h2 class="p-4">نتایج جستجو :</h2>
                        <div class="flex grid grid-cols-2 gap-8 mt-4 justify-center">
                            <div v-if="resault.length" class="relative border rounded sm:w-full h-[210px] " v-for="value in resault">
                                <p class="px-4 py-2">پست {{ value.id }}</p>
                                <hr>
                                <h4 dir="ltr" class="p-3">Title :</h4>
                                <p dir="ltr" class="px-3">{{ value.title }}</p>
                                <nuxt-link class="absolute px-4 py-2 text-blue-600 bottom-0" :to="`posts/${value.id}`">مشاهده بیشتر</nuxt-link>
                                <button @click="deletePost(value.id)" class="absolute px-4 py-2 text-red-600 left-0 bottom-0" >حذف</button>
                            </div>
                            <div v-else class="flex justify-center">
                                نتیجه ای یافت نشد!!!
                            </div>
                        </div>
                    </div>
                    <hr>
                </div>
            </div>
        </div>
    </div>
    
</template>