<script setup>
import { useToast } from 'vue-toastification';

const toast = useToast()
const route = useRouter()
const title = ref('')
const body = ref('')
function validation(){
    if(!title.value || !body.value){
        toast.error('!!! لطفا فیلد ها را پر کنید')
    }else{
        toast.success('successfull')
        title.value = ''
        body.value = ''
        setTimeout(() => {
            route.push('/posts')
        }, 1000);
    }
}
</script>


<template>
    <div dir="ltr" class="border rounded flex justify-center items-center text-center py-4 w-[400px] h-[350px] pt-8 mx-auto my-8">
        <form action="" @submit.prevent="validation">
            <h1 class="mx-auto text-xl mb-4 py-4">Create Post</h1>
            <div class="block py-4">
                <label for="">Title : </label>
                <input v-model="title" class="border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" type="text">
            </div>
            <div class="py-4 mb-8">
                <label for="">Description : </label>
                <input v-model="body" class="border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" type="text">
            </div>
            <button class="bg-blue-500 p-2 rounded text-white hover:bg-blue-700 transition:transform ease:all duration-300">submit</button>
        </form>
    </div>
</template>