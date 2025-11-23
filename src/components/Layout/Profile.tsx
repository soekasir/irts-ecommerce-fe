import React, { Component, createRef, ReactNode } from "react";
import { observer } from "mobx-react";
import { makeAutoObservable, makeObservable, observable } from "mobx";
import {
  AppBar,
  Box,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Collapse,
  Avatar,
  Tooltip,
  Grid,
  Badge,
} from "@mui/material";
import { MenuItem, menuItems } from "../../pages";
import { Link, useNavigate } from "react-router-dom";
import { Popper, Paper, ClickAwayListener } from "@mui/material";
import { useRef, useState } from "react";
import Container from "typedi";
import AuthService from "../../modules/Auth/AuthServices";


@observer
export class Profile extends Component {
  auth=Container.get(AuthService);

  anchorRef:any = createRef<any>();
  open:boolean=false;

  constructor(props:any){
    super(props)
    makeObservable(this,{
      open:observable
    })
  }

  handleToggle = () => {
    this.open=!this.open;
  };

  handleClose = () => {
    this.open=false;
  };

  logout=()=>{
    this.auth.logout()
  }

  render(){
    return (
      <>
        <ClickAwayListener onClickAway={this.handleClose}>
          <Box ref={this.anchorRef} onClick={this.handleToggle} sx={{ cursor: "pointer" }}>
            <Tooltip title="Profile" arrow>
              <Avatar alt="Profile" sx={{ width: 32, height: 32 }} src={this.auth.data?"https://i.pravatar.cc/40":""} />
            </Tooltip>
          </Box>
        </ClickAwayListener>
  
        <Popper open={this.open} anchorEl={this.anchorRef?.current} placement="bottom-start">
          {!this.auth.data && <Paper elevation={3} sx={{ p: 2, minWidth: 250, marginTop:'1.5rem' }}>
            <ul style={{ margin: 0, padding: "0.5rem 0 0 1rem", display:"flex", flexDirection:"column", gap:".5rem" }}>
              <Link to={"/login"}>Login</Link>
              <Link to={"/register"}>Register</Link>
            </ul>
          </Paper>}
          {this.auth.data && <Paper elevation={3} sx={{ p: 2, minWidth: 250, marginTop:'1.5rem' }}>
            <strong>Account</strong>
            <ul style={{ margin: 0, padding: "0.5rem 0 0 1rem", display:"flex", flexDirection:"column", gap:".5rem" }}>
              {this.auth.isAdmin && <Link to={"/admin"}>
                <ul className="btn">Admin Dashboard</ul>
              </Link>}
              <Link to={"/profile"}>
                <ul className="btn">Profile</ul>
              </Link>
              <ul className="btn" onClick={this.logout}>Logout</ul>
            </ul>
          </Paper>}
        </Popper>
      </>
    );
  }

};


/**
 * 
menggunakan react typescript, mobx, typedi, mui material, class component oop
buatlah product card yang berisi foto, nama product, harga, rating, terjual brp, dan persentasi diskon dikanan atas foto
 */