import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import NewExperiment from './pages/NewExperiment'
import Layout from './components/layout/Layout'
import './App.css'

function App() {

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />}/>
        <Route path="/new-experiment" element={<NewExperiment />}/>
      </Route>
    </Routes>
  )
}

export default App
