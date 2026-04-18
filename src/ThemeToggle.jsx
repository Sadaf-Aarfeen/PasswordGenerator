import React, { useState } from 'react'
import { createContext } from 'react';
import { children } from 'react';

export const ThemeContext = createContext()
const ThemeToggle = ({children}) => {

    const [theme, setTheme] = useState("Dark")
    const toggleTheme = () => {
        setTheme(prev => (prev === 'Dark' ? 'Light' : 'Dark'))
    }

  return (
    <ThemeContext.Provider value={[theme, toggleTheme, setTheme]}>
        {children}
    </ThemeContext.Provider>
  )
}

export default ThemeToggle
