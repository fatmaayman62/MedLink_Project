import React from "react";
import { Navigate, useLocation } from "react-router-dom";

function ProtectedRouting({ children }) {
  const savedData = JSON.parse(localStorage.getItem("userAuth"));
  const selectedUser = localStorage.getItem("userConfigeration");

  const location = useLocation();
  const firstPath = "/" + location.pathname.split("/")[1];

  const isAuthPage =
    firstPath === "/login" || firstPath === "/register";

  // =========================
  // ❌ CASE 1: NO USER LOGIN YET
  // =========================
  if (!savedData) {
    // لو اختار role بالفعل
    if (selectedUser) {
      // يسمح بالدخول login/register
      if (isAuthPage) {
        return children;
      }

      // أي حاجة تانية → يرجع للـ login/register
      return <Navigate to="/login" replace />;
    }

    // لو مفيش role → خليه في /
    if (firstPath === "/") {
      return children;
    }

    return <Navigate to="/" replace />;
  }

  // =========================
  // ✅ CASE 2: USER LOGGED IN
  // =========================

  const rolePath = `/${savedData.role}`;

  // ممنوع login/register بعد تسجيل الدخول
  if (isAuthPage) {
    return <Navigate to={rolePath} replace />;
  }

  // حماية الـ routes
  if (firstPath !== rolePath) {
    return <Navigate to={rolePath} replace />;
  }

  return children;
}

export default ProtectedRouting;