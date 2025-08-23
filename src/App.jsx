import React from 'react'
import { BrowserRouter as Router ,Routes ,Route } from 'react-router-dom'
import './App.css';
import ProductList from './components/ProductList'
import Cart from './components/Cart'

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<ProductList/>} />
          <Route path="/cart" element={<Cart/>} />
          
        </Routes>
        </Router>
      </div>
  )
}

export default App