import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  TextField,
  Typography,
} from '@mui/material'
import axios from 'axios'
import React, { useCallback, useReducer } from 'react'
import { useNavigate } from 'react-router'

const URL = 'http://localhost:5001/api/user'

const initialState = {
  username: '',
  password: '',
  email: '',
  mobileNumber: '',
  gender: '',
  role: 'student',
}

const reducer = (state, action) => {
  return { ...state, [action.field]: action.payload }
}

const Signup = () => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const navigate = useNavigate()

  const handleChange = useCallback((field) => (e) => {
    dispatch({ field, payload: e.target.value })
  }, [])

  const handleClick = useCallback((e) => {
    e.preventDefault()
    axios.post(URL, state)
      .then(() => navigate('/login'))
      .catch((err) => console.log('Error', err))
  }, [state, navigate])

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        marginTop: 6,
      }}
    >
      <Typography variant='h4' component='h1' sx={{ color: '#1976d2', fontWeight: 'bold' }}>
        Sign Up
      </Typography>

      <TextField
        label='Username'
        variant='outlined'
        sx={{ width: '300px' }}
        value={state.username}
        onChange={handleChange('username')}
      />
      <TextField
        label='Password'
        variant='outlined'
        type='password'
        sx={{ width: '300px' }}
        value={state.password}
        onChange={handleChange('password')}
      />
      <TextField
        label='Email'
        variant='outlined'
        type='email'
        sx={{ width: '300px' }}
        value={state.email}
        onChange={handleChange('email')}
      />
      <TextField
        label='Mobile Number'
        variant='outlined'
        sx={{ width: '300px' }}
        value={state.mobileNumber}
        onChange={handleChange('mobileNumber')}
      />

      <FormControl sx={{ width: '300px' }}>
        <FormLabel>Gender</FormLabel>
        <RadioGroup
          row
          value={state.gender}
          onChange={handleChange('gender')}
        >
          <FormControlLabel value='male' control={<Radio />} label='Male' />
          <FormControlLabel value='female' control={<Radio />} label='Female' />
          <FormControlLabel value='other' control={<Radio />} label='Other' />
        </RadioGroup>
      </FormControl>

      <FormControl sx={{ width: '300px' }}>
        <InputLabel>Role</InputLabel>
        <Select value={state.role} label='Role' onChange={handleChange('role')}>
          <MenuItem value='student'>Student</MenuItem>
          <MenuItem value='admin'>Admin</MenuItem>
        </Select>
      </FormControl>

      <Button
        variant='contained'
        color='primary'
        sx={{
          backgroundColor: '#1976d2',
          '&:hover': { backgroundColor: '#1565c0' },
          width: 'fit-content',
        }}
        onClick={handleClick}
      >
        Sign Up
      </Button>
    </Box>
  )
}

export default Signup
