"use client";

import { useEffect, useState } from "react";
import api from "../services/api";
import ProtectedRoute from "../components/ProtectedRoute";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function Dashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: "Usuarios", value: users.length, icon: "👥" },
    { label: "Tareas", value: 5, icon: "✅" },
    { label: "Eventos hoy", value: 2, icon: "📅" },
    { label: "Mensajes", value: 8, icon: "💬" },
  ];

  return (
    <ProtectedRoute>
      <div>
        <div style={{ marginBottom: "2rem" }}>
          <h1
            style={{
              fontSize: "28px",
              fontWeight: "600",
              color: "#3d2a6e",
              margin: 0,
            }}
          >
            Hola, {users.length > 0 ? users[0].name : ""}! 👋
          </h1>
          <p style={{ color: "#9b7fc7", margin: "4px 0 0" }}>
            Bienvenida a tu dashboard
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "16px",
            marginBottom: "2rem",
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "1.25rem",
                border: "1px solid #e0d6f5",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <span style={{ fontSize: "24px" }}>{stat.icon}</span>
              <p
                style={{
                  margin: 0,
                  fontSize: "28px",
                  fontWeight: "600",
                  color: "#3d2a6e",
                }}
              >
                {loading ? "..." : stat.value}
              </p>
              <p style={{ margin: 0, fontSize: "13px", color: "#9b7fc7" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "16px",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "1.25rem",
              border: "1px solid #e0d6f5",
            }}
          >
            <h2
              style={{
                fontSize: "16px",
                fontWeight: "600",
                color: "#3d2a6e",
                marginTop: 0,
              }}
            >
              Últimos usuarios
            </h2>
            {loading ? (
              <p style={{ color: "#9b7fc7", fontSize: "14px" }}>Cargando...</p>
            ) : (
              users
                .slice(-3)
                .reverse()
                .map((user, i, arr) => (
                  <div
                    key={user.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "8px 0",
                      borderBottom:
                        i < arr.length - 1 ? "1px solid #f0eafa" : "none",
                    }}
                  >
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        background: "#e2d5f8",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "13px",
                        fontWeight: "600",
                        color: "#6b4fa0",
                      }}
                    >
                      {user.name[0].toUpperCase()}
                    </div>
                    <div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "14px",
                          color: "#3d2a6e",
                        }}
                      >
                        {user.name}
                      </p>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "12px",
                          color: "#9b7fc7",
                        }}
                      >
                        {user.email}
                      </p>
                    </div>
                  </div>
                ))
            )}
          </div>

          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "1.25rem",
              border: "1px solid #e0d6f5",
            }}
          >
            <h2
              style={{
                fontSize: "16px",
                fontWeight: "600",
                color: "#3d2a6e",
                marginTop: 0,
              }}
            >
              Próximos eventos
            </h2>
            {[
              { titulo: "Reunión de equipo", hora: "10:00" },
              { titulo: "Revisión de proyecto", hora: "14:00" },
              { titulo: "Call con cliente", hora: "16:30" },
            ].map((evento, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: i < 2 ? "1px solid #f0eafa" : "none",
                }}
              >
                <span style={{ fontSize: "14px", color: "#3d2a6e" }}>
                  {evento.titulo}
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    color: "#6b4fa0",
                    fontWeight: "600",
                    background: "#f0eafa",
                    padding: "2px 8px",
                    borderRadius: "20px",
                  }}
                >
                  {evento.hora}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
