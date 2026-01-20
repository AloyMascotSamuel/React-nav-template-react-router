import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import Blog from './Blog.jsx'
import Services from './Services.jsx'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        {/* Define your routes here */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/services" element={<Services />} />
        {/* catch all route for 404 */}
        {/* <Route path="*" element={<div>404 Not Found</div>} /> */}
      </Routes>
    </div>
  )
}

export default App
