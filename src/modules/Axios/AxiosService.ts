import Axios from 'axios';
import Container from 'typedi';
import { io } from 'socket.io-client';
import AuthService from '../Auth/AuthServices';

export const AxiosService=(baseURL:string)=>{
  const base=Axios.create();
  base.defaults.baseURL = baseURL
  return base;
}

export const backendApi=AxiosService(process.env.REACT_APP_BACKEND_API as string);

backendApi.interceptors.request.use((config)=>{
  const auth=Container.get(AuthService);
  auth.load();
  if(auth.data){
    config.headers.Authorization="Bearer "+auth.data.token;
  }
  return config;
})

export const fileUploadApi=AxiosService(process.env.REACT_APP_BACKEND_API+'/file' as string);

fileUploadApi.interceptors.request.use((config)=>{
  config.headers['Content-Type']='multipart/form-data';
  const auth=Container.get(AuthService);
  auth.load();
  if(auth.data){
    config.headers.Authorization="Bearer "+auth.data.token;
  }
  return config;
})

export const socket = io(process.env.REACT_APP_WEBSOCKET as string);