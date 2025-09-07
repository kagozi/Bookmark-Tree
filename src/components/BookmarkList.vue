<!-- src/components/BookmarkList.vue -->
<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { getBookmarks } from '../services/bookmarks.js'
import { getTags } from '../services/storage.js'

const tree = ref([])
const tags = reactive({})
const search = ref("")

onMounted(async () => {
  tree.value = await getBookmarks()
  Object.assign(tags, await getTags())
})

function flattenBookmarks(nodes) {
  const out = []
  const stack = [...(nodes || [])]
  while (stack.length) {
    const n = stack.shift()
    if (!n) continue
    if (n.url) out.push(n)
    if (Array.isArray(n.children)) stack.unshift(...n.children)
  }
  return out
}

const all = computed(() => flattenBookmarks(tree.value?.[0]?.children || []))

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return all.value

  return all.value.filter(bm => {
    const inText =
      (bm.title || '').toLowerCase().includes(q) ||
      (bm.url || '').toLowerCase().includes(q)
    return inText 
    // const tagText = (tags[bm.id] || []).join(", ").toLowerCase()
    // return inText || tagText.includes(q)
  })
})
</script>

<template>
  <div class="p-3">
    <input
      v-model="search"
      type="text"
      placeholder="🔍 Search bookmarks or tags..."
      class="w-full p-2 mb-3 rounded border dark:bg-gray-800 dark:border-gray-600"
      aria-label="Search bookmarks or tags"
    />

    <ul class="space-y-2">
      <li v-for="bm in filtered" :key="bm.id" class="flex justify-between items-center">
        <a v-if="bm.url" :href="bm.url" target="_blank"
           class="text-blue-500 hover:underline truncate max-w-[200px]">
          {{ bm.title || bm.url }}
        </a>
      </li>
    </ul>

    <p v-if="filtered.length === 0" class="text-sm text-gray-500 mt-4">
      No bookmarks found.
    </p>
  </div>
</template>

