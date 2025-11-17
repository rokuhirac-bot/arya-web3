import { useState, useEffect } from "react";
import client from "../api/client";

/*
  Note: This is a simple placeholder auth hook.
  Replace with Replit Auth SDK or other OAuth provider in production.
*/
export default function useAuth(){
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    // try fetch current user
    client.get("/auth/me").then(res=>{
      setUser(res.data.user);
    }).catch(()=>{}).finally(()=>setLoading(false));
  }, []);

  const login = async (email, password) => {
    const res = await client.post("/auth/login", {email, password});
    setUser(res.data.user);
    return res.data;
  };

  const logout = async () => {
    await client.post("/auth/logout");
    setUser(null);
  };

  return { user, loading, login, logout, setUser };
}
