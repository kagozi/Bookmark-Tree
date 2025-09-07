<script setup>
import { ref } from 'vue'
import { saveTags } from '../services/storage.js'

const props = defineProps({
  bookmarkId: String,
  savedTags: { type: Array, default: () => [] }
})

const tags = ref([...props.savedTags])
const newTag = ref("")

function addTag() {
  if (!newTag.value.trim()) return
  tags.value.push(newTag.value.trim())
  saveTags(props.bookmarkId, tags.value)
  newTag.value = ""
}

function removeTag(index) {
  tags.value.splice(index, 1)
  saveTags(props.bookmarkId, tags.value)
}
</script>

<template>
  <div class="flex items-center space-x-1 text-xs">
    <span v-for="(tag, i) in tags" :key="i" class="bg-gray-200 dark:bg-gray-700 px-1 rounded">
      {{ tag }}
      <button @click="removeTag(i)" class="ml-1 text-red-500">x</button>
    </span>
    <input
      v-model="newTag"
      @keyup.enter="addTag"
      placeholder="Add tag"
      class="w-16 p-0.5 border rounded dark:bg-gray-800"
    />
  </div>
</template>
