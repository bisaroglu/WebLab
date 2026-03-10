import './App.css'
function App() {
  return (
    <>



      Hakkımda
      Projeler
      İletişim


      <nav aria-label="Ana navigasyon">
        <ul>
          <li><a href="#hakkimda">Hakkımda</a></li>
          <li><a href="#projeler">Projeler</a></li>
          <li><a href="#iletisim">İletişim</a></li>
        </ul>
      </nav>

      <a href="#main -content" className="skip -link">
        Ana içeriğe atla
      </a>

      <main id="main-content">
        <section id="hakkimda">
          <h2>Hakkımda</h2>
        </section>

        <section id="projeler">
          <h2>Projelerim</h2>
        </section>

        <section id="iletisim">
          <h2>İletişim</h2>
        </section>
      </main>

      <section id="iletisim">
        <h2>İletişim</h2>
        {/* noValidate: Tarayıcının varsayılan balonlarını devre dışı bırakır [cite: 1806] */}
        <form action="#" method="POST" noValidate>
          <fieldset>
            <legend>İletişim Formu</legend>

            <div className="form-group">
              <label htmlFor="name">Ad Soyad: </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                minLength={2}
                aria-describedby="name-error"
              />
              {/* role="alert": Ekran okuyucuların hatayı anında sesli okumasını sağlar [cite: 1808] */}
              <small id="name-error" className="error-msg" role="alert"></small>
            </div>

            <div className="form-group">
              <label htmlFor="email">E-posta: </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                aria-describedby="email-error"
              />
              <small id="email-error" className="error-msg" role="alert"></small>
            </div>

            <div className="form-group">
              <label htmlFor="message">Mesajınız:</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                minLength={10}
                aria-describedby="message-error"
              ></textarea>
              <small id="message-error" className="error-msg" role="alert"></small>
            </div>

            <button type="submit">Gönder</button>
          </fieldset>
        </form>
      </section>

      <footer>
        <p>© 2025 Ad Soyad. Tüm hakları saklıdır.</p>
      </footer>
    </>

  );
}

export default App;