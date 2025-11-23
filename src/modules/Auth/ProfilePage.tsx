import React, { Component } from "react";
import { observer } from "mobx-react";
import { Container as Container2 } from "typedi";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Card,
  CardContent,
  Select,
  MenuItem
} from "@mui/material";
import AuthService from "./AuthServices";

interface State {
  editable: boolean;
  name?: string;
  birthDate?: string;
  gender?: string;
  phone?: string;
  address?: string;
  profilePicture?: any | null;
  email?: string | null;
  password?: string | null;
}

@observer
export default class ProfilePage extends Component<{}, State> {
  userStore=Container2.get(AuthService);

  state: State = {
    editable: false,
    name: this.userStore.data?.user.profile.name,
    birthDate: this.userStore.data?.user.profile.birthDate,
    gender:this.userStore.data?.user.profile.gender,
    phone: this.userStore.data?.user.profile.phone,
    address:this.userStore.data?.user.profile.address,
  };

  toggleEdit = () => {
    this.setState({ editable: !this.state.editable });
  };

  saveChanges = () => {
    this.userStore.updateUser({
      name: this.state.name,
      birthDate: this.state.birthDate,
      gender: this.state.gender,
      phone: this.state.phone,
      address: this.state.address,
    });
    this.setState({ editable: false });
  };

  cancelChanges = () => {
    this.setState({
      editable: false,
      name: this.userStore.data?.user.profile.name,
      birthDate: this.userStore.data?.user.profile.birthDate,
      gender:this.userStore.data?.user.profile.gender,
      phone: this.userStore.data?.user.profile.phone,
      address:this.userStore.data?.user.profile.address,
    });
  };

  render() {
    const { editable } = this.state;

    return (
      <Container sx={{ py: 4 }}>
        <Typography variant="h5" fontWeight="bold" mb={3}>
          Profil Saya
        </Typography>

        <Card sx={{ maxWidth: 500 }}>
          <CardContent>
            <Box display="flex" flexDirection="column" gap={2}>
              <TextField
                label="Nama"
                value={this.state.name}
                disabled={!editable}
                onChange={(e) => this.setState({ name: e.target.value })}
              />

              <TextField
                label="Birth Date"
                type="date"
                value={this.state.birthDate}
                disabled={!editable}
                onChange={(e) => this.setState({ birthDate: e.target.value })}
              />

              <Select
                label="Gender"
                value={this.state.gender}
                disabled={!editable}
                onChange={(e) => this.setState({ gender: e.target.value })}
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
              </Select>

              <TextField
                label="No. Telepon"
                value={this.state.phone}
                disabled={!editable}
                onChange={(e) => this.setState({ phone: e.target.value })}
              />

              <TextField
                label="Address"
                value={this.state.address}
                disabled={!editable}
                onChange={(e) => this.setState({ address: e.target.value })}
              />

              {!editable ? (
                <Button variant="contained" onClick={this.toggleEdit}>
                  Edit Profil
                </Button>
              ) : (
                <Box display="flex" gap={2}>
                  <Button
                    variant="contained"
                    color="success"
                    onClick={this.saveChanges}
                    fullWidth
                  >
                    Simpan
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={this.cancelChanges}
                    fullWidth
                  >
                    Batal
                  </Button>
                </Box>
              )}
            </Box>
          </CardContent>
        </Card>
      </Container>
    );
  }
}
