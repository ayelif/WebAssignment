import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './ListStyles.css'; // Ortak stiller için yeni dosya import et

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface User {
  id: number;
  name: string;
}

const PostList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [newPost, setNewPost] = useState<Omit<Post, 'id'>>({ userId: 1, title: '', body: '' });

  useEffect(() => {
    Promise.all([
      fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json()),
      fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json())
    ])
    .then(([postsData, usersData]) => {
      setPosts(postsData);
      setUsers(usersData.map((user: any) => ({ id: user.id, name: user.name })));
      setLoading(false);
    })
    .catch(err => {
      setError(err.message);
      setLoading(false);
    });
  }, []);

  const handleDelete = (id: number) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
  };

  const handleUpdate = (updatedPost: Post) => {
    setPosts(posts.map(post => (post.id === updatedPost.id ? updatedPost : post)));
    setEditingPost(null);
  };

  const handleAdd = () => {
    const newId = Math.max(...posts.map(post => post.id)) + 1;
    const postToAdd: Post = { ...newPost, id: newId };
    setPosts([...posts, postToAdd]);
    setNewPost({ userId: 1, title: '', body: '' });
  };

  if (loading) {
    return <div className="loading-message">Yükleniyor...</div>;
  }

  if (error) {
    return <div className="error-message">Hata: {error}</div>;
  }

  return (
    <div className="list-container">
      <h1 className="list-title">Gönderi Listesi</h1>
      <Link to="/" className="back-link">Anasayfaya Dön</Link>

      <h2 className="section-title">Yeni Gönderi Ekle</h2>
      <div className="form-card">
        <select
          value={newPost.userId}
          onChange={(e) => setNewPost({ ...newPost, userId: Number(e.target.value) })}
        >
          {users.map(user => (
            <option key={user.id} value={user.id}>{user.name}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Başlık"
          value={newPost.title}
          onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
        />
        <button onClick={handleAdd} className="btn btn-primary">Ekle</button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Kullanıcı</th>
            <th>ID</th>
            <th>Başlık</th>
            <th>Eylemler</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>
                {editingPost?.id === post.id ? (
                  <select
                    value={editingPost.userId}
                    onChange={(e) => setEditingPost({ ...editingPost, userId: Number(e.target.value) })}
                  >
                    {users.map(user => (
                      <option key={user.id} value={user.id}>{user.name}</option>
                    ))}
                  </select>
                ) : (
                  <Link to={`/users?id=${post.userId}`} className="user-link">
                    {users.find(user => user.id === post.userId)?.name || `ID: ${post.userId}`}
                  </Link>
                )}
              </td>
              <td>{post.id}</td>
              <td>
                {editingPost?.id === post.id ? (
                  <input
                    type="text"
                    value={editingPost.title}
                    onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                  />
                ) : (
                  post.title
                )}
              </td>
              <td className="actions-cell">
                {editingPost?.id === post.id ? (
                  <button onClick={() => handleUpdate(editingPost)} className="btn btn-save">Kaydet</button>
                ) : (
                  <button onClick={() => handleEdit(post)} className="btn btn-edit">Düzenle</button>
                )}
                <button onClick={() => handleDelete(post.id)} className="btn btn-delete">Sil</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PostList;