import React from "react";
import { Route, Switch } from "wouter";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import UploadPage from "./pages/Upload";
import AdminLogin from "./pages/AdminLogin";
import CoursesPage from "./pages/Courses";

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="container mx-auto px-4 py-8 flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/courses" component={CoursesPage} />
          <Route path="/upload" component={UploadPage} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/admin-login" component={AdminLogin} />
        </Switch>
      </main>
      <footer className="bg-white border-t py-4 text-center">
        © SkillShare scaffold
      </footer>
    </div>
  );
}
