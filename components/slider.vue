<template>
    <div class="relative w-full overflow-hidden rounded-lg shadow-xl ml-4">
      
      <div
        class="flex transition-transform duration-500"
        :style="{ transform: `translateX(${currentIndex * 100}%)` }"
      >
        <div v-for="(img, i) in slides" :key="i" class="min-w-full">
          <img :src="img" alt="" class="w-full h-full object-cover" />
        </div>
      </div>
  
      
      <button
        @click="prev"
        class="absolute right-2 top-1/2 -translate-y-1/2 bg-white dark:text-black px-3 py-1 rounded shadow"
      >
      ‹
      </button>
  
      
      <button
        @click="next"
        class="absolute left-2 top-1/2 -translate-y-1/2 bg-white dark:text-black px-3 py-1 rounded shadow"
      >
      ›
      </button>
    </div>
  </template>
  
  <script setup>
  
  const slides = [
    '/slider/1.webp',
    '/slider/2.jpg',
    '/slider/3.jpg'
  ]
  
  const currentIndex = ref(0)
  let timer = null
  
  function next() {
    if(currentIndex.value < 2){
        currentIndex.value +=1
    }else{
        currentIndex.value = 0
    }
  }
  function prev() {
    if(currentIndex.value > 0){
        currentIndex.value -= 1
    }else{
        currentIndex.value = 2
    }
  }
  
  onMounted(() => {
    timer = setInterval(next, 5000) // هر 5 ثانیه
  })
  onUnmounted(() => clearInterval(timer))
  </script>
  