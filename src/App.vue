<script setup>
import Sidebar from './components/Sidebar.vue'
import BookmarkList from './components/BookmarkList.vue'
import ThemeToggle from './components/ThemeToggle.vue'
</script>

<template>
  <div class="flex h-[600px] w-[450px] bg-white dark:bg-gray-900 text-black dark:text-white">
    <Sidebar />
    <div class="flex-1 flex flex-col w-[250px] min-w-[200px]">
      <header class="flex items-center justify-between p-2 border-b dark:border-gray-700">
        <h1 class="font-bold">Bookmark Manager</h1>
        <ThemeToggle />
      </header>
      <BookmarkList class="w-full flex-1 overflow-y-auto" />
    </div>
  </div>
</template>
