<script setup>
import { useToast } from 'vue-toastification'
import { useGetPost } from '~/stores/api/Post'
import PostSearch from './postSearch.vue'
    const isOpen = ref(false)
    const post = useGetPost()
    onBeforeMount(() => {
        post.getPost()
    })
    const toast = useToast()
    function deletePost(id){
        post.paginated = post.paginated.filter(post=> post.id != id)
        toast.success('پست با موفقیت حذف شد')
    }


    const flag = ref(false)
    
</script>

<template>
    <div class="flex justify-between items-center mb-4">
        <h1 class="p-1">لیست پست ها</h1>
        <div>
            <button class="bg-blue-500 rounded p-2 ml-2 text-white" @click="flag = !flag">فیلتر </button>
            <button class="bg-blue-500 rounded p-2 text-white" @click="isOpen = !isOpen" >جستجو</button>
        </div>
    </div>
    
    <PostFilter v-if="flag" :openModal = "flag" @close="flag = false"/>
    <PostSearch v-if="isOpen" :openModal = "isOpen" @close="isOpen = false"/>
    <hr>
    <div class="flex grid-cols-3 md:grid-cols-3 grid gap-6 mt-4 justify-center">
        <div class="relative border rounded sm:w-full h-[200px]" v-for="value in post.paginated">
            <p class="px-4 py-2">پست {{ value.id }}</p>
            <hr>
            <h4 dir="ltr" class="p-3">Title :</h4>
            <p dir="ltr" class="px-3">{{ value.title }}</p>
            <nuxt-link class="absolute px-4 py-2 text-blue-600 bottom-0" :to="`posts/${value.id}`">مشاهده بیشتر</nuxt-link>
            <button @click="deletePost(value.id)" class="absolute px-4 py-2 text-red-600 left-0 bottom-0" >حذف</button>
        </div>
    </div>
    <div class="relative mt-1">
        <button class="mr-4 ml-4 px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 transition" @click.prevent="post.pre">قبلی</button>
        <span >{{ post.currentPage }} از {{ post.totalPages }}</span>
        <button class="mt-4 mr-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 transition" @click.prevent="post.next">بعدی</button>
    </div>
</template>