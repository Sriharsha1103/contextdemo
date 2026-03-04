import React, { createContext, useState } from 'react'

const UserContext = createContext({
    role: '',
    setRole: () =>{}
})

export const UserContextProvider = ({children}) =>{
    const [role, setRole] = useState('')

    return (
        <UserContext.Provider value={{ role, setRole}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserContext