<script setup>
import CreatePostForm from '~/components/post/postCreateForm.vue';

    useHead({
        title:'Create Post Page'
    })
</script>

<template>
    <div class="p-4 sm:w-[1200px] mx-4 card dark:bg-gray-800 dark:text-white">
        <h1 class="p-4 dark:text-white">ایجاد پست جدید</h1>
        <hr>
        <CreatePostForm/>
    </div>
</template>