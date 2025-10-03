import React, { createContext, useReducer } from 'react';

// 1. The Reducer Function: Centralized logic for state updates
const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return state === 'light' ? 'dark' : 'light';
    default:
      return state;
  }
};

// 2. Create the Context object
export const ThemeContext = createContext();

// 3. The Provider Component: Holds the state and wraps the app
export const ThemeProvider = ({ children }) => {
  // Use useReducer to manage the theme state
  const [theme, dispatch] = useReducer(themeReducer, 'light'); // 'light' is the initial state

  // The value object contains the state (theme) and the update function (dispatch)
  const contextValue = {
    theme,
    dispatch, 
  };

  return (
    // The Provider passes the value to all children that use useContext(ThemeContext)
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};