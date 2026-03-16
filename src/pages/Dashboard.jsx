import React, { useContext } from 'react'
import UserContext from '../context/UserContext'
import Users from './Users'

const Dashboard = () => {
  const {role} = useContext(UserContext)
  // const {role} = userContext
  // const username = JSON.parse(localStorage.getItem('user'))
  return (
    <div>
        <h1>Welcome to the Dashboard, {role} </h1>
        {/* {role && <>
            {role}
        </>} */}
        <Users />
    </div>
  )
}

export default Dashboard