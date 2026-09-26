import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { login as loginApi, register as registerApi } from "../api";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

const normalizePhone = (value) =>
  value.replace(/\D/g, "").replace(/^998/, "").slice(0, 9);

export default function Auth({ mode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, refreshProfile } = useAuth();
  const signup = mode ? mode === "register" : location.pathname === "/register";

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const phoneNumber = normalizePhone(phone);

  const run = async (fn) => {
    setLoading(true);
    setError("");
    setMessage("");

    try {
      await fn();
    } catch (err) {
      const codeValue = err?.data?.code;
      setError(codeValue ? `${err.message} (${codeValue})` : err.message || "Xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (event) => {
    event.preventDefault();

    run(async () => {
      if (phoneNumber.length !== 9) {
        throw new Error("Telefon raqami 9 xonadan iborat bo‘lishi kerak.");
      }

      await login(phoneNumber, password);
      navigate("/profile");
    });
  };

  const handleRegister = (event) => {
    event.preventDefault();

    run(async () => {
      if (phoneNumber.length !== 9) {
        throw new Error("Telefon raqami 9 xonadan iborat bo‘lishi kerak.");
      }

      if (password.length < 6) {
        throw new Error("Parol kamida 6 ta belgidan iborat bo‘lishi kerak.");
      }

      if (password !== confirmPassword) {
        throw new Error("Parollar bir xil emas.");
      }

      await registerApi({
        phoneNumber,
        password,
        email,
        name,
      });

      await refreshProfile();
      navigate("/profile");
    });
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">ARZONFARM</div>
        <h1>{signup ? "Ro‘yxatdan o‘tish" : "Kirish"}</h1>
        <p className="auth-subtitle">
          {signup ? "Hisob yaratish uchun ma’lumotlaringizni kiriting." : "ArzonFarm hisobingizga kiring."}
        </p>

        {error && <div className="auth-error">{error}</div>}
        {message && <div className="auth-success">{message}</div>}

        {!signup ? (
          <form onSubmit={handleLogin} className="auth-form">
            <label>
              Telefon raqami
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="901234567"
                inputMode="tel"
                autoComplete="tel"
                required
              />
            </label>

            <label>
              Parol
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </label>

            <button type="submit" disabled={loading}>
              {loading ? "Kutilmoqda..." : "Kirish"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="auth-form">
            <label>
              Ism
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Ali Valiyev"
                autoComplete="name"
              />
            </label>

            <label>
              Telefon raqami
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="901234567"
                inputMode="tel"
                autoComplete="tel"
                required
              />
            </label>

            <label>
              Email (ixtiyoriy)
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
              />
            </label>

            <label>
              Parol
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                minLength={6}
                required
              />
            </label>

            <label>
              Parolni tasdiqlang
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                minLength={6}
                required
              />
            </label>

            <button type="submit" disabled={loading}>
              {loading ? "Yaratilmoqda..." : "Hisob yaratish"}
            </button>
          </form>
        )}

        <div className="auth-switch">
          {signup ? (
            <>
              Hisobingiz bormi? <Link to="/login">Kirish</Link>
            </>
          ) : (
            <>
              Hisobingiz yo‘qmi? <Link to="/register">Ro‘yxatdan o‘tish</Link>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
