<script setup>


    const pageTitle = useState('pageTitle')
    pageTitle.value = 'صفحه اصلی'

    useHead({title: 'Index Page'})

</script>


<template>
    <div class="sm:w-[1200px] mx-auto my-[30px] dark:text-white">
        <slider />
    </div>
</template>

<style>

    .card{
        margin: 30px auto;
        border-radius: 20px;
        box-shadow: -5px 0 20px rgba(0, 0, 0, 0.3);
    }

</style>