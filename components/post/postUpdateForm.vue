<script setup>
import { useToast } from 'vue-toastification';

const isOpen = ref(false)
const title = ref('')
const description = ref('')
const toast = useToast()
function formSubmit(){
    if(!title.value || !description.value){
        toast.error('!!! لطفا فیلد ها را پر کنید')
    }else{
        toast.success('پست با موفقیت به روزرسانی شد')
        isOpen.value = false
    }
}
</script>


<template>
    <div>
        <button @click="isOpen = !isOpen" class="p-3 bg-yellow-500 text-white rounded">ویرایش</button>
        <div v-if="isOpen">
            <div class="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
                <div class="rounded shadow-xl w-[500px] h-[500px] bg-white items-center dark:bg-gray-700">
                    <button class="p-4" @click="isOpen = !isOpen">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <div class="border rounded h-[400px] py-4 m-3 flex justify-center text-center items-center">
                        <form @submit.prevent="formSubmit" action="">
                            <h3 class="mb-12 text-xl">Update Form</h3>

                            <label for="">Title : </label>
                            <input v-model="title" class="border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3 dark:text-black" type="text">
                            <br>
                            <label for="">Description : </label>
                            <input v-model="description" class="border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 my-3 dark:text-black" type="text" name="" id="">
                            <br>
                            <button type="submit" class="bg-blue-500 p-3 rounded text-white hover:bg-blue-700 transition:transform ease:all duration-300">تایید</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>