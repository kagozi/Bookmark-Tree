export function getBookmarks() {
  return new Promise((resolve) => {
    chrome.bookmarks.getTree((bookmarkTreeNodes) => {
      resolve(bookmarkTreeNodes)
    })
  })
}

export function addBookmark(parentId, title, url) {
  return new Promise((resolve) => {
    chrome.bookmarks.create({ parentId, title, url }, (newBookmark) => {
      resolve(newBookmark)
    })
  })
}

export function removeBookmark(id) {
  return new Promise((resolve) => {
    chrome.bookmarks.remove(id, () => resolve(true))
  })
}

export function fetchFolders () {
  return new Promise((resolve) => {
    chrome.bookmarks.getTree((tree) => {
      // The first node is "root", extract "Bookmarks Bar"
      const bookmarkBar = tree[0].children.find((c) => c.id === "1");
      const folders = bookmarkBar?.children.filter((c) => c.children) || [];
      resolve(folders);
    });
  }); 
};
