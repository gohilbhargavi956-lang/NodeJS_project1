
import React from 'react'
import { Route, Routes } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './components/Home';
import Feed from './components/Feed';
import CreatePost from './components/CreatePost';

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />

        <Route path='/create-post' element={<CreatePost />} />

        <Route path='/feed' element={<Feed />} />
      </Routes>
    </>
  )
}

export default App
