import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import GeneralAnnouncement from './components/Pages/GeneralAnnouncement'
import Login from './components/Identity/login'
import Signup from './components/Identity/signUp'
import Newpost from './components/Pages/NewPost'
import { AuthProvider } from './AuthContext/AuthContext'
import ProtectedRoute from './AuthContext/ProtectedRoute'
import NewPost from './components/Pages/NewPost'
import Modal from './components/Pages/GeneralAnnouncementComponents.jsx/Modal'

const App = () => {
  
  return (
    <Router>
      <AuthProvider>
        <Routes>

          <Route  path='/' element={<Login />} />
          <Route path='/signup' element={<Signup />} />

          <Route path='/dashboard' element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            {/* <Route index element={<GeneralAnnouncement />} /> */}
            <Route path='general' element={<GeneralAnnouncement />} />
            <Route path='classroom' element={<div>Classroom Announcements Page</div>} />
            <Route path='projects' element={<div>Projects Page</div>} />
            <Route path='newpost' element={<NewPost/>} />
          </Route>
        </Routes>
            <Modal />
      </AuthProvider>
    </Router>
  )
}

export default App
