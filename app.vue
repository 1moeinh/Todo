<script setup>
  useHead({
    htmlAttrs: {
        dir: 'rtl'
      },
      
    bodyAttrs: {
      class: 'bg-white dark:bg-gray-900',
    },
  })
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
