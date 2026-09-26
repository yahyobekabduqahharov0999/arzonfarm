import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getCarts } from "../api";
import "./Profile.css";

export default function Profile() {
  const { user, loading, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [carts, setCarts] = useState([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!loading && !user) navigate("/login", { replace: true });
  }, [loading, user, navigate]);

  useEffect(() => {
    if (!user) return;
    setEmail(user.email || "");
    setName(user.metadata?.name || "");
    getCarts().then((data) => setCarts(Array.isArray(data) ? data : [])).catch(() => setCarts([]));
  }, [user]);

  if (loading || !user) return <div className="profile-state">Yuklanmoqda...</div>;

  const save = async (e) => {
    e.preventDefault(); setSaving(true); setMessage("");
    try { await updateProfile({ email, metadata: { ...(user.metadata || {}), name } }); setMessage("Profil yangilandi."); }
    catch (err) { setMessage(err.message || "Saqlashda xatolik."); }
    finally { setSaving(false); }
  };

  return <main className="profile-page"><section className="profile-card"><div className="profile-head"><div className="profile-avatar">{(name || user.phone_number || "U").slice(0,1).toUpperCase()}</div><div><h1>Profil</h1><p>{user.role}</p></div></div><div className="profile-info"><div><span>Telefon</span><strong>{user.phone_number}</strong></div><div><span>Rol</span><strong>{user.role}</strong></div></div><form onSubmit={save} className="profile-form"><label>Ism<input value={name} onChange={(e)=>setName(e.target.value)} /></label><label>Email<input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} /></label><button disabled={saving}>{saving ? "Saqlanmoqda..." : "Saqlash"}</button></form>{message && <p className="profile-message">{message}</p>}<div className="profile-links"><Link to="/cart">Savat ({carts.length})</Link><button onClick={()=>{logout();navigate("/")}}>Chiqish</button></div></section></main>;
}
