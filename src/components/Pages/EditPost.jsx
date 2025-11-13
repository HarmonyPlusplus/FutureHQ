import { useState, useContext } from 'react'
import axios from 'axios'
import Modal from '../Pages/GeneralAnnouncementComponents.jsx/Modal'
import { AuthContext } from '../../AuthContext/AuthContext'

const EditPost = ({ post }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [title, setTitle] = useState(post?.title || '')
  const [text, setText] = useState(post?.text || '')
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(post?.image || '')
  const [loading, setLoading] = useState(false)

  const { user } = useContext(AuthContext)  

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleEdit = async (e) => {
    e.preventDefault()

    if (!user?.token) {
      alert("You are not logged in!")
      return
    }

    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('title', title)
      formData.append('text', text)
      if (image) formData.append('image', image)

      await axios.patch(
        `https://titusukpono.pythonanywhere.com/articles/${post.id}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Token ${user.token}`,     
          },
        }
      )

      alert('Post updated successfully!')
      setIsOpen(false)
      window.location.reload()

    } catch (error) {
      console.error('Error updating post:', error?.response?.data || error)
      alert('Failed to update post.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="text-[#00A58E] font-semibold hover:underline cursor-pointer max-md:text-[13px]"
      >
        Edit
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <form onSubmit={handleEdit} className="flex flex-col gap-4">
          <h2 className="text-xl font-bold">Edit Post</h2>

          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border rounded p-2"
          />

          <textarea
            placeholder="Write something..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border rounded p-2 h-40"
          />

          <div className="flex flex-col gap-2">
            <label className="font-semibold">Image</label>
            {preview && (
              <img src={preview} className="w-full h-48 object-cover rounded-md border" />
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="border rounded p-2"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-[#00A58E] text-white px-4 py-2 rounded hover:bg-[#008f7a] disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Save Changes'}
          </button>
        </form>
      </Modal>
    </>
  )
}

export default EditPost
