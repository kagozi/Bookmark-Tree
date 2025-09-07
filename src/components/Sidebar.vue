<script setup>
import { ref, reactive, onMounted } from "vue";
import FolderNode from "./FolderNode.vue";
import { getBookmarks } from "../services/bookmarks.js";

const folders = ref([]);
const expanded = reactive(new Set()); // reactive Set

const toggleExpand = (folderId) => {
  if (expanded.has(folderId)) expanded.delete(folderId);
  else expanded.add(folderId);
};

onMounted(async () => {
  const tree = await getBookmarks();
  // tree[0] is the root. Its children are typically: Bookmarks Bar (id "1"), Other Bookmarks (id "2"), Mobile (id "3")
  folders.value = Array.isArray(tree?.[0]?.children) ? tree[0].children : [];
});
</script>

<template>
  <aside class="w-[200px] border-r dark:border-gray-700 p-3 overflow-y-auto">
    <h2 class="text-sm font-semibold mb-3">📂 Bookmark Folders</h2>
    <ul class="space-y-1">
      <FolderNode
        v-for="f in folders"
        :key="f.id"
        :folder="f"
        :expanded="expanded"
        :toggle-expand="toggleExpand"
      />
    </ul>
  </aside>
</template>
