import React, { useEffect, useState } from "react";
import { CiSearch, CiCloudOn } from "react-icons/ci";
import { MdLocalPharmacy, MdOutlineSecurity } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa6";
import { FaUserFriends, FaStopwatch, FaHeadset } from "react-icons/fa";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { GiMedicines } from "react-icons/gi";
import { Link, useNavigate } from "react-router-dom";
import { getDrugs, getPharmacies, getStocks } from "../api";
import home from "../assets/home.png";
import main from "../assets/main.webp";
import main2 from "../assets/main2.png";
import main3 from "../assets/main3.png";
import deliver from "../assets/deliver.png";
import "./Home.css";
const Home = () => {
  const navigate = useNavigate();
  const [drugs, setDrugs] = useState([]), [pharmacies, setPharmacies] = useState([]), [stocks, setStocks] = useState([]), [search, setSearch] = useState("");
  useEffect(() => { Promise.all([getDrugs(), getPharmacies(), getStocks()]).then(([d,p,s]) => { setDrugs(Array.isArray(d)?d:[]); setPharmacies(Array.isArray(p)?p:[]); setStocks(Array.isArray(s)?s:[]); }).catch(()=>{}); }, []);
  const stockByDrug = new Map(); stocks.forEach(x => { const old=stockByDrug.get(x.drug); if(!old || Number(x.price)<Number(old.price)) stockByDrug.set(x.drug,x); });
  const popular = drugs.slice(0,4); const money=v=>Number.isFinite(Number(v))?`${new Intl.NumberFormat("uz-UZ").format(Number(v))} UZS`:"Narx mavjud emas";
  const submitSearch=e=>{e.preventDefault();navigate(`/drugs${search.trim()?`?q=${encodeURIComponent(search.trim())}`:""}`)};
  return (
    <div>
      <div className="con2">
        <div className="main">
          <div className="header-section">
            <h1>
              Dori narxlarini solishtiring<span> va arzoniga</span> xarid qiling
            </h1>
            <p>
              Namangandagi barcha Dorixonalardagi narxlarni solishtiring, bron
              qiling va yetkazib oling.
            </p>
            <form className="value" onSubmit={submitSearch}>
              <div className="value-x1"><CiSearch className="ikonka" /><input type="text" placeholder="Dori nomi..." value={search} onChange={e=>setSearch(e.target.value)} /></div>
              <div className="value-x2"><button type="submit">Qidirish</button></div>
            </form>
          </div>
          <div className="header-section-img">
            <img src={home} alt="" />
          </div>
        </div>
        <div className="main-section">
          <div className="main-section-item">
            <h1>Aksiya va chegirmalar</h1>
            <Link to="/promotions" className="home-promotion-link">
              Barchasini ko'rish <FaArrowRight />
            </Link>
          </div>
          <div className="pages">
            <div className="pages-first">
              <div className="procent">
                <h3>-30%</h3>
              </div>
              <div className="word-img">
                <div className="word">
                  <h2>Paracetamol 500mg</h2>
                  <p>-30% gacha chegirma</p>
                  <button>
                    Batafsil <FaArrowRight />
                  </button>
                </div>
                <div className="img">
                  <img src={main} alt="" />
                </div>
              </div>
            </div>
            <div className="pages-second">
              <div className="procent2">
                <h3>-15%</h3>
              </div>
              <div className="word-img2">
                <div className="word2">
                  <h2>Vitamin C 1000mg</h2>
                  <p>-15% gacha chegirma</p>
                  <button>
                    Batafsil <FaArrowRight />
                  </button>
                </div>
                <div className="img2">
                  <img src={main2} alt="" />
                </div>
              </div>
            </div>
            <div className="pages-therd">
              <div className="procent3">
                <h3>1+1</h3>
              </div>
              <div className="word-img3">
                <div className="word3">
                  <h2>Teraflu Cold & Flu</h2>
                  <p>1+1 Aksiya</p>
                  <button>
                    Batafsil <FaArrowRight />
                  </button>
                </div>
                <div className="img3">
                  <img src={main3} alt="" />
                </div>
              </div>
            </div>
            <div className="pages-fourth">
              {/* <div className="procent4">
                <h3>1+1</h3>
              </div> */}
              <div className="word-img4">
                <div className="word4">
                  <h2>Yetkazib berish</h2>
                  <p>
                    30 daqiqada <br /> yetkazib beramiz
                  </p>
                  {/* <button>
                    Batafsil <FaArrowRight />
                  </button> */}
                </div>
                <div className="img4">
                  <img src={deliver} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="main-section-2">
          <div className="main-section-item-2"><h1>Ommabop dorilar</h1><Link to="/drugs">Barchasini ko'rish <FaArrowRight /></Link></div>
          <div className="pages-2">
            {popular.map((drug,index)=>{ const stock=stockByDrug.get(drug.id); const page=["one","two","there","four"][index]||"one"; const div=index?`divs-${index+1}`:"divs"; const el=index?`elements-${index+1}`:"elements"; return <div className={`page-${page}`} key={drug.id}><div className={div}><img src={[main,main2,main3,deliver][index]||main} alt=""/><div className={el}><h2>{drug.name}</h2><span>{stock?money(stock.price):"Narx mavjud emas"}</span><p>{drug.inn}</p></div></div></div> })}
          </div>
        </div>
        <div className="main-page">
          <div className="main-page-element">
            <MdLocalPharmacy className="iconka" />
            <div className="hundred">
              <h2>{pharmacies.length || 0}+</h2>
              <p>Dorixona</p>
            </div>
          </div>
          <div className="main-page-element1">
            <GiMedicines className="iconka3" />
            <div className="hundred1">
              <h2>{drugs.length || 0}+</h2>
              <p>Dori nome</p>
            </div>
          </div>
          <div className="main-page-element2">
            <FaUserFriends className="iconka3" />
            <div className="hundred1">
              <h2>50.000+</h2>
              <p>Foydalanuvchi</p>
            </div>
          </div>
          <div className="main-page-element3">
            <FaStopwatch className="iconka3" />
            <div className="hundred1">
              <h2>30 daqiqada</h2>
              <p>Yetkazib berish</p>
            </div>
          </div>
        </div>
        <div className="footer">

        <div className="footer-top">
          <div className="footer-top-elements-1">
            <MdOutlineSecurity className="cyber" />
            <h2>Xavsiz va ishonchli</h2>
            <p>Ma'lumotlaringiz himoyalandgan</p>
          </div>
          <div className="footer-top-elements-2">
            <FaStopwatch className="taymer" />
            <h2>Tezkor ishlash</h2>
            <p>Yuqori tezlik va samaradorlik</p>
          </div>
          <div className="footer-top-elements-3">
            <CiCloudOn className="cloud" />
            <h2>Bulutli texnologiya</h2>
            <p>Ma'lumotlar bulutda xafsiz saqlanadi</p>
          </div>
          <div className="footer-top-elements-4">
            <FaHeadset className="headfone" />
            <h2>24/7 Qo'llab quvatlash</h2>
            <p>Har doim yardam berishga tayormiz</p>
          </div>
          <div className="footer-top-elements-5">
            <IoPhonePortraitOutline className="phone" />
            <h2>Har qanday qurilmada</h2>
            <p>Kompyuter, planshet va telefonda ishlaydi</p>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
