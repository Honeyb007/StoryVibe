const DB_NAME = 'storyvibe'
const DB_VERSION = 1
const BOOKS_STORE = 'books'

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = (e) => {
      const db = e.target.result
      if (!db.objectStoreNames.contains(BOOKS_STORE)) {
        db.createObjectStore(BOOKS_STORE, { keyPath: 'id' })
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function saveBook(book, cover = null) {
  const db = await openDB()
  const arrayBuffer = await book.arrayBuffer()

  const entry = {
    id: Date.now().toString(),
    name: book.name,
    size: book.size,
    savedAt: new Date().toISOString(),
    lastPage: 0,
    lastReadAt: null,
    cover,
    data: arrayBuffer,
  }

  return new Promise((resolve, reject) => {
    const tx = db.transaction(BOOKS_STORE, 'readwrite')
    tx.objectStore(BOOKS_STORE).put(entry)
    tx.oncomplete = () => resolve(entry)
    tx.onerror = () => reject(tx.error)
  })
}

export async function getAllBooks() {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BOOKS_STORE, 'readonly')
    const request = tx.objectStore(BOOKS_STORE).getAll()
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function getBook(id) {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BOOKS_STORE, 'readonly')
    const request = tx.objectStore(BOOKS_STORE).get(id)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function updateBookProgress(id, lastPage) {
  const db = await openDB()
  const book = await getBook(id)
  if (!book) return

  return new Promise((resolve, reject) => {
    const tx = db.transaction(BOOKS_STORE, 'readwrite')
    tx.objectStore(BOOKS_STORE).put({ ...book, lastPage, lastReadAt: new Date().toISOString() })
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function deleteBook(id) {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BOOKS_STORE, 'readwrite')
    tx.objectStore(BOOKS_STORE).delete(id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}
export async function updateTotalPages(id, totalPages) {
  const db = await openDB()
  const book = await getBook(id)
  if (!book) return

  return new Promise((resolve, reject) => {
    const tx = db.transaction(BOOKS_STORE, 'readwrite')
    tx.objectStore(BOOKS_STORE).put({ ...book, totalPages })
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}