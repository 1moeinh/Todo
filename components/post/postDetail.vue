<script setup>
import { useGetPost } from '~/stores/api/Post';
import PostUpdate from './postUpdateForm.vue';

const props = defineProps({
    id:{require: true}
})
const getPost = useGetPost()

onBeforeMount(async () => {
  await getPost.singlePost(props.id)  
  await getPost.getPost()
})

// const result = getPost.posts.filter(post => {
//   return (
//     post.id !== getPost.singlePost.id &&
//     post.tags.some(tag => getPost.singlePost.tags.includes(tag))
//   )
// })

const result = getPost.posts.filter(post => {
  const singleTags = getPost.singlePost?.tags
  if (!singleTags || !Array.isArray(singleTags)) return false
  return (
    post.id !== getPost.singlePost.id &&
    Array.isArray(post.tags) &&
    post.tags.some(tag => singleTags.includes(tag))
  )
})

const firstPosts = result.slice(0,3)
</script>


<template>
    <div>
        <div class="p-4">
            <h1 class="text-xl">Title :</h1>
            <h3 class="mt-4">{{ getPost.singlePost.title }}</h3>
        </div>
        <hr>
        <div class="p-4">
            <h4 class="text-xl">Description :</h4>
            <p class="mt-8">{{ getPost.singlePost.body }}</p>
        </div>
        <hr>
        <div class="p-4">
            <div class="flex">
                <h4 class="text-xl">Tags :</h4>
                <p class="mt-8 mx-2 dark:bg-gray-600 bg-gray-200 rounded p-2" v-for="value,i in getPost.singlePost.tags">{{ value}}</p>
            </div>
        </div>
        <hr>
        <div class="p-4">
            <h2 class="text-xl">Related Posts :</h2>
            <div class="flex grid-cols-3 md:grid-cols-3 grid gap-6 mt-4 justify-center">
                <div class="relative border rounded sm:w-full h-[250px]" v-for="value in firstPosts">
                    <p class="px-4 py-2">پست {{ value.id }}</p>
                    <hr>
                    <h4 dir="ltr" class="p-3">Title :</h4>
                    <p dir="ltr" class="px-3">{{ value.title }}</p>
                    <h4 dir="ltr" class="p-3">Tags :</h4>
                    <div class="flex">
                        <p dir="ltr" class="px-3 dark:bg-gray-600 bg-gray-200 rounded mx-1 p-2" v-for="tag in value.tags">{{ tag }}</p>
                    </div>
                    <nuxt-link class="absolute px-4 py-2 text-blue-600 bottom-0 right-0" to="#">مشاهده بیشتر</nuxt-link>
                </div>
            </div>
        </div>
        <PostComment :id="props.id" />
        <div class="flex gap-3 justify-end">
            <PostUpdate />
            <nuxt-link class=" p-3 bg-blue-600 text-white rounded" to="/posts">بازگشت</nuxt-link>
        </div>
    </div>
    
</template>