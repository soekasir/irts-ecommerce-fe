// pages/LoginPage.tsx
import React, { Component } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Card,
  IconButton,
  InputAdornment,
  Link
} from "@mui/material";
import { FaLock, FaUserAlt, FaEye, FaEyeSlash } from "react-icons/fa";
import { observer } from "mobx-react";
import { backendApi } from "../Axios/AxiosService";
import Container from "typedi";
import AuthService from "./AuthServices";
import { NavigateFunction, Navigation, useNavigate, useNavigation } from "react-router-dom";

interface State {
  email: string;
  password: string;
  showPassword: boolean;
}

interface Props{
  navigate:NavigateFunction
}

@observer
export class LoginPage extends Component<Props, State> {
  auth=Container.get(AuthService)
  state: State = {
    email: "",
    password: "",
    showPassword: false
  };

  handleLogin = () => {
    this.auth.login({
      email: this.state.email,
      password: this.state.password
    }).then(()=>{
      this.props.navigate("/")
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
        <Card sx={{ width: 400, p: 4, borderRadius: 3 }}>
          <Typography variant="h5" fontWeight="bold" textAlign="center" mb={2}>
            Login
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

          {/* Login Button */}
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2 }}
            onClick={this.handleLogin}
          >
            Login
          </Button>

          {/* Navigate Register */}
          <Typography textAlign="center" mt={2}>
            Belum punya akun?
            <Link href="/register" sx={{ ml: 1 }}>
              Register
            </Link>
          </Typography>
        </Card>
      </Box>
    );
  }
}

const WithNavigation=()=>{
  const navigate=useNavigate()
  return <LoginPage navigate={navigate}/>
}

export default WithNavigation;