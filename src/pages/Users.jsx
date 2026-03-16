import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Users = () => {
    const [users, setUsers] = useState([])
    const [temp, setTemp] = useState(false)
    const URL = "http://localhost:5001/api/user"

    useEffect(() => {
        const getUsers = async () => {
            try {
                const res = await axios.get(URL)
                setUsers(res.data.data)
            } catch (err) {
                console.log(err)
            }
        }
        getUsers()
        return ()=>{

        }
    }, [])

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