// PageEditor.jsx
// this page is used both for creating a new page and editing an existing one
// didnt use a fancy block editor library, just made simple forms for each block type

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';

function PageEditor() {
  const { id } = useParams(); // if id is "new" we are creating, otherwise editing
  const navigate = useNavigate();
  const isNew = id === 'new';

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [blocks, setBlocks] = useState([]);

  // load existing page data if we are editing
  useEffect(function () {
    if (!isNew) {
      api.get('/pages/' + id).then(function (res) {
        const page = res.data.data;
        setTitle(page.title);
        setSlug(page.slug);
        setBlocks(page.blocks);
      });
    }
  }, [id]);

  // adds a blank block of the chosen type to the blocks array
  function addBlock(type) {
    let newBlock = { type: type, order: blocks.length };

    if (type === 'header' || type === 'paragraph') {
      newBlock.data = { text: '' };
    } else if (type === 'list') {
      newBlock.data = { items: [''] };
    } else if (type === 'equation') {
      newBlock.data = { equation: '', displayMode: true };
    } else if (type === 'table') {
      newBlock.data = { headers: ['col1', 'col2'], rows: [['', '']] };
    }

    setBlocks([...blocks, newBlock]);
  }

  // updates a specific block's data when user types in the form
  function updateBlockText(index, value) {
    const updated = [...blocks];
    updated[index].data.text = value;
    setBlocks(updated);
  }

  function updateEquation(index, value) {
    const updated = [...blocks];
    updated[index].data.equation = value;
    setBlocks(updated);
  }

  function removeBlock(index) {
    const updated = blocks.filter(function (b, i) {
      return i !== index;
    });
    setBlocks(updated);
  }

  function handleSave() {
    const payload = { title: title, slug: slug, blocks: blocks };

    if (isNew) {
      api.post('/pages', payload).then(function () {
        navigate('/dashboard');
      }).catch(function (err) {
        alert('error saving page, check console');
        console.log(err);
      });
    } else {
      api.put('/pages/' + id, payload).then(function () {
        navigate('/dashboard');
      }).catch(function (err) {
        alert('error saving page, check console');
        console.log(err);
      });
    }
  }

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '700px' }}>
      <h2>{isNew ? 'New Page' : 'Edit Page'}</h2>

      <div style={{ marginBottom: '10px' }}>
        <label>Title</label><br />
        <input value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: '100%', padding: '8px' }} />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>Slug (used in the url, no spaces)</label><br />
        <input value={slug} onChange={(e) => setSlug(e.target.value)} style={{ width: '100%', padding: '8px' }} />
      </div>

      <h3>Blocks</h3>

      {blocks.map(function (block, index) {
        return (
          <div key={index} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
            <b>{block.type}</b>
            {' '}
            <button onClick={() => removeBlock(index)}>remove</button>

            {(block.type === 'header' || block.type === 'paragraph') && (
              <textarea
                value={block.data.text}
                onChange={(e) => updateBlockText(index, e.target.value)}
                style={{ width: '100%', marginTop: '8px' }}
                rows="2"
              />
            )}

            {block.type === 'equation' && (
              <input
                placeholder="e.g. E = mc^2"
                value={block.data.equation}
                onChange={(e) => updateEquation(index, e.target.value)}
                style={{ width: '100%', marginTop: '8px' }}
              />
            )}

            {/* not building full list/table editing ui here yet, keeping it simple for now */}
            {(block.type === 'list' || block.type === 'table') && (
              <p style={{ fontSize: '12px', color: '#777' }}>
                edit list/table data directly from backend for now, ui coming later
              </p>
            )}
          </div>
        );
      })}

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => addBlock('header')}>+ Header</button>{' '}
        <button onClick={() => addBlock('paragraph')}>+ Paragraph</button>{' '}
        <button onClick={() => addBlock('list')}>+ List</button>{' '}
        <button onClick={() => addBlock('table')}>+ Table</button>{' '}
        <button onClick={() => addBlock('equation')}>+ Equation</button>
      </div>

      <button onClick={handleSave} style={{ padding: '10px 20px' }}>Save Page</button>
    </div>
  );
}

export default PageEditor;
