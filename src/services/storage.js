export async function saveTags(bookmarkId, tags) {
  return new Promise(resolve => {
    chrome.storage.sync.get("tags", result => {
      const allTags = result.tags || {}
      allTags[bookmarkId] = tags
      chrome.storage.sync.set({ tags: allTags }, () => resolve(true))
    })
  })
}

export async function getTags() {
  return new Promise(resolve => {
    chrome.storage.sync.get("tags", result => {
      resolve(result.tags || {})
    })
  })
}
