import React, {useEffect, useState} from "react";
import client from "../api/client";

export default function CoursesPage(){
  const [courses, setCourses] = useState([]);
  useEffect(()=>{
    client.get("/courses").then(r=>setCourses(r.data.courses)).catch(()=>setCourses([]));
  },[]);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Available Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map(c=>(
          <div key={c.id} className="bg-white rounded shadow p-4">
            <h3 className="font-semibold">{c.title}</h3>
            <p className="text-sm mt-2">{c.description}</p>
            <div className="mt-3 flex items-center justify-between">
              <div className="text-sm font-semibold">{c.price} credits</div>
              <button className="px-3 py-1 rounded bg-indigo-600 text-white">Enroll</button>
            </div>
          </div>
        ))}
        {courses.length===0 && <div className="text-muted">No courses yet.</div>}
      </div>
    </div>
  );
}
