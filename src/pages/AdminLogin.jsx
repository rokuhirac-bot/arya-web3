import React, {useState} from "react";
import client from "../api/client";
import { useLocation } from "wouter";

export default function AdminLogin(){
  const [secret, setSecret] = useState("");
  const [err, setErr] = useState("");
  const [_loc, setLoc] = useLocation();

  const submit = async (e) => {
    e.preventDefault();
    try{
      const res = await client.post("/admin/login", { secret });
      if(res.data.ok){
        // simple admin token set in localStorage for demo
        localStorage.setItem("admin_token", res.data.token);
        setLoc("/dashboard");
      }else{
        setErr("Invalid secret");
      }
    }catch(err){
      setErr("Login failed");
    }
  };

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
      <form onSubmit={submit} className="bg-white p-6 rounded shadow space-y-3">
        <input value={secret} onChange={e=>setSecret(e.target.value)} placeholder="Admin secret" className="w-full border rounded px-3 py-2"/>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 rounded bg-indigo-600 text-white">Login</button>
        </div>
        {err && <div className="text-sm text-red-600">{err}</div>}
      </form>
    </div>
  );
}
