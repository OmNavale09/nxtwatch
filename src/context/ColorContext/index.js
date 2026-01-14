import React from 'react'

const ColorContext = React.createContext({
  isDark: false,
  changeColor: () => {},
  list: [],
  addItem: () => {},
})

export default ColorContext
