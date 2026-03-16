import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Users = () => {
    const [users,setUsers] = useState([])


    const URL = "http://localhost:5001/api/user"

    const getUsers = async() =>{
        try{
            axios.get(URL).then((res)=>{
                console.log(res.data.data)
                setUsers(res.data.data)
            }).catch((err)=>{
                console.log(err)
            })
        }
        catch(err){
            console.log(err)
    }
    }
// getUsers()
useEffect(()=>{
    getUsers()
},[])


    
  return (
    <>
        <h1>Users</h1>
        <table>
            <thead>
                <tr>
                    <th>Username</th>
                    <th>Role</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user, index) => (
                    <tr key={index}>
                        <td>{user.username}</td>
                        <td>{user.role}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        
    </>
  )
}

export default Users