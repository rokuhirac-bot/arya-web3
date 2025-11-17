import React from "react";
import { Link } from "wouter";

export default function Home(){
  return (
    <div className="space-y-6">
      <section className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white rounded-lg p-12">
        <h1 className="text-4xl font-bold">Teach a skill. Earn credits. Learn endlessly.</h1>
        <p className="mt-4 max-w-2xl">Upload videos, price your courses, and use credits you earn to enroll in other people's courses.</p>
        <div className="mt-6">
          <Link href="/upload"><a className="bg-white text-indigo-600 px-4 py-2 rounded font-semibold">Start teaching</a></Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold">How credits work</h2>
        <ol className="list-decimal pl-6 mt-2 space-y-2">
          <li>Upload a 5 minute (or more) video — earn 10 credits automatically.</li>
          <li>Set a course price (credits). Students can enroll by spending credits.</li>
          <li>Admin and transactions are logged in the backend.</li>
        </ol>
      </section>
    </div>
  );
}
