import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext'; 

function Footer() {
  // Get only the state needed
  const { theme } = useContext(ThemeContext);

  return (
    <footer style={{ 
      backgroundColor: theme === 'light' ? '#eee' : '#333',
      color: theme === 'light' ? '#333' : 'white',
      padding: '10px',
      textAlign: 'center',
      marginTop: '50px',
      borderRadius: '8px',
      fontSize: '0.8em'
    }}>
      <p>Current Global Theme (read by Footer): **{theme.toUpperCase()}**</p>
    </footer>
  );
}
export default Footer;