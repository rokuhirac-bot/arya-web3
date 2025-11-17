import React, {useEffect, useState} from "react";
import client from "../api/client";

export default function Dashboard(){
  const [me, setMe] = useState(null);
  useEffect(()=>{
    client.get("/auth/me").then(r=>setMe(r.data.user)).catch(()=>setMe(null));
  },[]);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      {me ? (
        <div className="bg-white p-6 rounded shadow space-y-4">
          <div><strong>Username:</strong> {me.username}</div>
          <div><strong>Credits:</strong> {me.credits}</div>
          <div><strong>Courses taught:</strong> {me.courses_count || 0}</div>
        </div>
      ) : <div>Please log in to see your dashboard.</div>}
    </div>
  );
}
