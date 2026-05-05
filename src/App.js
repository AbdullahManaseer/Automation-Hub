import React, { useState, useEffect } from "react";
import "./App.css";
import axios from "axios"; 
import Header from "./components/Header";
import TechBar from "./components/TechBar";
import Home from "./components/Home";
import Footer from "./components/Footer";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [drupalData, setDrupalData] = useState(null);

  // تم دمج الدالتين في دالة واحدة صحيحة لمنع خطأ الـ Identifier already declared
  const handleAutomationTrigger = async () => {
    try {
      // استخدمنا الرابط 127.0.0.1 لأنه المعتمد في محاولتك الأخيرة الناجحة برمجياً
      const response = await fetch('http://127.0.0.1:8080/jsonapi/node/service_request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/vnd.api+json', // ضروري جداً لدروبال لتجنب خطأ الـ 415
          'Accept': 'application/vnd.api+json'
        },
        body: JSON.stringify({
          data: {
            type: "node--service_request",
            attributes: {
              title: `Manual Trigger - ${new Date().toLocaleTimeString()}`,
              field_client_email: "abood@example.com"
            }
          }
        })
      });

      if (response.ok) {
        alert("⚡ تم تشغيل المحرك بنجاح يا خارق!");
      } else {
        const errorData = await response.json();
        console.error('Drupal Error:', errorData);
        alert("خطأ في الصلاحيات أو البيانات. تأكد من إعدادات دروبال.");
      }
    } catch (error) {
      console.error('Fetch Error:', error);
      alert("مشكلة في الاتصال (CORS). تأكد أن الحاوية تعمل.");
    }
  };

  return (
    <div className="App">
      <Header setPage={setCurrentPage} />
      <TechBar />

      {/* تنبيه حالة دروبال */}
      {drupalData && (
        <div style={{ backgroundColor: "#d4edda", color: "#155724", padding: "10px", textAlign: "center" }}>
          <strong>{drupalData.message}</strong> | Project: {drupalData.project}
        </div>
      )}

      {/* التنقل بين الصفحات */}
      {currentPage === "home" ? (
        <Home />
      ) : (
        <div className="container" style={{ padding: "40px", textAlign: "center" }}>
          <h2 className="page-title">صفحة الطلبات</h2>
          <p className="welcome-text">أهلاً بك في نظام الأتمتة الخاص بـ "The Bood Architect"</p>

          <button
            onClick={handleAutomationTrigger}
            className="engine-trigger-btn" // استخدم الكلاس الذي أضفناه في App.css لتمييز الزر نيون
          >
            تشغيل محرك الأتمتة الآن ⚡
          </button>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;