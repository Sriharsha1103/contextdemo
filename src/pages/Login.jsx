import { Box, Button, TextField, Typography } from '@mui/material'
import axios from 'axios'
import React, { useCallback, useReducer } from 'react'
import { useNavigate } from 'react-router'

const URL = 'http://localhost:5001/api/login'

const initialState = {
  user: '',
  password: '',
}

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_PASSWORD':
      return { ...state, password: action.payload }
    default:
      return state
  }
}

const Login = () => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const navigate = useNavigate()

  const handleChange = useCallback((e, type) => {
    switch (type) {
      case 'user':
        dispatch({ type: 'SET_USER', payload: e.target.value })
        break
      case 'password':
        dispatch({ type: 'SET_PASSWORD', payload: e.target.value })
        break
    }
  }, []) // dispatch is stable

  const handleClick = useCallback((e) => {
    e.preventDefault()
    axios.post(URL, {
      username: state.user,
      password: state.password,
    }).then((res) => {
      localStorage.setItem('user', JSON.stringify(res?.data?.user?.username))
      navigate('/dashboard')
    }).catch((err) => {
      console.log('Error', err)
    })
  }, [state.user, state.password, navigate])

  return (
    <Box sx={{display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:4, marginTop:10}}>
      <Typography variant='h4' component='h1' sx={{color:'#1976d2', fontWeight:'bold'}}>
        Login
        </Typography>
        <TextField label='Username' variant='outlined' sx={{width:'300px'}} onChange={e=> handleChange(e,'user')}/>
          {/* {user} */}
        <TextField label='Password' variant='outlined' type='password' sx={{width:'300px'}} onChange={e=>handleChange(e,'password')}/>
    {/* {password} */}
        <Button variant='contained' color='primary' sx={{backgroundColor:'#1976d2', '&:hover': {backgroundColor:'#1565c0', width:'fit-content'}}}
        onClick={handleClick}
        >  
          Login
        </Button>  

        <Button variant='text' color='primary' sx={{color:'#1976d2', '&:hover': {color:'#1565c0', width:'fit-content'}}}
        onClick={()=>navigate('/signup')}
        >  
          Don't have an account? Sign Up
        </Button>
        
    </Box>
  )
}

export default Login