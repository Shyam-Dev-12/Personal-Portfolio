import React from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
          // screens
import { HomeScreen } from './screens/HomeScreen'

export const App = () => {
  return (
    <>
      <Routes>

        <Route path='/' element={<HomeScreen/>} />

      </Routes>
    </>
  )
}
