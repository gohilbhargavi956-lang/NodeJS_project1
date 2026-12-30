import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Feed from './components/feed';
import CreatePost from './components/CreatePost';

const App = () => {
  return (
    <Routes>
      <Route path ='/' element={<CreatePost/>}/>
      <Route path ='/feed' element={<Feed/>}/>
    </Routes>
  )
}

export default App