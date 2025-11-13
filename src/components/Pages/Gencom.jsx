import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../AuthContext/AuthContext';
import axios from 'axios';
import Reaction from '../Pages/GeneralAnnouncementComponents.jsx/reaction';
import Reply from '../Pages/GeneralAnnouncementComponents.jsx/Reply';
import Share from '../Pages/GeneralAnnouncementComponents.jsx/Share';
import GenFoot from '../Pages/GeneralAnnouncementComponents.jsx/GenFoot';

const Gencom = ({ onPostClick }) => {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const { loading, setLoading, user } = useContext(AuthContext);

  useEffect(() => {
    setLoading(true);
    axios.get('https://titusukpono.pythonanywhere.com/articles/')
      .then(response => {
        console.log('API response:', response.data);
        const articles = response.data.results || [];
        console.log('Fetched articles:', articles);
        setPosts(articles);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching posts:', error);
        setError('Failed to fetch posts. Please try again later.');
        setLoading(false);
      });
  }, [setLoading]);

  const handleReactionUpdate = (articleId, newCount) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === articleId
          ? { ...post, reaction: newCount }
          : post
      )
    );
  };

  if (error) return <div className="text-red-500">{error}</div>;

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-3 animate-pulse">
        <div className="w-[100%] h-50 rounded-[20px] bg-gray-300">
          <div className="flex items-center gap-3 animate-pulse">
            <div className="w-10 h-10 rounded-full bg-gray-300"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-300 rounded w-20"></div>
              <div className="h-3 bg-gray-200 rounded w-16"></div>
            </div>
          </div>
        </div>
        <div className="w-[100%] h-50 rounded-[20px] bg-gray-300"></div>
        <div className="w-[100%] h-50 rounded-[20px] bg-gray-300"></div>


      </div>
    );
  }

  return (
    <div className="md:p-2 max-md:p-1">
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id} className="py-[24px] px-[32px] max-md:px-[15px] max-md:py-[10px] bg-white mb-5 rounded-2xl">
              <div className="text-sm text-gray-400 flex flex-col">
                <div className='flex justify-between'>
                  <div className='flex gap-3 items-center'>
                    <div>
                      <img
                        src={post.author.avatar || post.image}
                        alt={post.author.fullname}
                        className="w-12 h-12 rounded-full object-cover max-md:w-8 max-md:h-8"
                      />
                    </div>

                    <div>
                      <p className='text-[18px] text-black font-bold max-md:text-[15px] max-md:overflow-hidden trucate'>{post.author.fullname}</p>
                      <div className='flex gap-1 text-gray-500 text-sm max-md:text-[10px] max-md:overflow-hidden'>
                        <p>{new Date(post.created_at).toLocaleDateString()}</p>
                        <p>{new Date(post.created_at).toLocaleTimeString()}</p>
                      </div>
                    </div>
                  </div>
                  <div className='flex gap-3 items-center'>
                    <Reaction
                      articleId={post.id}
                      initialReactions={post.reaction || 0}
                      onReactionUpdate={handleReactionUpdate}
                    />
                    <Reply />
                    <Share />
                  </div>
                </div>
              </div>
              <div className='py-[24px]'>
                <h4 className='pb-1 font-bold text-lg'>{post.title}</h4>
                <div className='max-w-[763px] text-gray-700'>{post.text}</div>
                {post.image && (
                  <div className='mt-4 items-center justify-center flex'>
                    <img
                      src={post.image}
                      alt={post.title}
                      className="max-w-full h-auto "
                    />
                  </div>
                )}
              </div>
              <GenFoot post={post} onPostClick={onPostClick} articleId={post.id} />
            </li>
          ))}
        </ul>
      )}

    </div>
  );
};

export default Gencom;
