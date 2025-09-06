<script setup>
import FormPreview from '~/components/formBuilder/formPreview.vue';
import MainPage from '~/components/formBuilder/fromBuilder.vue';


const pageTitle = useState('pageTitle')
pageTitle.value = 'فرم ساز'

</script>

<template>
    <div class="sm-w-[1200px] bg-white dark:bg-gray-700 mx-auto card">
        <MainPage/>
        <FormPreview/>
    </div>
</template>