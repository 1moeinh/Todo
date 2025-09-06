<script setup>
import Sidebar from '~/components/layout/Sidebar.vue';
import Header from '~/components/layout/Header.vue';

</script>

<template>
    <div>
        <Header />
        <div class="flex">
            <Sidebar />
            <slot />
        </div>
    </div>
</template>
