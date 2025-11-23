// pages/RegisterPage.tsx
import React, { Component } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Card,
  InputAdornment,
  IconButton,
  Link
} from "@mui/material";
import { FaUserPlus, FaLock, FaUserAlt, FaEye, FaEyeSlash } from "react-icons/fa";
import { observer } from "mobx-react";
import { NavigateFunction, useNavigate } from "react-router-dom";
import { backendApi } from "../Axios/AxiosService";

interface State {
  email: string;
  password: string;
  repeat_password: string;
  showPassword: boolean;
}

interface Props{
  navigate:NavigateFunction
}

@observer
export class RegisterPage extends Component<Props, State> {
  state: State = {
    email: "",
    password: "",
    repeat_password: "",
    showPassword: false
  };

  handleRegister = () => {
    console.log("Register:", this.state);
    backendApi.post("/auth/signup",{
      email: this.state.email,
      password: this.state.password,
      repeat_password: this.state.repeat_password
    }).then(()=>{
      this.props.navigate('/login')
    })
  };

  toggleShowPassword = () => {
    this.setState({ showPassword: !this.state.showPassword });
  };

  render() {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <Card sx={{ width: 450, p: 4, borderRadius: 3 }}>
          <Typography variant="h5" fontWeight="bold" textAlign="center" mb={2}>
            Register
          </Typography>

          {/* email */}
          <TextField
            label="email"
            fullWidth
            margin="normal"
            value={this.state.email}
            onChange={(e) => this.setState({ email: e.target.value })}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <FaUserAlt />
                </InputAdornment>
              )
            }}
          />

          {/* Password */}
          <TextField
            label="Password"
            type={this.state.showPassword ? "text" : "password"}
            fullWidth
            margin="normal"
            value={this.state.password}
            onChange={(e) => this.setState({ password: e.target.value })}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <FaLock />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={this.toggleShowPassword}>
                    {this.state.showPassword ? <FaEyeSlash /> : <FaEye />}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />

          {/* Confirm Password */}
          <TextField
            label="Konfirmasi Password"
            type={this.state.showPassword ? "text" : "password"}
            fullWidth
            margin="normal"
            value={this.state.repeat_password}
            onChange={(e) => this.setState({ repeat_password: e.target.value })}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <FaLock />
                </InputAdornment>
              )
            }}
          />

          {/* Register Button */}
          <Button
            variant="contained"
            color="success"
            fullWidth
            sx={{ mt: 2 }}
            startIcon={<FaUserPlus />}
            onClick={this.handleRegister}
          >
            Daftar
          </Button>

          {/* Navigate Login */}
          <Typography textAlign="center" mt={2}>
            Sudah punya akun?
            <Link href="/login" sx={{ ml: 1 }}>
              Login
            </Link>
          </Typography>
        </Card>
      </Box>
    );
  }
}


const WithNavigation=()=>{
  const navigate=useNavigate()
  return <RegisterPage navigate={navigate}/>
}

export default WithNavigation;