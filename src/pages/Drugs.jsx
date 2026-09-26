import React, { useEffect, useMemo, useState } from "react"
import "./Drugs.css"
import { FaStar, FaPhoneAlt, FaRegHeart, FaListUl } from "react-icons/fa"
import { IoLocationOutline, IoGridOutline } from "react-icons/io5"
import { useSearchParams } from "react-router-dom"
import { getDrugs, getPharmacies, getStocks } from "../api"

const Drugs = () => {
  const [params] = useSearchParams();
  const [drugs, setDrugs] = useState([]), [pharmacies, setPharmacies] = useState([]), [stocks, setStocks] = useState([]), [sort, setSort] = useState("asc"), [query, setQuery] = useState(params.get("q") || ""), [loading, setLoading] = useState(true);
  useEffect(() => { Promise.all([getDrugs(), getPharmacies(), getStocks()]).then(([d,p,s])=>{setDrugs(Array.isArray(d)?d:[]);setPharmacies(Array.isArray(p)?p:[]);setStocks(Array.isArray(s)?s:[])}).catch(()=>{}).finally(()=>setLoading(false)); }, []);
  const pharmacyMap = useMemo(()=>new Map(pharmacies.map(p=>[p.id,p])),[pharmacies]);
  const drugMap = useMemo(()=>new Map(drugs.map(d=>[d.id,d])),[drugs]);
  const results = useMemo(()=>stocks.map(stock=>({...stock, drugObj:drugMap.get(stock.drug), pharmacyObj:pharmacyMap.get(stock.pharmacy)})).filter(x=>x.drugObj && (!query || `${x.drugObj.name} ${x.drugObj.inn}`.toLowerCase().includes(query.toLowerCase()))).sort((a,b)=>sort==='asc'?Number(a.price)-Number(b.price):Number(b.price)-Number(a.price)),[stocks,drugMap,pharmacyMap,query,sort]);
  const money=v=>`${new Intl.NumberFormat("uz-UZ").format(Number(v))} UZS`;
  const title=query || "Barcha dorilar";
  return (
    <div className="search-results-page">
      <div className="search-results-container">
        {/* LEFT FILTER SIDEBAR */}
        <div className="search-sidebar">
          <div className="sidebar-card">
            <h3 className="sidebar-title">Saralash</h3>

            <label className="radio-label active">
              <input type="radio" name="sort" checked={sort === "asc"} onChange={()=>setSort("asc")} />
              <span>Arzondan qimmatga</span>
            </label>

            <label className="radio-label">
              <input type="radio" name="sort" checked={sort === "desc"} onChange={()=>setSort("desc")} />
              <span>Qimmatdan arzonga</span>
            </label>

            <label className="radio-label">
              <input type="radio" readOnly />
              <span>Yaqindan uzoqqa</span>
            </label>

            <label className="radio-label">
              <input type="radio" readOnly />
              <span>Uzoqdan yaqinga</span>
            </label>

            <label className="radio-label">
              <input type="radio" readOnly />
              <span>Reyting bo‘yicha</span>
            </label>

            <h3 className="sidebar-title filter-title">Filtrlar</h3>

            <label className="checkbox-label">
              <input type="checkbox" />
              <span>Ochiq dorixonalar</span>
            </label>

            <label className="checkbox-label">
              <input type="checkbox" />
              <span>Yetkazib berish mavjud</span>
            </label>

            <label className="checkbox-label">
              <input type="checkbox" />
              <span>Bron qilish mumkin</span>
            </label>

            <label className="checkbox-label">
              <input type="checkbox" />
              <span>Retsept talab qilinadi</span>
            </label>

            <h3 className="sidebar-title filter-title">Masofa</h3>

            <div className="distance-box">
              <div className="distance-top">
                <span>0 km</span>
                <span className="distance-badge">10 km</span>
              </div>

              <div className="fake-range">
                <div className="fake-range-line"></div>
                <div className="fake-range-fill"></div>
                <div className="fake-range-thumb"></div>
              </div>

              <div className="distance-bottom">
                <span>0 km</span>
                <span>10+ km</span>
              </div>
            </div>

            <button className="filter-btn">Natijalarni ko‘rsatish</button>
            <button className="clear-btn">Tozalash</button>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="search-content">
          <div className="breadcrumb">Bosh sahifa / Qidiruv natijalari</div>

          <div className="results-header">
            <div><h1>{title}</h1><p>{results.length} ta natija</p></div>
            <div className="view-buttons"><button className="view-btn active-view"><FaListUl /></button><button className="view-btn"><IoGridOutline /></button></div>
          </div>

          <div className="pharmacy-list">
            {loading && <div className="api-state">Dorilar yuklanmoqda...</div>}
            {!loading && results.length === 0 && <div className="api-state">Bu so‘rov bo‘yicha dori topilmadi.</div>}
            {results.map((item,index)=>{
              const pharmacy=item.pharmacyObj; const drug=item.drugObj; const initials=(pharmacy?.name||"DF").slice(0,2).toLowerCase();
              return <div className="pharmacy-card" key={item.id}>
                <div className="pharmacy-left"><div className={`pharmacy-logo logo-${(index%5)+1}`}>{initials}</div><div className="pharmacy-info"><div className="pharmacy-top"><h3>{pharmacy?.name || `Dorixona #${item.pharmacy}`}</h3><span className="status-badge">{item.is_available === false ? "Mavjud emas" : "Mavjud"}</span></div><div className="pharmacy-meta"><span className="rating"><FaStar /> API</span><span><IoLocationOutline /> {pharmacy?.address || "Manzil mavjud emas"}</span></div><div className="pharmacy-meta"><span>{drug.name}</span><span>{drug.inn}</span></div></div></div>
                <div className="pharmacy-right"><div className="price-row"><h3>{money(item.price)}</h3><FaRegHeart className="heart-icon" /></div><div className="action-buttons"><button className="bron-btn">Bron qilish</button><button className="delivery-btn">Yetkazib berish</button></div></div>
              </div>;
            })}
          </div>

        </div>
        {/* END RIGHT */}
      </div>
    </div>
  )
}

export default Drugs
