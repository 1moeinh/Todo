<script setup>
import PostList from '~/components/post/postList.vue';
    const pageTitle = useState('pageTitle')
    pageTitle.value = 'صفحه پست ها'
    useHead({
        title:'Post Page'
    })
</script>


<template>
    <div class="p-4 sm:w-[1200px] card dark:bg-gray-800 dark:text-white">
        <PostList />
    </div>
</template>

