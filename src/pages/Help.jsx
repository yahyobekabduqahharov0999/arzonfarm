import React from "react";
import "./Help.css"

import {
    FiSearch,
    FiChevronRight,
    FiShoppingBag,
    FiCreditCard,
    FiBox,
    FiHome,
    FiUser,
    FiTag,
    FiPhone,
    FiMail,
    FiArrowRight,
    FiFileText,
} from "react-icons/fi";

import { FaWhatsapp, FaTelegramPlane, FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

const Help = () => {
    const quickHelpCards = [
        {
            icon: <FiShoppingBag />,
            title: "Buyurtma va yetkazib berish",
            text: "Buyurtma berish, yetkazish va kuzatish haqida",
        },
        {
            icon: <FiCreditCard />,
            title: "To‘lov usullari",
            text: "To‘lov turlari, xavfsizlik va qaytarish haqida",
        },
        {
            icon: <FiBox />,
            title: "Dori-darmonlar haqida",
            text: "Dori vositalari, tarkibi va saqlash shartlari",
        },
        {
            icon: <FiHome />,
            title: "Dorixonalar",
            text: "Dorixonalar, manzillar va ish vaqtlari haqida",
        },
        {
            icon: <FiUser />,
            title: "Hisob va profil",
            text: "Hisob sozlamalari, parol o‘zgartirish va boshqalar",
        },
        {
            icon: <FiTag />,
            title: "Aksiyalar va chegirmalar",
            text: "Aksiyalar, promo kodlar va chegirmalar haqida",
        },
    ];

    const faqList = [
        "Buyurtmani qanday bekor qilish mumkin?",
        "Yetkazib berish qancha vaqt oladi?",
        "Dori vositalarining yaroqlilik muddatini qayerdan bilsam bo‘ladi?",
        "To‘lovni qanday usullar bilan amalga oshirish mumkin?",
        "Agar mahsulot shikastlangan holda kelgan bo‘lsa nima qilish kerak?",
    ];

    const guides = [
        "Ilovani qanday ishlatish kerak?",
        "Buyurtma berish bo‘yicha qo‘llanma",
        "To‘lov haqida to‘liq ma’lumot",
        "Yetkazib berish shartlari",
    ];

    return (
        <div className="support-help-page">
            <div className="support-help-container">
                {/* Breadcrumb */}
                <div className="support-help-breadcrumb">
                    <span>Bosh sahifa</span>
                    <FiChevronRight />
                    <span>Yordam</span>
                </div>

                {/* Hero */}
                <div className="support-help-hero">
                    <div className="support-help-hero-left">
                        <h1>
                            Qanday <span>yordam</span> berishimiz mumkin?
                        </h1>
                        <p>
                            Savollaringiz bormi? Biz sizga yordam berishga tayyormiz.
                            Quyidagi bo‘limlardan kerakli ma’lumotni toping yoki biz bilan bog‘laning.
                        </p>

                        <div className="support-help-search">
                            <FiSearch className="support-help-search-icon" />
                            <input type="text" placeholder="Savol yoki mavzuni kiriting..." />
                        </div>
                    </div>

                    <div className="support-help-hero-right">
                        <div className="support-hero-illustration">
                            <div className="support-hero-circle"></div>
                            <div className="support-hero-bubble">?</div>
                            <div className="support-hero-headset"></div>
                            <div className="support-hero-pill-bottle"></div>
                            <div className="support-hero-cross"></div>
                            <div className="support-hero-pills">
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Help */}
                <div className="support-help-section">
                    <div className="support-section-top">
                        <h2>Tez yordam</h2>
                        <button className="support-ection-link">
                            Barchasini ko‘rish <FiArrowRight />
                        </button>
                    </div>

                    <div className="support-quick-help-grid">
                        {quickHelpCards.map((item, index) => (
                            <div className="support-quick-card" key={index}>
                                <div className="support-quick-card-icon">{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Content */}
                <div className="support-help-bottom-grid">
                    {/* FAQ */}
                    <div className="support-help-card support-faq-card">
                        <h3>Ko‘p so‘raladigan savollar</h3>

                        <div className="support-faq-list">
                            {faqList.map((item, index) => (
                                <div className="support-faq-item" key={index}>
                                    <span>{item}</span>
                                    <FiChevronRight />
                                </div>
                            ))}
                        </div>

                        <button className="support-card-link">
                            Barcha savollar <FiArrowRight />
                        </button>
                    </div>

                    {/* Contact */}
                    <div className="support-help-card support-contact-card">
                        <h3>Biz bilan bog‘laning</h3>
                        <p className="support-contact-subtitle">
                            Savolingizga javob topa olmadingizmi? Biz bilan bog‘laning,
                            operatorlarimiz sizga yordam beradi.
                        </p>

                        <div className="support-contact-list">
                            <div className="support-contact-item">
                                <div className="support-contact-left">
                                    <div className="support-contact-icon"><FiPhone /></div>
                                    <div>
                                        <h4>Telefon orqali</h4>
                                        <span>+998 71 123 45 67</span>
                                    </div>
                                </div>
                                <p>Har kuni 09:00 - 21:00</p>
                            </div>

                            <div className="support-contact-item">
                                <div className="support-contact-left">
                                    <div className="support-contact-icon whatsapp"><FaWhatsapp /></div>
                                    <div>
                                        <h4>WhatsApp</h4>
                                        <span>+998 71 123 45 67</span>
                                    </div>
                                </div>
                                <p>Har kuni 09:00 - 21:00</p>
                            </div>

                            <div className="support-contact-item">
                                <div className="support-contact-left">
                                    <div className="support-contact-icon"><FiMail /></div>
                                    <div>
                                        <h4>Email orqali</h4>
                                        <span>support@arzonfarm.uz</span>
                                    </div>
                                </div>
                                <p>24/7 javob beramiz</p>
                            </div>
                        </div>

                        <button className="support-message-btn">Xabar yuborish</button>
                    </div>

                    {/* Right Side */}
                    <div className="support-right-side-column">
                        <div className="support-help-card guide-card">
                            <h3>Foydali qo‘llanmalar</h3>

                            <div className="support-guide-list">
                                {guides.map((item, index) => (
                                    <div className="support-guide-item" key={index}>
                                        <div className="support-guide-left">
                                            <FiFileText />
                                            <span>{item}</span>
                                        </div>
                                        <FiChevronRight />
                                    </div>
                                ))}
                            </div>

                            <button className="support-card-link">
                                Barcha qo‘llanmalar <FiArrowRight />
                            </button>
                        </div>

                        <div className="support-help-card support-social-card">
                            <h3>Bizni ijtimoiy tarmoqlarda kuzating</h3>

                            <div className="support-social-icons">
                                <a href="#"><FaTelegramPlane /></a>
                                <a href="#"><FaInstagram /></a>
                                <a href="#"><FaFacebookF /></a>
                                <a href="#"><FaYoutube /></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Help;