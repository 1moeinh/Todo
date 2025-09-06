<script setup>
const isDark = ref(false)

function toggleDark() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
}
</script>

<template>
  <button @click="toggleDark">
    {{ isDark ? 'Dark Mode' : 'Light Mode' }}
  </button>
</template>
