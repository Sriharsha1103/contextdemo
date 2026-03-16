import { AppBar, Box, Toolbar, Typography } from "@mui/material";
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router";
import UserContext from "../context/UserContext";

const Navbar = () => {
  const {role, setRole} = useContext(UserContext)
  const navigate = useNavigate()
  return (
    <AppBar position="static">
      <Toolbar
        sx={{
          backgroundColor: "#1976d2",
          color: "#fff",
          display: "flex",
          justifyContent: "flex-end",
          padding: "0 16px",
        }}
      >
        <Box
          style={{ display: "flex", gap: "16px", justifyContent: "flex-end" }}
        >
          {role !== '' && <Link
            to="/dashboard"
            style={{ color: "#fff", textDecoration: "none" }}
          >
            Dashboard
          </Link>}
          {(role !=='student' && role !== '') && <Link to="/profile" style={{ color: "#fff", textDecoration: "none" }}>
            Profile
          </Link>}
          <Typography sx={{ color: "#fff", textDecoration: "none",
            ':hover': {
              cursor: 'pointer',
              textDecoration: 'underline',
            },
           }} onClick={() => {            
              setRole('')
              localStorage.removeItem('user')
              navigate('/login')
           }}>
            Logout
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
