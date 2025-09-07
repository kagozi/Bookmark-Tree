# 📌 Vue Bookmark Manager (Chrome Extension)

A modern **Chrome Extension** built with **Vue 3 + Vite + TailwindCSS** for managing your bookmarks.
Easily organize bookmarks into folders, add tags, search, sync across devices, and switch between dark/light mode.

---

## 🚀 Features

* 📂 **Organize into folders** – Browse bookmarks in a clean folder structure.
* 🏷️ **Add & manage tags** – Tag bookmarks for easy categorization.
* 🔍 **Search** – Search bookmarks by **title** or **tags**.
* ☁️ **Sync with Chrome storage** – Tags and settings are stored in **`chrome.storage.sync`**.
* 🌗 **Dark/Light mode** – Switch themes seamlessly with TailwindCSS.
* ⚡ Built with **Vue 3 + Vite** for fast development.

---

## 📂 Project Structure

```
bookmark-manager/
│── public/
│   ├── manifest.json        # Chrome extension manifest
│   ├── icons/               # Extension icons
│
│── src/
│   ├── assets/
│   │   └── main.css         # TailwindCSS entry
│   ├── components/
│   │   ├── Sidebar.vue      # Folder list
│   │   ├── BookmarkList.vue # Search + bookmark list
│   │   ├── TagManager.vue   # Add/remove tags
│   │   └── ThemeToggle.vue  # Dark/light mode toggle
│   ├── services/
│   │   ├── bookmarks.js     # Chrome Bookmarks API wrapper
│   │   └── storage.js       # Chrome Storage API wrapper
│   ├── App.vue
│   └── main.js
│
│── tailwind.config.cjs
│── postcss.config.cjs
│── vite.config.js
│── package.json
```

---

## 🛠️ Setup & Development

### 1. Install dependencies

```bash
npm install
```

### 2. Run in development mode

```bash
npm run dev
```

### 3. Build for Chrome

```bash
npm run build
```

After building, the **`dist/`** folder will contain everything needed.

---

## 🔧 Load the Extension in Chrome

1. Run:

   ```bash
   npm run build
   ```
2. Open **Chrome** → `chrome://extensions/`
3. Enable **Developer Mode** (toggle in the top-right).
4. Click **Load unpacked** → select the `dist/` folder.
5. The extension will now appear in your Chrome toolbar 🎉

---

## 🎨 UI Preview (example)

* Sidebar with bookmark folders
* Search bar for bookmarks and tags
* Tags displayed next to each bookmark
* Dark/light theme toggle

---

## 🔮 Roadmap / Ideas

* 📌 Drag & drop bookmark reordering
* 📌 Export/import tags
* 📌 Grouping tags by categories
* 📌 Keyboard shortcuts for quick access

---

## 🤝 Contributing

Pull requests and feature suggestions are welcome!
If you’d like to contribute:

1. Fork this repo
2. Create a new branch (`feature/my-feature`)
3. Commit your changes
4. Open a pull request 🚀

---

## 📜 License

MIT License © 2025

---
# Bookmark-Tree
