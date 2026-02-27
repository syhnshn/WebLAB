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
        {/* --- Hakkımda --- */}
        <section id="hakkimda">
          <h2>Hakkımda</h2>
          <p>
            Merhaba! Ben Seyhan. Bilgisayar Mühendisliği öğrencisiyim. Web
            teknolojileri ve modern frontend geliştirme ile ilgileniyorum.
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
        </section>

        {/* --- Projeler --- */}
        <section id="projeler">
          <h2>Projeler</h2>

          <article>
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

          <article>
            <h3>Portföy Sitesi</h3>
            <p>Semantik HTML5 ve erişilebilirlik odaklı kişisel portföy.</p>
            {/* Dekoratif görsel — alt="" */}
            <img src="https://via.placeholder.com/80x80?text=🎨" alt="" />
          </article>
        </section>

        {/* --- İletişim --- */}
        <section id="iletisim">
          <h2>İletişim</h2>
          <p>
            Benimle iletişime geçmek için aşağıdaki formu kullanabilirsiniz.
          </p>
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
