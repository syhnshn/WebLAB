import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Web Tasarımı ve Programlama</h1>
      <h2>LAB-1</h2>
      <div className="info-card">
        <p>
          <strong>Ad Soyad:</strong> Seyhan
        </p>
        <p>
          <strong>Öğrenci No:</strong> [Numaranı Buraya Gir]
        </p>
        <p>
          <strong>Bölüm:</strong> Bilgisayar Mühendisliği
        </p>
        <p>
          <strong>Ders:</strong> Web Tasarımı ve Programlama
        </p>
        <p>
          <strong>Tarih:</strong> 2026
        </p>
      </div>
      <div className="hobi-card">
        <h3>🎯 Hobilerim</h3>
        <ul>
          <li>💻 Web Geliştirme</li>
          <li>🎮 Oyun Oynama</li>
          <li>📚 Kitap Okuma</li>
          <li>🎵 Müzik Dinleme</li>
        </ul>
      </div>
    </div>
  );
}

export default App;
