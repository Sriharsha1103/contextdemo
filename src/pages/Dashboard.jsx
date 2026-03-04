import React, { useContext } from 'react'
import UserContext from '../context/UserContext'

const Dashboard = () => {
  const userContext = useContext(UserContext)
  const {role} = userContext
  // const username = JSON.parse(localStorage.getItem('user'))
  return (
    <div>
        <h1>Welcome to the Dashboard, {role} </h1>
        {/* {role && <>
            {role}
        </>} */}
    </div>
  )
}

export default Dashboard