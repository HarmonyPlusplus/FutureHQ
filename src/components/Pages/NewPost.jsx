import React, { useState } from 'react'
import axios from 'axios'

const NewPost = ({ onClose }) => {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [image, setImage] = useState(null)

  const handleAddPost = async (e) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append('title', title)
    formData.append('text', text)
    if (image) formData.append('image', image)

    try {
      await axios.post('https://titusukpono.pythonanywhere.com/articles/', formData)
      alert('Post added successfully!')
      onClose() 
      window.location.reload()
    } catch (error) {
      alert('Failed to add post')
      console.error(error)
    }
  }

  return (
    <form onSubmit={handleAddPost} className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">New Post</h2>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="border rounded p-2"
      />
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your post..."
        className="border rounded p-2 h-40"
      />
      <input type="file" onChange={(e) => setImage(e.target.files[0])} />
      <button type="submit" className="bg-[#00A58E] text-white px-4 py-2 rounded">
        Submit
      </button>
    </form>
  )
}

export default NewPost
