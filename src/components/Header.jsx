import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function Header({ onSearch }) {
  const cartItems = useSelector((state) => state.cart.items);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = () => {
    if (onSearch) {
      onSearch(searchTerm); // send search term when button clicked
    }
  };

  return (
    <nav className="header">
      <h1>ShoppyGlobe</h1>
      <div>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button onClick={handleSearch}>
          Search
        </button>
        <Link className='' to="/">Home</Link>
        <Link to="/cart">Cart [{cartItems.length}]
        </Link>
      </div>
    </nav>
  );
}

export default Header;
