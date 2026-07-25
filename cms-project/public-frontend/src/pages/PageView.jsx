// PageView.jsx
// fetches a page by its slug from the backend and shows the blocks

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import BlockRenderer from '../components/BlockRenderer';

function PageView(props) {
  const { slug: slugFromUrl } = useParams();
  // if no slug in the url (homepage route) use the forced one passed in as a prop
  const slug = slugFromUrl || props.forcedSlug;
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(function () {
    setLoading(true);
    setNotFound(false);

    api.get('/pages/public/' + slug).then(function (res) {
      setPage(res.data.data);
      setLoading(false);
    }).catch(function (err) {
      console.log(err);
      setNotFound(true);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return <p style={{ padding: '30px' }}>loading...</p>;
  }

  if (notFound) {
    return <p style={{ padding: '30px' }}>page not found</p>;
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '30px', fontFamily: 'sans-serif' }}>
      <BlockRenderer blocks={page.blocks} />
    </div>
  );
}

export default PageView;
