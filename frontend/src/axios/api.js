import { instance } from "./axios";
import axios from "axios";
export const login=async(data)=>{
    const res=await instance.post("/user/login",data,{
    withCredentials: true,
  });
    console.log(res.data)
    return res.data;
}

export const register=async(data)=>{
  const res=await instance.post("/user/signup",data,{
    withCredentials: true,
  });
    return res.data;
}
export const getAllAssignments=async()=>{
  const res=await instance.get("/assignment/all",{withCredentials: true,})
  
  return res.data
}

export const getSingleAssignment=async(id)=>{
   const res=await instance.get(`/assignment/${id}`,{withCredentials: true,})
    return res.data
}
export const executeQuery=async(query,id)=>{
const res=await instance.post(`/assignment/${id}/run`,query,{withCredentials: true,})
return res.data
}

export const getAiHint=async(query,id)=>{
  const res=await instance.post(`/hint/${id}`,query,{withCredentials: true,})
return res.data
}
export const getAuth=async()=>{
    try {
        const res=await instance.get("/user/me");
        
        return res.data
    } catch (error) {
        return null
    }
}

export const logout=async()=>{
    const res=await instance.post("/user/logout");
    return res.data;
}