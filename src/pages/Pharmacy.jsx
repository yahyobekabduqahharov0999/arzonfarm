import React, { useEffect, useState } from "react";
import "./Pharmacy.css";
import megafarm from "../assets/megafarm.webp"
import arzonfarm from "../assets/arzonfarm.png"

import {
  FiSearch,
  FiMapPin,
  FiChevronDown,
  FiClock,
  FiTruck,
  FiCreditCard,
  FiGrid,
  FiPhoneCall,
} from "react-icons/fi";

import { FaStar, FaWalking, FaHeadset } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineLocalPharmacy } from "react-icons/md";
import { GiMedicines } from "react-icons/gi";
import { HiOutlineUsers } from "react-icons/hi2";
import { LuTimerReset } from "react-icons/lu";
import { getPharmacies } from "../api";

const Pharmacy = () => {
  const [pharmacies, setPharmacies] = useState([]), [search, setSearch] = useState(""), [loading, setLoading] = useState(true);
  useEffect(()=>{getPharmacies().then(d=>setPharmacies(Array.isArray(d)?d:[])).catch(()=>{}).finally(()=>setLoading(false));},[]);
  const visible = pharmacies.filter(p=>`${p.name||""} ${p.address||""}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="pharmacies-page">
      <div className="pharmacies-container">
        {/* breadcrumb */}
        <div className="pharmacies-breadcrumb">
          <span>Bosh sahifa</span>
          <span className="breadcrumb-separator">›</span>
          <span>Dorixonalar</span>
        </div>

        {/* heading */}
        <div className="pharmacies-heading">
          <h1>Yaqin dorixonalarni toping</h1>
          <p>Sizga eng yaqin va ishonchli dorixonalar</p>
        </div>

        {/* top filter/search */}
        <div className="pharmacies-topbar">
          <div className="topbar-search">
            <FiSearch className="topbar-icon" />
            <input type="text" placeholder="Dorixona nomi yoki manzil kiriting..." value={search} onChange={e=>setSearch(e.target.value)} />
          </div>

          <div className="topbar-select">
            <FiMapPin className="topbar-icon" />
            <span>Joylashuv</span>
            <FiChevronDown />
          </div>

          <div className="topbar-distance">
            <span className="distance-label">Masofa: 5 km</span>

            <div className="distance-range">
              <div className="distance-line"></div>
              <div className="distance-fill"></div>
              <div className="distance-thumb"></div>
            </div>
          </div>

          <div className="topbar-select small">
            <span>Barcha turlar</span>
            <FiChevronDown />
          </div>

          <div className="topbar-select small">
            <span>24/7 ochiq</span>
            <FiChevronDown />
          </div>

          <button className="topbar-search-btn">
            <FiSearch />
            Qidirish
          </button>
        </div>

        {/* category row */}
        <div className="pharmacies-toolbar">
          <div className="toolbar-tags">
            <button className="toolbar-tag active">
              <FiGrid />
              Barchasi
            </button>

            <button className="toolbar-tag">
              <FiClock />
              24/7 ochiq
            </button>

            <button className="toolbar-tag">
              <MdOutlineLocalPharmacy />
              Chegirmalar
            </button>

            <button className="toolbar-tag">
              <FiTruck />
              Yetkazib berish
            </button>

            <button className="toolbar-tag">
              <GiMedicines />
              Onlayn buyurtma
            </button>

            <button className="toolbar-tag">
              <FiCreditCard />
              Karta bilan to‘lov
            </button>
          </div>

          <div className="toolbar-sort">
            <span>Saralash: Masofaga ko‘ra</span>
            <FiChevronDown />
          </div>
        </div>

        {/* main content */}
        <div className="pharmacies-content">
          {/* left side */}
          <div className="pharmacies-list">
            {loading && <div className="api-state">Dorixonalar yuklanmoqda...</div>}
            {!loading && visible.length === 0 && <div className="api-state">Dorixona topilmadi.</div>}
            {visible.map((pharmacy,index)=><div className="pharmacy-item" key={pharmacy.id}>
              <div className="pharmacy-item-left"><div className={`pharmacy-image pharmacy-image-${(index%5)+1}`}><img src={index===0?arzonfarm:megafarm} alt="" /></div>
                <div className="pharmacy-info"><div className="pharmacy-name-row"><h3>{pharmacy.name}</h3><span className="pharmacy-badge pharmacy-badge-green">API</span></div>
                  <div className="pharmacy-address"><IoLocationOutline /><span>{pharmacy.address}</span></div>
                  <div className="pharmacy-meta"><span><FaWalking /> —</span><span className="rating"><FaStar /> —</span><span><FiTruck /> Yetkazib berish mavjud</span></div>
                </div>
              </div><div className="pharmacy-item-right"><span className="status-badge open">Faol</span><button>Batafsil</button></div>
            </div>)}
          </div>


          {/* right side */}
          <div className="pharmacies-right">
            <div className="map-card">
              <div className="map-overlay-label">Namangan</div>

              <div className="map-marker marker-1"></div>
              <div className="map-marker marker-2"></div>
              <div className="map-marker marker-3 active"></div>
              <div className="map-marker marker-4"></div>
              <div className="map-marker marker-5"></div>
              <div className="map-marker marker-6"></div>

              <div className="map-controls">
                <button>+</button>
                <button>−</button>
                <button>⌖</button>
              </div>
            </div>

            <div className="delivery-card">
              <div className="delivery-left">
                <div className="delivery-illustration">🛵</div>

                <div className="delivery-text">
                  <h3>Dorilaringiz tez yetkazib beriladi</h3>
                  <p>
                    30–60 daqiqa ichida eshigingizgacha yetkazib beramiz
                  </p>
                </div>
              </div>

              <button>Batafsil ma’lumot</button>
            </div>
          </div>
        </div>

        {/* bottom row */}
        <div className="pharmacies-bottom">
          <div className="stats-card">
            <div className="stat-box">
              <div className="stat-icon">
                <MdOutlineLocalPharmacy />
              </div>
              <div>
                <h3>{pharmacies.length || 0}+</h3>
                <p>Dorixona</p>
              </div>
            </div>

            <div className="stat-box">
              <div className="stat-icon">
                <GiMedicines />
              </div>
              <div>
                <h3>API</h3>
                <p>Dori nomi</p>
              </div>
            </div>

            <div className="stat-box">
              <div className="stat-icon">
                <HiOutlineUsers />
              </div>
              <div>
                <h3>50 000+</h3>
                <p>Mamnun mijozlar</p>
              </div>
            </div>

            <div className="stat-box">
              <div className="stat-icon">
                <LuTimerReset />
              </div>
              <div>
                <h3>30 daqiqa</h3>
                <p>O‘rtacha yetkazib berish</p>
              </div>
            </div>
          </div>

          <div className="help-card">
            <div className="help-left">
              <div className="help-icon">
                <FaHeadset />
              </div>
              <div>
                <h3>Dorixonani topishda yordam kerakmi?</h3>
                <p>Bizning operatorlarimiz sizga yordam berishadi</p>
              </div>
            </div>

            <button>Bog‘lanish</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pharmacy;