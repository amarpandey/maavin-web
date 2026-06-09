import { createContext, useContext, useState, useEffect } from 'react'

export const themes = [
  {
    id: 'midnight',
    name: 'Midnight',
    description: 'Deep space purple & cyan',
    preview: ['#050816', '#7c3aed', '#06b6d4'],
    dark: true,
  },
  {
    id: 'cyber',
    name: 'Cyber',
    description: 'Matrix green & neon',
    preview: ['#020d08', '#00ff94', '#00d4ff'],
    dark: true,
  },
  {
    id: 'solar',
    name: 'Solar',
    description: 'Fiery amber & red',
    preview: ['#0d0800', '#f59e0b', '#ef4444'],
    dark: true,
  },
  {
    id: 'arctic',
    name: 'Arctic',
    description: 'Clean ice blue & white',
    preview: ['#f0f4ff', '#3b82f6', '#8b5cf6'],
    dark: false,
  },
  {
    id: 'rose',
    name: 'Rose Gold',
    description: 'Elegant pink & gold',
    preview: ['#fff5f9', '#ec4899', '#f59e0b'],
    dark: false,
  },
]

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('arctic')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('maavin-theme', theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
