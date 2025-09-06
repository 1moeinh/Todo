<script setup>
import PostDetail from '~/components/post/postDetail.vue';

useHead({
    title: 'Single Page'
})
const pageTitle = useState('pageTitle')
pageTitle.value = `صفحه پست ${useRoute().params.id}`
</script>

<template>
    <div dir="ltr" class="relative p-4 sm:w-[1200px] h-auto mx-4 card dark:bg-gray-800 dark:text-white">

        <PostDetail :id="useRoute().params.id" />
    </div>
    
</template>
