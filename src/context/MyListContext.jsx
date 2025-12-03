import { createContext, useContext, useState, useEffect } from 'react'

const MyListContext = createContext()

export const useMyList = () => {
  const context = useContext(MyListContext)
  if (!context) {
    throw new Error('useMyList must be used within MyListProvider')
  }
  return context
}

export const MyListProvider = ({ children }) => {
  const [myList, setMyList] = useState(() => {
    // Load from localStorage on initialization
    const saved = localStorage.getItem('myList')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    // Save to localStorage whenever myList changes
    localStorage.setItem('myList', JSON.stringify(myList))
  }, [myList])

  const addToMyList = (item) => {
    setMyList((prev) => {
      // Check if item already exists
      const exists = prev.some((i) => i.id === item.id)
      if (exists) return prev
      return [...prev, item]
    })
  }

  const removeFromMyList = (itemId) => {
    setMyList((prev) => prev.filter((item) => item.id !== itemId))
  }

  const isInMyList = (itemId) => {
    return myList.some((item) => item.id === itemId)
  }

  return (
    <MyListContext.Provider
      value={{
        myList,
        addToMyList,
        removeFromMyList,
        isInMyList,
      }}
    >
      {children}
    </MyListContext.Provider>
  )
}

