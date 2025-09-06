<script setup>
const pageTitle = useState('pageTitle')
</script>

<template>
    <div class="bg-blue-500 sm:w-full text-white p-4 flex gap-20 items-center justify-center">
        <img class="w-[100px] mr-4" src="/assets/image/logo/logo-green-black.png" alt="">
        <div>{{pageTitle}}</div>
        <DarkMode />
    </div>
</template>

<style scoped>
</style>