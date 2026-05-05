import React, { useState } from 'react';
import Hero from './Hero';
import Stats from './Stats';

const AutomationForm = () => {
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    serviceType: 'web_dev',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/jsonapi/node/service_request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/vnd.api+json',
          'Accept': 'application/vnd.api+json'
        },
        body: JSON.stringify({
          data: {
            type: "node--service_request",
            attributes: {
              title: `طلب جديد من: ${formData.clientName}`,
              field_client_email: formData.clientEmail,
              field_service_type: formData.serviceType,
              body: {
                value: formData.message,
                format: "plain_text"
              }
            }
          }
        })
      });

      if (response.ok) {
        alert(`أهلاً ${formData.clientName}! استلمت طلبك بنجاح ⚡`);
        setFormData({ clientName: '', clientEmail: '', serviceType: 'web_dev', message: '' });
      } else {
        alert("دروبال موجود بس رفض الطلب.. تأكد من أسماء الحقول (Fields)");
      }
    } catch (error) {
      alert("مشكلة في الاتصال.. المحرك مش قادر يوصل للباك-إند.");
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>الاسم الكامل</label>
          <input name="clientName" value={formData.clientName} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>البريد الإلكتروني</label>
          <input name="clientEmail" type="email" value={formData.clientEmail} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>نوع الخدمة</label>
          <select name="serviceType" value={formData.serviceType} onChange={handleChange}>
            <option value="web_dev">تطوير المواقع (React/Drupal)</option>
            <option value="automation">أنظمة الأتمتة (Automation Hub)</option>
            <option value="security">أمن المعلومات والشبكات</option>
          </select>
        </div>
        <div className="form-group">
          <label>تفاصيل المشروع</label>
          <textarea name="message" value={formData.message} onChange={handleChange} required />
        </div>
        <button type="submit" className="submit-btn">إرسال الطلب للمحرك ⚡</button>
      </form>
    </div>
  );
};

const Home = () => {
  return (
    <div className="container main-content">
      <section className="page-section">
        <Hero />
      </section>

      <section className="page-section">
        <Stats />
      </section>
      
      <section className="page-section">
        <h2 className="section-title">الخدمات المتاحة 🛠️</h2>
        <div className="services-grid">
          <div className="service-card">
            <h3>تصميم شعار نيون</h3>
            <p>JOD 30.00</p>
            <button className="order-btn">طلب الخدمة</button>
          </div>

          {/* البطاقة الجديدة المضافة في المنتصف */}
          <div className="service-card automation-card">
            <h3>طلب خدمة أوتوميشن</h3>
            <p>تخصيص المحرك بالكامل</p>
            <button className="order-btn">طلب الخدمة</button>
          </div>

          <div className="service-card">
            <h3>برمجة تطبيق احترافي</h3>
            <p>JOD 100.00</p>
            <button className="order-btn">طلب الخدمة</button>
          </div>
        </div>
      </section>

      <section className="page-section">
        <h2 className="section-title">ابدأ مشروعك الآن 🚀</h2>
        <AutomationForm />
      </section>
    </div>
  );
};

export default Home;