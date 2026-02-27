import "./App.css";

function App() {
  return (
    <>
      {/* ===== ERİŞİLEBİLİRLİK: Skip Link ===== */}
      <a href="#main-content" className="skip-link">
        Ana içeriğe atla
      </a>

      {/* ===== ÜST BAŞLIK ===== */}
      <header>
        <h1>Seyhan — Kişisel Portföy</h1>

        <nav aria-label="Ana gezinme menüsü">
          <ul>
            <li>
              <a href="#hakkimda">Hakkımda</a>
            </li>
            <li>
              <a href="#projeler">Projeler</a>
            </li>
            <li>
              <a href="#iletisim">İletişim</a>
            </li>
          </ul>
        </nav>
      </header>

      {/* ===== ANA İÇERİK ===== */}
      <main id="main-content">
        {/* ────────────────────────────────────
            BÖLÜM 1 — Hakkımda
        ──────────────────────────────────── */}
        <section id="hakkimda">
          <h2>Hakkımda</h2>
          <p>
            Merhaba! Ben <strong>Seyhan</strong>. Bilgisayar Mühendisliği
            öğrencisiyim. Web teknolojileri ve modern frontend geliştirme ile
            ilgileniyorum.
          </p>
          <p>
            <strong>Öğrenci No:</strong> [Numaranı Buraya Gir]
          </p>

          <figure>
            <img
              src="https://via.placeholder.com/300x200?text=Profil+Foto"
              alt="Seyhan'ın profil fotoğrafı"
              width={300}
              height={200}
            />
            <figcaption>Profil fotoğrafım</figcaption>
          </figure>

          <h3>🎯 Hobilerim</h3>
          <ul className="hobi-list">
            <li>💻 Web Geliştirme</li>
            <li>🎮 Oyun Oynama</li>
            <li>📚 Kitap Okuma</li>
            <li>🎵 Müzik Dinleme</li>
          </ul>
        </section>

        {/* ────────────────────────────────────
            BÖLÜM 2 — Projeler
        ──────────────────────────────────── */}
        <section id="projeler">
          <h2>Projeler</h2>

          <article className="proje-card">
            <h3>Web Lab Hello</h3>
            <p>
              React + TypeScript + Vite ile oluşturulmuş kişisel tanıtım
              projesi.
            </p>
            <figure>
              <img
                src="https://via.placeholder.com/400x250?text=Proje+Ekran+Goruntusu"
                alt="Web Lab Hello projesinin ekran görüntüsü"
                width={400}
                height={250}
              />
              <figcaption>Web Lab Hello — Ana Ekran</figcaption>
            </figure>
          </article>

          <article className="proje-card">
            <h3>Portföy Sitesi</h3>
            <p>Semantik HTML5 ve erişilebilirlik odaklı kişisel portföy.</p>
            {/* Dekoratif görsel — alt="" */}
            <img
              src="https://via.placeholder.com/80x80?text=🎨"
              alt=""
              className="decorative"
            />
          </article>
        </section>

        {/* ────────────────────────────────────
            BÖLÜM 3 — İletişim Formu
        ──────────────────────────────────── */}
        <section id="iletisim">
          <h2>İletişim</h2>
          <p>
            Benimle iletişime geçmek için aşağıdaki formu kullanabilirsiniz.
          </p>

          <form noValidate>
            {/* Ad Soyad */}
            <div className="form-group">
              <label htmlFor="fullname">Ad Soyad</label>
              <input
                type="text"
                id="fullname"
                name="fullname"
                required
                minLength={2}
                placeholder="Adınızı ve soyadınızı girin"
                aria-describedby="fullname-error"
              />
              <small id="fullname-error" className="error-msg" role="alert">
                Lütfen en az 2 karakter uzunluğunda ad soyad girin.
              </small>
            </div>

            {/* E-posta */}
            <div className="form-group">
              <label htmlFor="email">E-posta</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="ornek@email.com"
                aria-describedby="email-error"
              />
              <small id="email-error" className="error-msg" role="alert">
                Lütfen geçerli bir e-posta adresi girin.
              </small>
            </div>

            {/* Konu */}
            <div className="form-group">
              <label htmlFor="subject">Konu</label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                minLength={3}
                placeholder="Mesajınızın konusu"
                aria-describedby="subject-error"
              />
              <small id="subject-error" className="error-msg" role="alert">
                Konu en az 3 karakter olmalıdır.
              </small>
            </div>

            {/* Mesaj */}
            <div className="form-group">
              <label htmlFor="message">Mesaj</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                minLength={10}
                placeholder="Mesajınızı buraya yazın..."
                aria-describedby="message-error"
              ></textarea>
              <small id="message-error" className="error-msg" role="alert">
                Mesaj en az 10 karakter uzunluğunda olmalıdır.
              </small>
            </div>

            {/* Gönder Butonu */}
            <button type="submit">Gönder</button>
          </form>
        </section>
      </main>

      {/* ===== ALT BİLGİ ===== */}
      <footer>
        <p>&copy; 2026 Seyhan. Tüm hakları saklıdır.</p>
      </footer>
    </>
  );
}

export default App;
