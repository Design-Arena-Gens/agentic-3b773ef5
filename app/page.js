'use client';
import { useEffect, useState } from 'react';
import './globals.css';

export default function Page() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="container">
      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>

      <div className={`content ${mounted ? 'fade-in' : ''}`}>
        <div className="glitch-wrapper">
          <div className="glitch" data-text="404">404</div>
        </div>

        <div className="divider"></div>

        <h1 className="title">
          <span className="icon">🚧</span>
          الموقع قيد التطوير حالياً
          <span className="icon">🚧</span>
        </h1>

        <p className="message">
          نعمل بجد لتقديم تجربة استثنائية لك
          <br />
          الرجاء العودة قريباً
        </p>

        <div className="telegram-section">
          <h2 className="contact-title">تواصل معنا</h2>
          <div className="telegram-links">
            <a
              href="https://t.me/MohamedDzLa"
              target="_blank"
              rel="noopener noreferrer"
              className="telegram-btn"
            >
              <svg className="telegram-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
              </svg>
              MohamedDzLa@
            </a>
            <a
              href="https://t.me/RabieSuse"
              target="_blank"
              rel="noopener noreferrer"
              className="telegram-btn"
            >
              <svg className="telegram-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
              </svg>
              RabieSuse@
            </a>
          </div>
        </div>

        <div className="loader">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>

        <p className="thank-you">شكراً لتفهمكم</p>
      </div>

      <div className="floating-shapes">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
        <div className="shape shape4"></div>
        <div className="shape shape5"></div>
      </div>
    </div>
  );
}
