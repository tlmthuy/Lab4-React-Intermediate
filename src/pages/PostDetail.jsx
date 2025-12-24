import React from 'react';
import { useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';

const PostDetail = () => {
  // Section 5.2: Lấy postId từ URL 
  const { postId } = useParams();
  
  // Section 8.5: Dùng custom hook useFetch để lấy data chi tiết 
  const { data: post, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );

  if (loading) return <p>Loading post details...</p>;
  if (error) return <p>Error loading post: {error.message}</p>;

  return (
    <div style={{ padding: '10px', border: '1px dashed #999', marginTop: '10px' }}>
      <h4>Post ID: {postId}</h4>
      {post && (
        <>
          <h5>{post.title}</h5>
          <p>{post.body}</p>
        </>
      )}
    </div>
  );
};

export default PostDetail;