"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "../services/api";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleRegister = async () => {
    try {
      const res = await api.post("/auth/register", form);
      localStorage.setItem("token", res.data.token);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.error?.message || "Error al registrarse");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f5f0ff",
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "2.5rem",
          width: "360px",
          border: "1px solid #e0d6f5",
        }}
      >
        <h1 style={{ color: "#3d2a6e", marginTop: 0, fontSize: "24px" }}>
          Crear cuenta
        </h1>

        {error && (
          <p
            style={{
              color: "#e05252",
              background: "#fff5f5",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            {error}
          </p>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input
            placeholder="Nombre"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #e0d6f5",
              fontSize: "14px",
            }}
          />
          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #e0d6f5",
              fontSize: "14px",
            }}
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleRegister()}
            style={{
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #e0d6f5",
              fontSize: "14px",
            }}
          />
          <button
            onClick={handleRegister}
            style={{
              padding: "12px",
              borderRadius: "10px",
              background: "#6b4fa0",
              color: "white",
              border: "none",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              marginTop: "8px",
            }}
          >
            Registrarse
          </button>

          <p
            style={{
              textAlign: "center",
              fontSize: "14px",
              color: "#9b7fc7",
              margin: 0,
            }}
          >
            ¿Ya tenés cuenta?{" "}
            <Link href="/login" style={{ color: "#6b4fa0", fontWeight: "600" }}>
              Iniciá sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
