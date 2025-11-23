import Container, { Service } from "typedi";
import DatabaseLocal from "../../utils/DatabaseLocal";
import { makeAutoObservable, runInAction } from "mobx";
import { catchErr } from "../../utils/helpers";
import { backendApi } from "../Axios/AxiosService";

interface DataAuth {
  token: string;
  user: {
    id: string;
    email: string;
    profile: {
      gender?: string;
      birthDate: string;
      name: string;
      department: string;
      role: string;
      phone: string;
      address?: string;
      profilePicture: string;
    }
  }
}

export interface ComponentPermission {
  actionName: string;
  resource: string;
  operation?: string[];
  targetComponent: string;
  roles: string[];         // Role name
  departments: string[];   // Department name
}

type PermissionProps = {
  action: string;
  operation?: string; // tambah support untuk operation
  children: React.ReactNode;
};

export const WithPermission = ({ action, operation, children }: PermissionProps) => {
  const authStore = Container.get(AuthService);
  return authStore.hasPermission(action, operation) ? <>{children}</> : null;
};


@Service()
export default class AuthService {
  data: DataAuth | null= null;
  permissions: ComponentPermission[] = [];
  loading = false;

  constructor() {
    makeAutoObservable(this);
    this.load();
    this.loadPermissions();
  }

  get isAdmin() {
    return !!this.data?.user.profile.role;
  }

  load() {
    let data = DatabaseLocal.getItem("ad");
    if (data) {
      this.data = JSON.parse(data);
    } else {
      this.data = null;
    }
  }

  async login(data: any) {
    return backendApi.post('/auth/signin', data).then((res) => {
      DatabaseLocal.setItem("ad", JSON.stringify(res.data.data));
      this.data = res.data.data;
    }).catch(catchErr)
  }

  logout() {
    DatabaseLocal.removeItem('ad')
    this.data = null;
  }

  get savebleData() {
    return ({
      id: this.data?.user.id,
      email: this.data?.user.email,
      name: this.data?.user.profile.name
    })
  }

  async updateUser(profile: Partial<DataAuth["user"]["profile"]>) {
    await backendApi.put('/profile/' + this.data?.user.id, profile).then(() => {
      this.data!.user.profile = { ...this.data!.user.profile, ...profile };
    });
  }

  async loadPermissions() {
    this.loading = true;
    try {
      if(this.data?.user.profile){
        const { role, department } = this.data?.user.profile;
        const res = await backendApi.get('/permission', {
          params: {
            role,
            department,
          }
        });
  
        runInAction(() => {
          this.permissions = res.data.data; // simpan array ComponentPermission[]
          this.loading = false;
        });
      }
    } catch (err) {
      console.error("Failed to load permissions", err);
      this.loading = false;
    }
  }

  hasPermission(actionName: string, operation?: string): boolean {
    const role = this.data?.user.profile.role;
    const department = this.data?.user.profile.department;
  
    if (!role || !department) return false;
  
    return this.permissions.some((perm) => {
      const matchAction = perm.actionName === actionName;
      const matchOperation = !operation || perm.operation?.includes(operation);
      const matchRole = perm.roles.includes(role);
      const matchDept = perm.departments.includes(department);
  
      return matchAction && matchOperation && matchRole && matchDept;
    });
  }
  
}