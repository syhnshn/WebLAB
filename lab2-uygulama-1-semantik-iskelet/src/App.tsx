import "./App.css";

function App() {
  return (
    <>
      {/* ===== ÜST BAŞLIK ===== */}
      <header>
        <h1>Seyhan — Kişisel Portföy</h1>

        <nav>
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
      <main>
        <section id="hakkimda">
          <h2>Hakkımda</h2>
          <p>
            Merhaba! Ben Seyhan. Bilgisayar Mühendisliği öğrencisiyim. Web
            teknolojileri ve modern frontend geliştirme ile ilgileniyorum.
          </p>
        </section>

        <section id="projeler">
          <h2>Projeler</h2>
          <p>Projelerim yakında burada listelenecek.</p>
        </section>

        <section id="iletisim">
          <h2>İletişim</h2>
          <p>İletişim formu yakında eklenecek.</p>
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
