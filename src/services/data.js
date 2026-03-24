export const searchApi=async (query)=>{
    if(!query) return []
    const response = await fetch(`https://openlibrary.org/search.json?q=${query}`)
    if(!response) return []
    const data = await response.json()
    const docs=data.docs
    if(!docs) return []
    return docs.slice(0, 20).map((book, index) => ({
        id: index,
        title: book.title,
        snippet: book.author_name? book.author_name.join(", ") : "Unknown Author",
        description: `Published in ${book.first_publish_year || "Unknown year"}`
  }))
}