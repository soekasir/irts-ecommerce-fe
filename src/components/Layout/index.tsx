// stores/CartStore.ts
import { makeAutoObservable } from "mobx";
import React from "react";
import { observer } from "mobx-react";
import { inject } from "mobx-react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Badge,
  InputBase,
  Box,
  Avatar,
  Container,
} from "@mui/material";
import { FaSearch, FaShoppingCart, FaBell, FaEnvelope } from "react-icons/fa";
import { Service, Container as ContainerTypeDi } from "typedi";
import { NotificationIcon } from "./Notification";
import { ShoppingCartIcon } from "./ShopingCart";
import { EmailIcon } from "./Email";
import { Profile } from "./Profile";
import { Link } from "react-router-dom";

@Service()
export class CartStore {
  items: number = 2;

  constructor() {
    makeAutoObservable(this);
  }

  addItem() {
    this.items++;
  }
}

@Service()
export class UserStore {
  notifications: number = 3;
  emails: number = 5;
  userName: string = "John Doe";

  constructor() {
    makeAutoObservable(this);
  }
}

interface Props {
  cartStore?: CartStore;
  userStore?: UserStore;
}

@observer
export class Header extends React.Component<Props> {
  cartStore = ContainerTypeDi.get(CartStore);
  userStore = ContainerTypeDi.get(UserStore);
  render() {

    return (
      <AppBar position="fixed" sx={{ background: "#fff", color: "#333" }}>
        <Toolbar sx={{ display: "flex", gap: 2, justifyContent: "space-between" }}>
          <Box sx={{ fontWeight: "bold", fontSize: 20, flexGrow: 0 }}>
            <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
              E-Commerce
            </Link>
          </Box>

          
          {/* Search Field */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              px: 1.5,
              bgcolor: "#eee",
              borderRadius: "6px",
              flexGrow: 1,
              maxWidth: 450,
            }}
          >
            <FaSearch />
            <InputBase placeholder="Search products..." sx={{ ml: 1, flex: 1 }} />
          </Box>


          <Box sx={{ display:"flex", gap: 2 }}>
            {/* Cart */}
            <IconButton>
              <ShoppingCartIcon/>
            </IconButton>

            {/* Notifications */}
            <IconButton>
              <NotificationIcon/>
            </IconButton>

            {/* Email */}
            <IconButton>
              <EmailIcon/>
            </IconButton>

            {/* Profile */}
            <IconButton>
              <Profile/>
            </IconButton>
          </Box>

        </Toolbar>
      </AppBar>
    );
  }
}


interface LayoutProps {
  children: React.ReactNode;
}


export default class Layout extends React.Component<LayoutProps> {
  render() {
    return (
      <>
        <Header />
        {/* Offset so content not behind AppBar */}
        <Toolbar />
        <Container sx={{ mt: 2 }}>{this.props.children}</Container>
      </>
    );
  }
}
