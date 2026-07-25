// App.jsx
// public site routing - "/" shows the page with slug "home", other urls
// are matched by their slug, like "/about" shows the page with slug "about"

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PageView from './pages/PageView';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* homepage - make sure you create a page in admin panel with slug = "home" */}
        <Route path="/" element={<PageViewWrapper slug="home" />} />

        {/* any other url like /about, /contact etc, matched by slug */}
        <Route path="/:slug" element={<PageView />} />
      </Routes>
    </BrowserRouter>
  );
}

// small wrapper so i can hardcode the "home" slug for the root url
// without messing with react-router params
function PageViewWrapper({ slug }) {
  return <PageView forcedSlug={slug} />;
}

export default App;
