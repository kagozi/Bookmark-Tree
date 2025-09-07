<script setup>
import { ref, onMounted } from 'vue'

const isDark = ref(false)

onMounted(() => {
  isDark.value = localStorage.theme === "dark"
  document.documentElement.classList.toggle("dark", isDark.value)
})

function toggleDark() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle("dark", isDark.value)
  localStorage.theme = isDark.value ? "dark" : "light"
}
</script>

<template>
  <button @click="toggleDark" class="px-2 py-1 border rounded text-sm">
    {{ isDark ? "🌙" : "☀️" }}
  </button>
</template>
