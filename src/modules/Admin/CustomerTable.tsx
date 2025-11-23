import React from "react";
import { observer } from "mobx-react";
import Container, { Inject } from "typedi";
import {
  Table, TableBody, TableCell, TableHead, TableRow,
  IconButton
} from "@mui/material";
import { FaEdit, FaTrash } from "react-icons/fa";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button
} from "@mui/material";

// stores/ProfileStore.ts
import { Service } from "typedi";
import { makeAutoObservable } from "mobx";
import { backendApi } from "../Axios/AxiosService";
import { formatDayDateTime } from "../../utils/helpers";

export interface Profile {
  userId?: string;
  name?: string | null;
  birthDate?: Date | string | null;
  gender?: string | null;
  phone?: string | null;
  address?: string | null;
  profilePicture?: any | null;
  email?: string | null;
  password?: string | null;
}


@Service()
export class ProfileStore {
  profiles: Profile[] = [];

  constructor() {
    makeAutoObservable(this);
  }

  async loadProfiles() {
    await backendApi.get('/profile?limit=20&includes=user').then((response) => {
      this.profiles = response.data.data.map((item: any) => ({
        ...item,
        email: item.user?.email || '',
      }));
    }).catch(error => {
      console.error("Failed to load Profiles:", error);
    });
  }

  getAll(): Profile[] {
    return this.profiles;
  }

  getByUserId(userId: string): Profile | undefined {
    return this.profiles.find(p => p.userId === userId);
  }

  async create(profile: Profile) {
    await backendApi.post('/profile', profile);
    this.profiles.push(profile);
  }

  async update(profile: Profile) {
    await backendApi.put('/profile/' + profile.userId, profile).then(() => {
      const idx = this.profiles.findIndex(p => p.userId === profile.userId);
      if (idx !== -1) this.profiles[idx] = profile;
    });
  }

  async delete(userId: string) {
    await backendApi.delete('/profile/' + userId).then(() => {
      this.profiles = this.profiles.filter(p => p.userId !== userId);
    })
  }
}


@observer
export class ProfileForm extends React.Component<any> {
  profileStore = Container.get(ProfileStore);

  state = {
    email: "", password: "",
    userId: "0", name: "", birthDate: "2025-11-22", gender: "", phone: "", address: ""
  };

  componentDidUpdate(prev: any) {
    if (this.props.Profile !== prev.Profile && this.props.Profile) {
      this.setState({ ...this.props.Profile });
    }
  }

  save = () => {
    const profile = { ...this.state } as Profile;
    if (this.props.Profile) this.profileStore.update(profile);
    else this.profileStore.create(profile);
    this.props.onClose();
  };

  getTypeofField(key:string){
    if(['birthDate'].includes(key)){
      return 'date'
    }
    return typeof (this.state as any)[key] === "number" ? "number" : "text"
  }

  render() {
    const { open, onClose } = this.props;
    return (
      <Dialog open={open} onClose={onClose} fullWidth>
        <DialogTitle>{this.props.Profile ? "Edit" : "Add"} Profile</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {Object.keys(this.state).map(key => (
            <TextField key={key} label={key}
              type={this.getTypeofField(key)}
              value={(this.state as any)[key]}
              onChange={(e) => this.setState({ [key]: e.target.value })}
            />
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button onClick={this.save} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    );
  }
}


@observer
export default class CustomerTable extends React.Component {
  profileStore = Container.get(ProfileStore);

  state = { open: false, selected: null };

  componentDidMount(): void {
    this.profileStore.loadProfiles();
  }

  render() {
    const { profiles } = this.profileStore;

    return (
      <>
        <Button variant="contained" sx={{ mb: 2 }}
          onClick={() => this.setState({ open: true, selected: null })}>
          Add Profile
        </Button>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Birth Date</TableCell>
              <TableCell>Gender</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Address</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {profiles.map((p: Profile) => (
              <TableRow key={p.userId}>
                <TableCell>{p.name}</TableCell>
                <TableCell>{formatDayDateTime(p.birthDate as string)}</TableCell>
                <TableCell>{p.gender}</TableCell>
                <TableCell>{p.phone}</TableCell>
                <TableCell>{p.address}</TableCell>
                <TableCell>
                  <IconButton onClick={() =>
                    this.setState({ open: true, selected: p })}>
                    <FaEdit />
                  </IconButton>
                  <IconButton onClick={() => this.profileStore.delete(p.userId!)}>
                    <FaTrash />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <ProfileForm
          open={this.state.open}
          Profile={this.state.selected}
          onClose={() => this.setState({ open: false })}
        />
      </>
    );
  }
}
