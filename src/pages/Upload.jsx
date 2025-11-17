import React, {useState} from "react";
import client from "../api/client";

export default function UploadPage(){
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(10);
  const [status, setStatus] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if(!file){ setStatus("Select a video"); return; }
    const fd = new FormData();
    fd.append("video", file);
    fd.append("title", title);
    fd.append("price", String(price));
    try{
      setStatus("Uploading...");
      const res = await client.post("/upload", fd, { headers: {'Content-Type':'multipart/form-data'} });
      setStatus("Uploaded. Credits added if duration >= 300 sec.");
    }catch(err){
      setStatus("Upload failed");
    }
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-4">Upload Course Video</h1>
      <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded shadow">
        <div>
          <label className="block text-sm font-medium">Title</label>
          <input value={title} onChange={e=>setTitle(e.target.value)} className="mt-1 w-full border rounded px-3 py-2"/>
        </div>
        <div>
          <label className="block text-sm font-medium">Price (credits)</label>
          <input type="number" value={price} onChange={e=>setPrice(Number(e.target.value))} className="mt-1 w-full border rounded px-3 py-2"/>
        </div>
        <div>
          <label className="block text-sm font-medium">Video file (mp4)</label>
          <input type="file" accept="video/*" onChange={e=>setFile(e.target.files?.[0]||null)} />
        </div>
        <div>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded">Upload</button>
        </div>
        {status && <div className="text-sm text-gray-600">{status}</div>}
      </form>
    </div>
  );
}
