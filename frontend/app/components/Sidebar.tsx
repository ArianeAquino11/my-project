"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import api from "../services/api";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: "🏠" },
  { href: "/usuarios", label: "Usuarios", icon: "👥" },
  { href: "/agenda", label: "Agenda", icon: "📅" },
  { href: "/tareas", label: "Tareas", icon: "✅" },
  { href: "/mensajes", label: "Mensajes", icon: "💬" },
];

type User = {
  id: number;
  name: string;
  email: string;
  avatar: string | null;
};

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    api
      .get("/users/me")
      .then((res) => setUser(res.data))
      .catch(() => {});
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("avatar", file);
    try {
      const res = await api.post("/upload", formData);
      setUser((prev) => (prev ? { ...prev, avatar: res.data.avatar } : prev));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      style={{
        width: "220px",
        minHeight: "100vh",
        background: "#f0eafa",
        padding: "2rem 1rem",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
      }}
    >
      {/* Perfil */}
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <label
          style={{
            cursor: "pointer",
            position: "relative",
            display: "inline-block",
          }}
        >
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              background: "#e2d5f8",
              margin: "0 auto",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: "700",
              color: "#6b4fa0",
              border: "3px solid #6b4fa0",
              position: "relative",
            }}
          >
            {user?.avatar ? (
              <img
                src={user.avatar}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              user?.name?.[0]?.toUpperCase() || "?"
            )}
            {/* Overlay al hacer hover */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                opacity: 0,
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0")}
            >
              📷
            </div>
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            style={{ display: "none" }}
          />
        </label>
        <p
          style={{
            margin: "8px 0 2px",
            fontWeight: "600",
            color: "#3d2a6e",
            fontSize: "14px",
          }}
        >
          {user?.name || "..."}
        </p>
        <p style={{ margin: 0, fontSize: "11px", color: "#9b7fc7" }}>
          {user?.email || ""}
        </p>
      </div>

      {/* Links */}
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px 14px",
            borderRadius: "12px",
            textDecoration: "none",
            background: pathname === link.href ? "#6b4fa0" : "transparent",
            color: pathname === link.href ? "white" : "#6b4fa0",
            fontWeight: pathname === link.href ? "600" : "400",
            fontSize: "14px",
          }}
        >
          <span>{link.icon}</span>
          {link.label}
        </Link>
      ))}

      {/* Logout */}
      <button
        onClick={handleLogout}
        style={{
          marginTop: "auto",
          padding: "10px 14px",
          borderRadius: "12px",
          border: "1px solid #e0d6f5",
          background: "white",
          color: "#e05252",
          fontSize: "14px",
          cursor: "pointer",
          fontWeight: "600",
        }}
      >
        🚪 Cerrar sesión
      </button>
    </div>
  );
}
