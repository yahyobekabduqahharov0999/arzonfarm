import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaTag, FaStore } from "react-icons/fa6";
import { MdOutlineLocalPharmacy } from "react-icons/md";
import { getPromotionData } from "../api";
import main from "../assets/main.webp";
import main2 from "../assets/main2.png";
import main3 from "../assets/main3.png";
import "./Promotions.css";

const money = (value) => {
  const amount = Number(value);
  return Number.isFinite(amount) ? `${new Intl.NumberFormat("uz-UZ").format(amount)} UZS` : "Narx mavjud emas";
};

const promotionImages = [main, main2, main3];

export default function Promotions() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    getPromotionData()
      .then((data) => {
        if (!cancelled) setItems(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err?.message || "Aksiya ma'lumotlarini yuklashda xatolik yuz berdi.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const normalizedItems = useMemo(() => items.filter((item) => item?.drug), [items]);

  return (
    <main className="promotions-page">
      <div className="promotions-container">
        <div className="promotions-breadcrumb">
          <Link to="/">Bosh sahifa</Link>
          <span>›</span>
          <span>Aksiyalar</span>
        </div>

        <section className="promotions-hero">
          <div>
            <div className="promotion-eyebrow"><FaTag /> Maxsus takliflar</div>
            <h1>Aksiyalar va chegirmalar</h1>
            <p>
              Backenddagi aksiya/chegirma teglari bilan belgilangan dorilarni shu yerda ko‘ring.
              Narx va mavjudlik ma’lumotlari joriy API’dan olinadi.
            </p>
          </div>
          <div className="promotion-hero-icon"><MdOutlineLocalPharmacy /></div>
        </section>

        {error && <div className="promotion-error">{error}</div>}

        {loading ? (
          <div className="promotion-state">Aksiya ma’lumotlari yuklanmoqda...</div>
        ) : normalizedItems.length === 0 ? (
          <section className="promotion-empty">
            <div className="promotion-empty-icon"><FaTag /></div>
            <h2>Hozircha aksiya topilmadi</h2>
            <p>
              Backend README’da alohida aksiya endpointi ko‘rsatilmagan. Sahifa mavjud Tags, Drugs,
              Stocks va Pharmacies API’laridan aksiya teglarini izlaydi. Backendda teglar bilan aksiya
              belgilangach, ular avtomatik shu sahifada chiqadi.
            </p>
            <Link className="promotion-primary-btn" to="/drugs">Dorilarni ko‘rish <FaArrowRight /></Link>
          </section>
        ) : (
          <section className="promotion-grid">
            {normalizedItems.map((item, index) => (
              <article className="promotion-card" key={item.drug.id}>
                <div className="promotion-card-top">
                  <span className="promotion-badge">Aksiya</span>
                  {item.stock?.is_available === false ? (
                    <span className="promotion-stock unavailable">Mavjud emas</span>
                  ) : (
                    <span className="promotion-stock">Mavjud</span>
                  )}
                </div>

                <div className="promotion-image-wrap">
                  <img src={promotionImages[index % promotionImages.length]} alt={item.drug.name} />
                </div>

                <div className="promotion-content">
                  <h2>{item.drug.name}</h2>
                  <p>{item.drug.inn || "Dori ma’lumoti"}</p>

                  <div className="promotion-meta">
                    <span><FaStore /> {item.pharmacy?.name || "Dorixona ma’lumoti yo‘q"}</span>
                    <strong>{money(item.stock?.price)}</strong>
                  </div>

                  <div className="promotion-tags">
                    {(item.drug.tags || []).slice(0, 3).map((tag) => (
                      <span key={tag.id || tag.slug || tag.name}>{tag.name}</span>
                    ))}
                  </div>

                  <Link
                    className="promotion-secondary-btn"
                    to={`/drugs?q=${encodeURIComponent(item.drug.name)}`}
                  >
                    Batafsil <FaArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
