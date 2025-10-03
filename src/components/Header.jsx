import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext'; 

function Header() {
  // Get the current theme and the dispatch function
  const { theme, dispatch } = useContext(ThemeContext);

  const handleToggle = () => {
    // Dispatch an action object to the reducer function
    dispatch({ type: 'TOGGLE_THEME' }); 
  };

  return (
    <header style={{ 
      backgroundColor: theme === 'light' ? '#eee' : '#333',
      color: theme === 'light' ? '#333' : 'white',
      padding: '20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderRadius: '8px'
    }}>
      <h1>Context/Reducer Demo</h1>
      <button 
        onClick={handleToggle}
        style={{ padding: '10px', cursor: 'pointer' }}
      >
        Toggle to {theme === 'light' ? 'Dark' : 'Light'}
      </button>
    </header>
  );
}
export default Header;