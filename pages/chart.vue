<script setup>
const pageTitle = useState('pageTitle')
pageTitle.value = 'صفحه آمار و بازدید ها'
</script>

<template>
    <div class="card w-[1150px] flex justify-center dark:bg-gray-800 dark:text-white">
        <Chart />
    </div>
</template>