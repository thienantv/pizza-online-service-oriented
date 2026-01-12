import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-page">
      <h1>Về Pizza Online</h1>
      
      <div className="about-container">
        <section className="about-section">
          <h2>Chúng Tôi Là Ai?</h2>
          <p>
            Pizza Online là một nền tảng bán pizza trực tuyến hàng đầu, cung cấp những chiếc pizza
            ngon, chất lượng cao với dịch vụ giao hàng nhanh chóng và đáng tin cậy.
          </p>
        </section>

        <section className="about-section">
          <h2>Sứ Mệnh Của Chúng Tôi</h2>
          <p>
            Mang đến cho mọi gia đình những chiếc pizza ngon, tươi mới với giá cả phải chăng
            và dịch vụ chuyên nghiệp.
          </p>
        </section>

        <section className="about-section">
          <h2>Tại Sao Chọn Pizza Online?</h2>
          <ul>
            <li>✓ Pizza tươi mới, chế biến hàng ngày</li>
            <li>✓ Giao hàng nhanh trong vòng 30 phút</li>
            <li>✓ Giá cả hợp lý, thường xuyên có khuyến mãi</li>
            <li>✓ Dịch vụ khách hàng 24/7</li>
            <li>✓ Nhiều lựa chọn topping và kích cỡ</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default About;
