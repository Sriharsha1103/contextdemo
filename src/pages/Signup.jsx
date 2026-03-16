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
import React, { useState } from 'react'
import { useNavigate } from 'react-router'

const URL = 'http://localhost:5001/api/user'

const Signup = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [gender, setGender] = useState('')
  const [role, setRole] = useState('student')
  const navigate = useNavigate()

  const handleClick = (e) => {
    e.preventDefault()
    axios.post(URL, { username, password, email, mobileNumber, gender, role })
      .then(() => navigate('/login'))
      .catch((err) => console.log('Error', err))
  }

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
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <TextField
        label='Password'
        variant='outlined'
        type='password'
        sx={{ width: '300px' }}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <TextField
        label='Email'
        variant='outlined'
        type='email'
        sx={{ width: '300px' }}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <TextField
        label='Mobile Number'
        variant='outlined'
        sx={{ width: '300px' }}
        value={mobileNumber}
        onChange={(e) => setMobileNumber(e.target.value)}
      />

      <FormControl sx={{ width: '300px' }}>
        <FormLabel>Gender</FormLabel>
        <RadioGroup
          row
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <FormControlLabel value='male' control={<Radio />} label='Male' />
          <FormControlLabel value='female' control={<Radio />} label='Female' />
          <FormControlLabel value='other' control={<Radio />} label='Other' />
        </RadioGroup>
      </FormControl>

      <FormControl sx={{ width: '300px' }}>
        <InputLabel>Role</InputLabel>
        <Select value={role} label='Role' onChange={(e) => setRole(e.target.value)}>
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
