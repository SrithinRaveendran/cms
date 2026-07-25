// DashboardPage.jsx
// shows list of all pages, with links to edit them + button to make new page

import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../utils/api';
import { logout } from '../store/authSlice';

function DashboardPage() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // load all pages when component mounts
  useEffect(function () {
    loadPages();
  }, []);

  function loadPages() {
    api.get('/pages').then(function (res) {
      setPages(res.data.data);
      setLoading(false);
    }).catch(function (err) {
      console.log(err);
      setLoading(false);
    });
  }

  function handleDelete(id) {
    // basic confirm popup before deleting
    const sure = window.confirm('delete this page?');
    if (!sure) return;

    api.delete('/pages/' + id).then(function () {
      loadPages(); // refresh list after delete
    });
  }

  function handleLogout() {
    dispatch(logout());
    navigate('/login');
  }

  if (loading) {
    return <p style={{ padding: '20px' }}>loading pages...</p>;
  }

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h2>My Pages</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <Link to="/pages/new">
        <button style={{ margin: '10px 0', padding: '8px 14px' }}>+ New Page</button>
      </Link>

      {pages.length === 0 && <p>no pages yet, create one</p>}

      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Slug</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pages.map(function (page) {
            return (
              <tr key={page._id}>
                <td>{page.title}</td>
                <td>{page.slug}</td>
                <td>
                  <Link to={'/pages/' + page._id}>edit</Link>
                  {' | '}
                  <button onClick={() => handleDelete(page._id)}>delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default DashboardPage;
