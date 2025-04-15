/// <reference types="vite/client" />\

interface UserRegister{
    firstname:string,
    lastname:string,
    username:string,
    email:string,
    password:string
}

interface UserLogin{
    email:string,
    password:string
}

interface RegisterResponse {
    message: string;
    user: userRegister;
}


interface User {
    _id: string;
    firstname: string;
    lastname: string;
    username: string;
    email: string;
    role:String;
    password: string;
    createdAt: string;  // ISO date string
    updatedAt: string;  // ISO date string
}


interface UserState {
    success: boolean;
    user: User|undefined;
    loading: boolean;
}


interface StampForm {
  name: string;
  description: string;
  price: number;
  stock: number;
  images: File[];
  beginDate: string;
}


interface Stamp {
  category: any;
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  active: boolean;
  images: Array<{
    publicUrl: string;
    publicId: string;
  }>;
  beginDate: string; 
  endDate: string;   
  createdAt?: string;
  updatedAt?: string;
}

  
  type StampResponse = {
    success: boolean;
    stamps: Stamp[];
    message:String;
  };
  
  type SingleStampResponse = {
    success: boolean;
    stamp: Stamp;
  };
  
interface StampState {
  stamps: Stamp[];
  selectedStamp?: Stamp;
  loading: boolean;
  success: boolean;
  error?: string;
}

type UploadPhotoResponse = {
  success: boolean;
  wave: {
    _id: string;
    publicId: string;
    url: string;
    createdAt: string; // ISO date string
    __v: number;
  }[];
};
