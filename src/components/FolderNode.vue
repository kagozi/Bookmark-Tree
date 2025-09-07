<!-- src/components/FolderNode.vue -->
<script setup>
import { computed } from "vue";

// IMPORTANT for recursive self-reference
defineOptions({ name: "FolderNode" });

const props = defineProps({
  folder: { type: Object, required: true },
  expanded: { type: Object, required: true }, // reactive Set
  toggleExpand: { type: Function, required: true }
});

const isOpen = computed(() => props.expanded.has(props.folder.id));
const isFolder = computed(() => Array.isArray(props.folder.children) && props.folder.children.length > 0);
</script>

<template>
  <li>
    <!-- Folder button -->
    <button
      v-if="isFolder"
      class="flex items-center w-full text-left p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
      @click="toggleExpand(folder.id)"
      :aria-expanded="isOpen"
    >
      <span class="mr-2">
        <span class="inline-block transition-transform" :class="{ 'rotate-90': isOpen }">▶</span>
      </span>
      📁 {{ folder.title || "Untitled" }}
    </button>

    <!-- If a node is actually a bookmark (rare here), render differently -->
    <a
      v-else-if="folder.url"
      :href="folder.url"
      target="_blank"
      class="flex items-center w-full text-left p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-blue-600 underline truncate max-w-[200px]"
    >
      🔖 {{ folder.title || folder.url }}
    </a>

    <!-- Children (folders recursively; bookmarks are shown in the main list) -->
    <ul v-if="isFolder && isOpen" class="pl-6 mt-1 space-y-1">
      <FolderNode
        v-for="child in folder.children"
        :key="child.id"
        :folder="child"
        :expanded="expanded"
        :toggle-expand="toggleExpand"
      />
    </ul>
  </li>
</template>
