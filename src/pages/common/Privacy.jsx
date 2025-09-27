/* eslint-disable react/prop-types */

import {Link} from "react-router-dom";

const Privacy = ({
  appName = "ET-EDU",
  siteUrl = "https://portal.et-edu.net",
  email = "admin@robotikbilim.com.tr",
  lastUpdated = "27.09.2025",
}) => {
  const containerStyle = {
    fontFamily:
      "-apple-system, Roboto, 'Segoe UI', Helvetica, Arial, sans-serif",
    color: "#0b0c10",
    background: "#f7f9fc",
    padding: "32px 16px",
    display: "flex",
    justifyContent: "center",
  };

  const cardStyle = {
    maxWidth: 880,
    width: "100%",
    background: "#fff",
    borderRadius: 12,
    border: "1px solid #e6e9ef",
    boxShadow: "0 8px 24px rgba(12,18,26,0.06)",
    overflow: "hidden",
  };

  const headerStyle = {
    padding: "28px",
    borderBottom: "1px solid #eef1f6",
    background: "linear-gradient(180deg, rgba(79,140,255,.06), transparent)",
  };

  const titleStyle = {margin: 0, fontSize: 28};
  const metaStyle = {color: "#64748b", marginTop: 6, fontSize: 14};

  const mainStyle = {padding: "22px 28px", lineHeight: 1.7, color: "#111827"};
  const h2Style = {
    fontSize: 18,
    marginTop: 50,
    marginBottom: 8,
    letterSpacing: "-0.02em",
  };
  const calloutStyle = {
    border: "1px dashed #e6eefc",
    borderRadius: 10,
    padding: 12,
    background: "rgba(79,140,255,0.04)",
    color: "#0f172a",
    marginTop: 8,
  };

  const footerStyle = {
    padding: "14px 28px",
    borderTop: "1px solid #eef1f6",
    color: "#64748b",
    fontSize: 14,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  };

  return (
    <div style={containerStyle}>
      <article style={cardStyle}>
        <header style={headerStyle}>
          <div style={{display: "flex", alignItems: "center", gap: 12}}>
            <Link to="/" className="nav-link-item">
              <img
                src="assets/img/th-2/icon-black-long-arrow-left.svg"
                alt="icon-white-long-arrow-right"
              />
            </Link>
            <span
              style={{
                display: "inline-block",
                padding: "6px 10px",
                borderRadius: 999,
                fontSize: 12,
                color: "#2563eb",
                background: "rgba(37,99,235,0.08)",
                border: "1px solid rgba(37,99,235,0.12)",
              }}
            >
              Gizlilik Politikası
            </span>

            <div style={{marginLeft: 8}}>
              <h1 style={titleStyle}>{appName}</h1>
              <div style={metaStyle}>Son güncelleme: {lastUpdated}</div>
            </div>
          </div>
        </header>

        <main style={mainStyle}>
          <section>
            <p>
              Bu gizlilik politikası, <strong>{appName}</strong> adlı mobil
              uygulamanın kullanıcılarına ait bilgilerin nasıl toplandığını,
              kullanıldığını ve korunduğunu açıklamaktadır.
            </p>
          </section>

          <section>
            <h2 style={h2Style}>1. Bilgi Toplama ve Kullanım</h2>
            <p>
              Uygulamamız, yalnızca web sitemiz (<a href={siteUrl}>{siteUrl}</a>
              ) üzerinden sağlanan içeriklere erişim sağlar.
            </p>
            <ul>
              <li>
                Uygulama, kendisi üzerinden herhangi bir kişisel veri toplamaz
                veya saklamaz.
              </li>
              <li>
                Kullanıcı verileri (ör. ad, e-posta, ders kayıt bilgileri)
                yalnızca web sitemiz üzerinde işlenir ve saklanır.
              </li>
            </ul>
            <div style={calloutStyle}>
              <strong>Not:</strong> Uygulamadaki WebView, web sitenizdeki mevcut
              oturum açma ve güvenlik mekanizmalarını kullanır.
            </div>
          </section>

          <section>
            <h2 style={h2Style}>2. Çerezler ve Takip Teknolojileri</h2>
            <p>
              Uygulama içerisinde kullanılan WebView teknolojisi, web sitemizin
              standart çerez ve takip politikalarını uygular. Bu çerezler
              kullanıcı deneyimini iyileştirmek, oturum sürekliliğini sağlamak
              ve istatistiksel analiz amacıyla kullanılabilir.
            </p>
          </section>

          <section>
            <h2 style={h2Style}>3. Veri Paylaşımı</h2>
            <ul>
              <li>
                Uygulama, kullanıcıların kişisel verilerini üçüncü taraflarla
                paylaşmaz.
              </li>
              <li>
                Yasal zorunluluk halinde (ör. mahkeme/soruşturma), ilgili
                bilgiler yetkili makamlarla paylaşılabilir.
              </li>
            </ul>
          </section>

          <section>
            <h2 style={h2Style}>4. Güvenlik</h2>
            <p>
              Kullanıcı bilgilerinin güvenliği bizim için önemlidir. Web
              sitemizde alınan güvenlik önlemleri (HTTPS, şifreleme, erişim
              yetkilendirme vb.) aracılığıyla kullanıcı verileri korunur.
            </p>
          </section>

          <section>
            <h2 style={h2Style}>6. Değişiklikler</h2>
            <p>
              Bu gizlilik politikası zaman zaman güncellenebilir. Değişiklikler
              uygulamada ve web sitemizde yayınlandığında yürürlüğe girer.
            </p>
          </section>

          <section>
            <h2 style={h2Style}>7. İletişim</h2>
            <p>
              Gizlilik politikamız hakkında sorularınız için bizimle iletişime
              geçin: <a href={`mailto:${email}`}>{email}</a>
            </p>
          </section>
        </main>

        <div style={footerStyle}>
          <span>
            © {new Date().getFullYear()} {appName}. Tüm hakları saklıdır.
          </span>
          <span>
            Politika sürümü:{" "}
            <code
              style={{
                background: "#f1f5f9",
                padding: "2px 6px",
                borderRadius: 6,
              }}
            >
              v1.0
            </code>
          </span>
        </div>
      </article>
    </div>
  );
};

export default Privacy;
