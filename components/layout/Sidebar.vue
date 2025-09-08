<script setup>
    const flag = ref(1)
    
</script>

<template>
    <img style="cursor: pointer;" :style="{opacity: flag ? '0' : '100'}" class="z-50 fixed mt-[30px] mr-3 h-[25px]" @click.prevent="flag = !flag" src="/public/images.png" alt="">
    <!-- <a class="p-2 h-4 mt-2" style="cursor: pointer;" @click.prevent="flag = !flag">icon</a> -->
    <div :style="{right: flag ? '0' : '-800px'}" class="relative w-full h-full md:w-[300px] md:h-[500px] mx-auto transition-all duration-500 ease-in-out dark:bg-gray-800 dark:text-white">
        <button class="absolute left-8 top-6 text-xl" @click.prevent="flag = false">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
        </button>
        <nuxt-link class="flex p-3 pr-[30px] mt-[80px] gap-3 hover:bg-blue-600 rounded hover:text-white items-center" to="/">
            
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>

            صفحه اصلی
        </nuxt-link>
        <hr>
        <nuxt-link class="flex p-3 pr-[30px] mt-3 gap-3 hover:bg-blue-600 rounded hover:text-white" to="/posts">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
            </svg>

            پست ها
        </nuxt-link>
        <hr>
        <nuxt-link class="flex p-3 pr-[30px] mt-3 gap-3 hover:bg-blue-600 rounded hover:text-white" to="/posts/create">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 10.5v6m3-3H9m4.06-7.19-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
            </svg>

            پست جدید
        </nuxt-link>
        <hr>
        <nuxt-link class="flex p-3 pr-[30px] mt-3 gap-3 hover:bg-blue-600 rounded hover:text-white" to="/chart">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
            </svg>

            آمار بازدید
        </nuxt-link>
        <hr>
        <nuxt-link class="flex p-3 pr-[30px] mt-3 gap-3 hover:bg-blue-600 rounded hover:text-white" to="/formbuilder">فرم ساز</nuxt-link>
        <hr>
            <nuxt-link class="flex p-3 pr-[30px] mt-3 gap-3 hover:bg-blue-600 rounded hover:text-white" to="/iranmap">هیت مپ ایران</nuxt-link>
        <hr>
    </div>
</template>

<style scoped>
div{
    margin-top: 30px;
    box-shadow: -5px 0 10px rgba(0, 0, 0, 0.3);
    border-radius: 20px;
}
</style>