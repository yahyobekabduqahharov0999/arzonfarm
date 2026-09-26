import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createCart, deleteCart, getCarts, getPharmacies } from "../api";
import { useAuth } from "../context/AuthContext";
import "./Cart.css";

export default function Cart() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [carts, setCarts] = useState([]);
  const [pharmacies, setPharmacies] = useState([]);
  const [pharmacy, setPharmacy] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true); setError("");
    try { const [cartData, pharmacyData] = await Promise.all([getCarts(), getPharmacies()]); setCarts(Array.isArray(cartData)?cartData:[]); setPharmacies(Array.isArray(pharmacyData)?pharmacyData:[]); }
    catch (err) { setError(err.message || "Savatni yuklashda xatolik."); }
    finally { setLoading(false); }
  };
  useEffect(()=>{ if(!authLoading && !isAuthenticated) navigate("/login",{replace:true}); else if(isAuthenticated) load(); },[authLoading,isAuthenticated]);
  if (authLoading || (!isAuthenticated && loading)) return <div className="cart-state">Yuklanmoqda...</div>;

  const addCart = async () => { if(!pharmacy) return; try { await createCart(Number(pharmacy)); setPharmacy(""); await load(); } catch(err){setError(err.message || "Savat yaratilmadi.");} };
  const removeCart = async (id) => { try { await deleteCart(id); await load(); } catch(err){setError(err.message || "Savat o‘chirilmadi.");} };
  const pharmacyName = (id) => pharmacies.find(p=>p.id===id)?.name || `Dorixona #${id}`;

  return <main className="cart-page"><section className="cart-card"><div className="cart-header"><div><h1>Savatlarim</h1><p>Backend API bilan bog‘langan shaxsiy savatlar.</p></div><Link to="/drugs">Dorilarni ko‘rish</Link></div>{error&&<div className="cart-error">{error}</div>}<div className="cart-create"><select value={pharmacy} onChange={e=>setPharmacy(e.target.value)}><option value="">Dorixona tanlang</option>{pharmacies.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select><button onClick={addCart} disabled={!pharmacy}>Savat yaratish</button></div>{loading?<div className="cart-state">Yuklanmoqda...</div>:carts.length===0?<div className="cart-empty">Hozircha savat yo‘q.</div>:<div className="cart-list">{carts.map(cart=><article className="cart-item" key={cart.id}><div><h3>{pharmacyName(cart.pharmacy)}</h3><p>Savat #{cart.id} · {new Date(cart.created_at).toLocaleString("uz-UZ")}</p><strong>{cart.items?.length || 0} ta mahsulot</strong></div><button onClick={()=>removeCart(cart.id)}>O‘chirish</button></article>)}</div>}<div className="cart-note">Eslatma: backend README bo‘yicha savat ichidagi <b>items</b> REST orqali read-only. Alohida cart-item endpointi hozir mavjud emas, shuning uchun frontend mahsulotni savatga qo‘shish endpointini uydirmaydi.</div></section></main>;
}
