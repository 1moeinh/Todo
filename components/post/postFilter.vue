<script setup>
import { useGetPost } from '~/stores/api/Post';

    const activeTag = ref('')
    const post = useGetPost()
    onBeforeMount(() => {
        post.getPost()
    })
    const activator = computed(()=>{
        return post.posts.filter(post => post.tags.includes(activeTag.value))
    })


    const Tags = ['علم', 'تکنولوژی', 'ورزش', 'سفر', 'آشپزی']
    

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
            <div class="rounded shadow-xl w-[700px] h-[600px] bg-white items-center overflow-auto dark:bg-gray-700">
                <div class="m-4 flex flex-col justify-center items-center">
                    <div class="flex items-center justify-center mx-4">
                        <button @click="emit('close')" class="ml-4 border p-2 px-3">✖</button>
                        <span> تگ ها :</span>
                        <button v-for="value in Tags" class="p-2 mx-2 rounded" @click = "activeTag = value" :class="activeTag == value ? 'bg-blue-400' : 'bg-gray-300 dark:bg-gray-500'">{{ value }}</button>
                    </div>
                
                    <div v-if="activeTag" class="w-full">
                        <h2 class="p-4">نتایج فیلتر :</h2>
                        <div class="flex grid grid-cols-2 gap-8 mt-4 justify-center">
                            <div v-if="activator.length" class="relative border rounded sm:w-full h-[270px]" v-for="value in activator">
                                <p class="px-4 py-2">پست {{ value.id }}</p>
                                <hr>
                                <h4 dir="ltr" class="p-3">Title :</h4>
                                <p dir="ltr" class="px-3">{{ value.title }}</p>
                                <h6 dir="ltr" class="p-3">Tags :</h6>
                                <div class="flex gap-8">
                                    <p class="dark:bg-gray-600 bg-gray-200 rounded p-2 mr-2" v-for="tag,i in value.tags">{{ tag }}</p>
                                </div>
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