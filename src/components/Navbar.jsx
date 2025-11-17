import React from "react";
import { Link } from "wouter";
import useAuth from "../hooks/useAuth";
import CreditBadge from "./CreditBadge";

export default function Navbar(){
  const { user, loading } = useAuth();

  return (
    <header className="bg-white/90 backdrop-blur sticky top-0 z-50 border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/"><a className="text-2xl font-bold">SkillShare</a></Link>
          <nav className="hidden md:flex gap-2 ml-4">
            <Link href="/courses"><a className="px-3 py-1 rounded hover:bg-gray-100">Browse</a></Link>
            <Link href="/dashboard"><a className="px-3 py-1 rounded hover:bg-gray-100">Dashboard</a></Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          {!loading && user && <CreditBadge credits={user.credits || 0} />}
          <Link href="/upload"><a className="px-3 py-1 rounded bg-blue-600 text-white">Upload</a></Link>
          <Link href="/admin-login"><a className="px-3 py-1 rounded border">Admin</a></Link>
        </div>
      </div>
    </header>
  );
}
