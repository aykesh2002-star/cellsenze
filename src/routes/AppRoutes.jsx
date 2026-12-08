import { Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import AuthLayout from "../layouts/AuthLayout";
import UserLayout from "../layouts/UserLayout";

import ProtectedRoute from "./ProtectedRoute";

// Public pages
import Home from "../pages/public/Home";
import Explore from "../pages/public/Explore";
import PhoneDetails from "../pages/public/PhoneDetails";
import Compare from "../pages/public/Compare";

// Authentication pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

// User pages
import Dashboard from "../pages/user/Dashboard";
import Chatbot from "../pages/user/Chatbot";
import ChatHistory from "../pages/user/ChatHistory";
import SearchHistory from "../pages/user/SearchHistory";
import Favorites from "../pages/user/Favorites";
import RecentlyViewed from "../pages/user/RecentlyViewed";
import Recommendations from "../pages/user/Recommendations";
import Profile from "../pages/user/Profile";
import Settings from "../pages/user/Settings";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/phones/:id" element={<PhoneDetails />} />
        <Route path="/compare" element={<Compare />} />
      </Route>

      {/* Authentication Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      {/* Protected User Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/account" element={<UserLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="chatbot" element={<Chatbot />} />
          <Route path="chat-history" element={<ChatHistory />} />
          <Route path="search-history" element={<SearchHistory />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="recently-viewed" element={<RecentlyViewed />} />
          <Route path="recommendations" element={<Recommendations />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>

    </Routes>
  );
}