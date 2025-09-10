import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './ListStyles.css'; 

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [newUser, setNewUser] = useState<Omit<User, 'id'>>({ name: '', username: '', email: '' });

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleDelete = (id: number) => {
    setUsers(users.filter(user => user.id !== id));
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
  };

  const handleUpdate = (updatedUser: User) => {
    setUsers(users.map(user => (user.id === updatedUser.id ? updatedUser : user)));
    setEditingUser(null);
  };

  const handleAdd = () => {
    const newId = Math.max(...users.map(user => user.id)) + 1;
    const userToAdd: User = { ...newUser, id: newId };
    setUsers([...users, userToAdd]);
    setNewUser({ name: '', username: '', email: '' });
  };

  if (loading) {
    return <div className="loading-message">Yükleniyor...</div>;
  }

  if (error) {
    return <div className="error-message">Hata: {error}</div>;
  }

  return (
    <div className="list-container">
      <h1 className="list-title">Kullanıcı Listesi</h1>
      <Link to="/" className="back-link">Anasayfaya Dön</Link>

      <h2 className="section-title">Yeni Kullanıcı Ekle</h2>
      <div className="form-card">
        <input
          type="text"
          placeholder="Ad"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Kullanıcı Adı"
          value={newUser.username}
          onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={newUser.email}
          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
        />
        <button onClick={handleAdd} className="btn btn-primary">Ekle</button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Ad</th>
            <th>Kullanıcı Adı</th>
            <th>Email</th>
            <th>Eylemler</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td data-label="ID">{user.id}</td>
              <td data-label="Ad">
                {editingUser?.id === user.id ? (
                  <input
                    type="text"
                    value={editingUser.name}
                    onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                  />
                ) : (
                  user.name
                )}
              </td>
              <td data-label="Kullanıcı Adı">
                {editingUser?.id === user.id ? (
                  <input
                    type="text"
                    value={editingUser.username}
                    onChange={(e) => setEditingUser({ ...editingUser, username: e.target.value })}
                  />
                ) : (
                  user.username
                )}
              </td>
              <td>
                {editingUser?.id === user.id ? (
                  <input
                    type="email"
                    value={editingUser.email}
                    onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                  />
                ) : (
                  user.email
                )}
              </td>
              <td className="actions-cell">
                {editingUser?.id === user.id ? (
                  <button onClick={() => handleUpdate(editingUser)} className="btn btn-save">Kaydet</button>
                ) : (
                  <button onClick={() => handleEdit(user)} className="btn btn-edit">Düzenle</button>
                )}
                <button onClick={() => handleDelete(user.id)} className="btn btn-delete">Sil</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;