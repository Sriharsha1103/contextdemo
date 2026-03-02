import { Box, Button, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import { useNavigate } from 'react-router'

const Login = () => {
  //State Variable
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleChange = (e, type) =>{
    switch(type){
      case 'user':
        setUser(e.target.value)
        break;
      case 'password': 
        setPassword(e.target.value)
        break;
    }
  }
  // const handleChangeUser = (e) =>{
  //   setUser(e.target.value)
  // }


  const handleClick = (e) =>{
    e.preventDefault()
    navigate('/dashboard')

  }
  return (
    <Box sx={{display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:4, marginTop:10}}>
      <Typography variant='h4' component='h1' sx={{color:'#1976d2', fontWeight:'bold'}}>
        Login
        </Typography>
        <TextField label='Username' variant='outlined' sx={{width:'300px'}} onChange={e=> handleChange(e,'user')}/>
          {user}
        <TextField label='Password' variant='outlined' type='password' sx={{width:'300px'}} onChange={e=>handleChange(e,'password')}/>
    {password}
        <Button variant='contained' color='primary' sx={{backgroundColor:'#1976d2', '&:hover': {backgroundColor:'#1565c0', width:'fit-content'}}}
        onClick={handleClick}
        >  
          Login
        </Button>  
        
    </Box>
  )
}

export default Login