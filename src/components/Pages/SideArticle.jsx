import Comments from '../Pages/GeneralAnnouncementComponents.jsx/Comments.jsx';
import TextBox from './GeneralAnnouncementComponents.jsx/TextBox.jsx';

const SideArticle = ({ post, onClose }) => {
  if (!post) return null;

  return (
    <div className="w-full lg:w-[350px] bg-white border-l border-gray-200 p-4 h-screen flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-bold">General Announcements</h1>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 text-xl font-bold"
        >
          ✕
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto space-y-4 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
        <div className="flex items-start gap-2">
          <img
            src={post.avatar || post.author.avatar || post.image}
            alt="Author"
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm text-gray-500">{post.author.fullname}</p>
            <p className="text-xs text-gray-400">{new Date(post.created_at).toLocaleString()}</p>
          </div>
        </div>

        <h2 className="text-lg font-bold">{post.title}</h2>
        <p className="text-gray-700">{post.text}</p>

        {post.image && (
          <div className="mt-4">
            <img src={post.image} alt="" className="w-full rounded-lg" />
          </div>
        )}

        <Comments postId={post.id} />
      </div>

      {/* Comment box */}
      <div className="mt-4">
        <TextBox article_id={post.id} />
      </div>
    </div>
  );
};

export default SideArticle;
