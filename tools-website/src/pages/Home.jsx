import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// import SearchBar from '../components/SearchBar';

function Home() {
  // const [searchOpen, setSearchOpen] = useState(false);
  return (
    <div className="home-page">
      <h1>Welcome to Tools Website</h1>
      <p>Beautiful, user-friendly tools for developers. Browse by category or search for your favorite tool!</p>
      <Link to="/tools" className="btn">Go to Tools</Link>
      {/* <button onClick={() => setSearchOpen(true)} className="btn">Search Tools</button> */}
      {/* <SearchBar visible={searchOpen} onClose={() => setSearchOpen(false)} tools={[]} onSelect={() => {}} /> */}
    </div>
  );
}

export default Home;