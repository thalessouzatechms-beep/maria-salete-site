
/* ==========================================
   MARIA SALETE ALVES DE JESUS
   IDENTIDADE PREMIUM - VERDE ESMERALDA
   ========================================== */

:root {
  --green: #073e35;
  --green-dark: #032720;
  --green-deep: #011b17;
  --green-soft: #145849;

  --gold: #d2ad69;
  --gold-light: #f1dca8;
  --gold-dark: #98723c;

  --cream: #faf7f0;
  --white: #ffffff;
  --text: #283b34;
  --muted: #718078;

  --serif: "Playfair Display", Georgia, serif;
  --sans: "DM Sans", Arial, sans-serif;
}

/* RESET */

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  margin: 0;
  width: 100%;
  min-width: 0;
  overflow-x: hidden;
  background: var(--cream);
  color: var(--text);
  font-family: var(--sans);
  -webkit-font-smoothing: antialiased;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
  cursor: pointer;
}

h1, h2, h3 {
  font-family: var(--serif);
  font-weight: 500;
  overflow-wrap: normal;
  word-break: normal;
  hyphens: none;
}

img {
  display: block;
  max-width: 100%;
}

::selection {
  background: var(--gold);
  color: var(--green-dark);
}

/* CABEÇALHO */

.site-header {
  position: relative;
  z-index: 20;
  width: 100%;
  min-height: 86px;
  padding: 14px 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  background: var(--green-dark);
  border-bottom: 1px solid rgba(210,173,105,.55);
}

.brand {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex: 0 0 145px;
  width: 145px;
  height: 55px;
  min-width: 0;
  overflow: hidden;
}

.brand img {
  width: 135px;
  height: 48px;
  max-width: 135px;
  object-fit: contain;
  object-position: left center;
}

.nav {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 28px;
  min-width: 0;
}

.nav a {
  color: var(--cream);
  font-size: 10px;
  letter-spacing: 1.3px;
  text-transform: uppercase;
  white-space: nowrap;
  transition: color .25s ease;
}

.nav a:hover {
  color: var(--gold-light);
}

.nav .nav-cta {
  padding: 14px 20px;
  color: var(--green-dark);
  background: linear-gradient(135deg, var(--gold-light), var(--gold));
  border: 1px solid var(--gold-light);
}

.nav .nav-cta:hover {
  color: var(--green-dark);
  background: var(--white);
}

.menu-toggle {
  display: none;
  padding: 11px 15px;
  color: var(--green-dark);
  background: var(--gold);
  border: 0;
  border-radius: 2px;
  font-size: 19px;
}

/* CAPA PRINCIPAL */

.hero {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr);
  align-items: center;
  gap: 55px;
  min-height: 680px;
  padding: 90px 8%;
  overflow: hidden;
  color: var(--cream);
  background:
    radial-gradient(
      ellipse at 82% 20%,
      rgba(28,105,82,.55),
      transparent 45%
    ),
    linear-gradient(
      125deg,
      var(--green-deep),
      var(--green) 58%,
      #06372e
    );
}

.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: .3;
  background: repeating-linear-gradient(
    145deg,
    transparent 0 110px,
    rgba(210,173,105,.2) 111px,
    transparent 113px,
    transparent 180px
  );
}

.hero-copy {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 670px;
  min-width: 0;
}

.eyebrow {
  margin: 0 0 24px;
  color: var(--gold-light);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 4px;
  line-height: 1.8;
  text-transform: uppercase;
}

.hero-copy h1 {
  max-width: 680px;
  margin: 0 0 25px;
  color: var(--gold-light);
  font-size: clamp(42px, 5.3vw, 72px);
  line-height: 1.08;
  letter-spacing: -1.8px;
}

.hero-copy h1 em {
  color: var(--gold);
  font-weight: 500;
}

.hero-text {
  max-width: 500px;
  margin: 0 0 30px;
  color: #e0e8df;
  font-size: 15px;
  line-height: 1.9;
}

.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 22px;
  margin-bottom: 35px;
}

/* BOTÕES */

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 50px;
  padding: 15px 25px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.3px;
  text-align: center;
  text-transform: uppercase;
  transition: all .3s ease;
}

.button-primary {
  color: var(--green-dark);
  background: linear-gradient(135deg, var(--gold-light), var(--gold));
  border: 1px solid var(--gold-light);
  box-shadow: 0 8px 24px rgba(0,0,0,.15);
}

.button-primary:hover {
  transform: translateY(-3px);
  background: var(--white);
  border-color: var(--white);
}

.text-link {
  color: var(--gold-light);
  font-size: 12px;
  border-bottom: 1px solid rgba(210,173,105,.6);
  padding-bottom: 5px;
}

.text-link:hover {
  color: var(--white);
}

.hero-note {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #d1ded4;
  font-size: 11px;
}

.dot {
  width: 7px;
  height: 7px;
  flex: 0 0 7px;
  border-radius: 50%;
  background: var(--gold);
  box-shadow: 0 0 12px var(--gold);
}

/* FOTO DENTRO DA MOLDURA */

.hero-art.photo-frame {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 420px;
  height: 500px;
  min-height: 0;
  margin: auto;
  padding: 11px;
  overflow: hidden;
  border: 1px solid var(--gold);
  border-radius: 210px 210px 7px 7px;
  background: linear-gradient(145deg, #d9bd80, #8e6b38);
  box-shadow:
    0 25px 70px rgba(0,0,0,.28),
    0 0 35px rgba(210,173,105,.12);
}

.hero-art.photo-frame::before {
  content: "";
  position: absolute;
  inset: 11px;
  z-index: 2;
  border: 1px solid rgba(241,220,168,.7);
  border-radius: 200px 200px 3px 3px;
  pointer-events: none;
}

.hero-art.photo-frame img {
  position: absolute;
  inset: 11px;
  z-index: 1;
  width: calc(100% - 22px);
  height: calc(100% - 22px);
  max-width: none;
  max-height: none;
  object-fit: cover;
  object-position: center 25%;
  border-radius: 200px 200px 3px 3px;
}

/* SEÇÕES GERAIS */

.section {
  position: relative;
  padding: 110px 9%;
}

.section-label {
  margin-bottom: 45px;
  color: var(--gold-dark);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
}

/* SOBRE */

.intro {
  display: grid;
  grid-template-columns: minmax(0, .4fr) minmax(0, 1.6fr);
  gap: 60px;
  align-items: start;
  background: var(--cream);
}

.intro-content {
  max-width: 790px;
  min-width: 0;
}

.intro-content .eyebrow {
  color: var(--gold-dark);
}

.intro h2 {
  max-width: 740px;
  margin: 0 0 25px;
  color: var(--green-dark);
  font-size: clamp(36px, 4.5vw, 57px);
  line-height: 1.2;
}

.intro h2 em {
  color: var(--gold-dark);
}

.intro-content > p:not(.eyebrow) {
  max-width: 700px;
  margin-bottom: 28px;
  color: #63736a;
  font-size: 15px;
  line-height: 2;
}

.intro .text-link {
  color: var(--green);
  border-color: var(--gold);
}

/* JORNADA */

.services {
  display: grid;
  grid-template-columns: minmax(0, .4fr) minmax(0, 1.6fr);
  gap: 60px;
  background:
    radial-gradient(
      ellipse at 75% 0%,
      rgba(24,91,73,.7),
      transparent 60%
    ),
    var(--green-dark);
  color: var(--cream);
}

.services .section-label {
  color: var(--gold-light);
}

.services-main {
  min-width: 0;
}

.services h2 {
  margin: 0 0 55px;
  color: var(--gold-light);
  font-size: clamp(38px, 4.5vw, 58px);
  line-height: 1.2;
}

.services h2 em {
  color: var(--gold);
}

.service-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.service-card {
  min-height: 250px;
  min-width: 0;
  padding: 30px 24px;
  background: rgba(9,67,54,.72);
  border: 1px solid rgba(210,173,105,.48);
  transition: all .3s ease;
}

.service-card:hover {
  transform: translateY(-7px);
  border-color: var(--gold-light);
  background: rgba(17,83,68,.9);
  box-shadow: 0 15px 30px rgba(0,0,0,.2);
}

.service-card > span {
  display: inline-block;
  margin-bottom: 35px;
  color: var(--gold);
  font-family: var(--serif);
  font-size: 28px;
}

.service-card h3 {
  margin: 0 0 14px;
  color: var(--gold-light);
  font-size: 22px;
}

.service-card p {
  margin: 0;
  color: #d2ddd5;
  font-size: 12px;
  line-height: 1.9;
}

/* FRASE DE DESTAQUE */

.quote {
  position: relative;
  padding: 100px 8%;
  text-align: center;
  color: var(--gold-light);
  background: radial-gradient(
    ellipse at center,
    #115345,
    #03251f 75%
  );
  border-top: 1px solid rgba(210,173,105,.45);
  border-bottom: 1px solid rgba(210,173,105,.45);
}

.quote p {
  max-width: 850px;
  margin: 0 auto 25px;
  font-family: var(--serif);
  font-size: clamp(27px, 4vw, 44px);
  line-height: 1.4;
}

.quote span {
  color: var(--gold);
  font-size: 10px;
  letter-spacing: 4px;
  text-transform: uppercase;
}

/* CONTATO */

.contact {
  display: grid;
  grid-template-columns: minmax(0, .4fr) minmax(0, 1.2fr) minmax(0, .8fr);
  align-items: center;
  gap: 45px;
  background: var(--cream);
}

.contact .section-label {
  align-self: start;
  color: var(--gold-dark);
}

.contact-content {
  max-width: 580px;
  min-width: 0;
}

.contact-content .eyebrow {
  color: var(--gold-dark);
}

.contact h2 {
  margin: 0 0 22px;
  color: var(--green-dark);
  font-size: clamp(36px, 4.5vw, 54px);
  line-height: 1.2;
}

.contact h2 em {
  color: var(--gold-dark);
}

.contact-content > p:not(.eyebrow) {
  color: #64746a;
  font-size: 14px;
  line-height: 1.9;
}

.contact-content .button {
  margin-top: 12px;
}

.small-note {
  margin-top: 22px;
  font-size: 10px !important;
}

.contact-side {
  min-width: 0;
  padding: 40px 25px;
  text-align: center;
  background: var(--green-dark);
  border: 1px solid var(--gold);
  color: var(--cream);
}

.contact-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 105px;
  height: 105px;
  margin: 0 auto 25px;
  border: 1px solid var(--gold-light);
  border-radius: 50%;
  color: var(--gold-light);
  font-family: var(--serif);
  font-size: 36px;
}

.contact-side p {
  margin: 0 0 8px;
  color: var(--gold-light);
  font-family: var(--serif);
  font-size: 20px;
}

.contact-side span {
  color: #d3ddd5;
  font-size: 11px;
  line-height: 1.7;
}

/* AGENDAMENTO PREMIUM */

.booking {
  background: #f4efe5;
}

.booking-content {
  max-width: 1050px;
  margin: 0 auto;
  min-width: 0;
}

.booking-content .eyebrow {
  color: var(--gold-dark);
}

.booking h2 {
  margin: 0 0 18px;
  color: var(--green-dark);
  font-size: clamp(36px, 4.5vw, 56px);
  line-height: 1.2;
}

.booking h2 em {
  color: var(--gold-dark);
}

.booking-description {
  max-width: 650px;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.9;
}

.booking-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
  margin: 40px 0;
}

.booking-card {
  min-width: 0;
  padding: 32px;
  background: var(--green-dark);
  border: 1px solid var(--gold);
  transition: transform .3s ease, box-shadow .3s ease;
}

.booking-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(3,39,32,.15);
}

.booking-icon {
  display: block;
  margin-bottom: 18px;
  color: var(--gold-light);
  font-size: 32px;
}

.booking-card h3 {
  margin: 0 0 12px;
  color: var(--gold-light);
  font-size: 27px;
}

.booking-card p {
  color: #e0e8df;
  font-size: 13px;
  line-height: 1.8;
}

.booking-detail {
  display: block;
  margin-top: 20px;
  color: var(--gold);
  font-size: 11px;
  letter-spacing: .5px;
}

.booking-form {
  max-width: 760px;
  padding: 35px;
  background: #fffdf8;
  border: 1px solid rgba(152,114,60,.35);
  box-shadow: 0 15px 45px rgba(3,39,32,.07);
}

.booking-form > label,
.booking-form legend {
  display: block;
  margin-bottom: 12px;
  color: var(--green-dark);
  font-size: 13px;
  font-weight: 700;
}

.booking-form select {
  width: 100%;
  min-height: 52px;
  margin-bottom: 28px;
  padding: 12px 15px;
  color: var(--text);
  background: white;
  border: 1px solid #d8c9ac;
  border-radius: 0;
  font: inherit;
}

.booking-form fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 0 0 28px;
  padding: 0;
  border: 0;
}

.booking-form legend {
  width: 100%;
}

.booking-choice {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 14px 18px;
  color: var(--green-dark);
  background: #f5f0e6;
  border: 1px solid #d8c9ac;
  cursor: pointer;
  font-size: 13px;
}

.booking-choice input {
  accent-color: var(--green);
}

.booking-submit {
  width: 100%;
  border-radius: 0;
  border: 0;
}

.booking-privacy {
  margin: 17px 0 0;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.7;
}

/* RODAPÉ */

.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 25px;
  padding: 35px 7%;
  background: var(--green-deep);
  border-top: 1px solid rgba(210,173,105,.5);
}

.footer-brand {
  flex-basis: 130px;
  width: 130px;
  height: 48px;
  overflow: hidden;
}

.footer-brand img {
  width: 120px;
  height: 42px;
  object-fit: contain;
  object-position: left center;
}

.footer > span,
.footer > a:last-child {
  color: #c8d4cc;
  font-size: 10px;
}

.footer > a:last-child:hover {
  color: var(--gold-light);
}

/* NOTEBOOK */

@media (max-width: 1250px) {
  .site-header {
    padding: 14px 5%;
  }

  .nav {
    gap: 20px;
  }

  .hero {
    gap: 40px;
    padding: 75px 6%;
  }

  .section {
    padding: 90px 6%;
  }

  .intro,
  .services {
    gap: 40px;
  }

  .contact {
    gap: 32px;
  }
}

/* TELA INTERMEDIARIA */

@media (max-width: 1100px) {
  .nav {
    gap: 16px;
  }

  .nav a {
    font-size: 9px;
    letter-spacing: 1px;
  }

  .nav .nav-cta {
    padding: 12px 15px;
  }

  .hero {
    grid-template-columns: minmax(0, 1fr) minmax(0, .85fr);
    gap: 34px;
    min-height: auto;
    padding: 65px 5%;
  }

  .hero-copy h1 {
    font-size: clamp(40px, 4.8vw, 56px);
    letter-spacing: -1px;
  }

  .hero-art.photo-frame {
    max-width: 360px;
    height: 460px;
  }

  .intro,
  .services {
    grid-template-columns: 140px minmax(0, 1fr);
    gap: 34px;
  }

  .service-grid {
    gap: 14px;
  }

  .service-card {
    padding: 25px 19px;
  }

  .service-card h3 {
    font-size: 20px;
  }

  .contact {
    grid-template-columns: 120px minmax(0, 1.2fr) minmax(0, .8fr);
    gap: 28px;
  }
}

/* TABLET */

@media (max-width: 950px) {
  .site-header {
    flex-wrap: wrap;
    padding: 14px 5%;
  }

  .nav {
    order: 3;
    width: 100%;
    justify-content: flex-start;
    padding-top: 8px;
  }

  .hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 45px;
    padding: 70px 6%;
  }

  .hero-copy {
    max-width: 720px;
  }

  .hero-copy h1 {
    font-size: clamp(42px, 7vw, 58px);
  }

  .hero-art.photo-frame {
    width: min(420px, 100%);
    max-width: 420px;
    height: 500px;
    margin: 0 auto;
  }

  .section {
    padding: 80px 6%;
  }

  .intro,
  .services,
  .contact {
    grid-template-columns: minmax(0, 1fr);
    gap: 25px;
  }

  .section-label {
    margin-bottom: 10px;
  }

  .service-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .contact-side {
    max-width: 520px;
  }
}

/* CELULAR GRANDE */

@media (max-width: 760px) {
  .booking-options {
    grid-template-columns: minmax(0, 1fr);
  }

  .booking-card {
    padding: 27px;
  }

  .booking-form {
    padding: 27px 22px;
  }
}

/* CELULAR */

@media (max-width: 650px) {
  .site-header {
    min-height: 75px;
    padding: 12px 5%;
    flex-wrap: wrap;
  }

  .site-header .brand {
    flex-basis: 120px;
    width: 120px;
    height: 45px;
  }

  .site-header .brand img {
    width: 115px;
    height: 42px;
  }

  .menu-toggle {
    display: block;
  }

  .nav {
    display: none;
    order: initial;
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 12px 0 5px;
  }

  .nav.open {
    display: flex;
  }

  .nav a {
    padding: 14px 8px;
    border-bottom: 1px solid rgba(210,173,105,.2);
    font-size: 11px;
    white-space: normal;
  }

  .nav .nav-cta {
    margin-top: 10px;
    text-align: center;
  }

  .hero {
    grid-template-columns: minmax(0, 1fr);
    min-height: auto;
    gap: 40px;
    padding: 70px 6%;
  }

  .hero-copy h1 {
    font-size: clamp(39px, 10vw, 52px);
    letter-spacing: -1px;
  }

  .hero-text {
    font-size: 14px;
  }

  .hero-actions {
    align-items: flex-start;
    flex-direction: column;
    gap: 20px;
  }

  .hero-art.photo-frame {
    width: 100%;
    max-width: 320px;
    height: 400px;
    min-height: 0;
    margin: 0 auto;
  }

  .section {
    padding: 70px 6%;
  }

  .intro h2,
  .services h2,
  .contact h2,
  .booking h2 {
    font-size: 38px;
  }

  .service-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 15px;
  }

  .service-card {
    min-height: auto;
    padding: 27px;
  }

  .service-card > span {
    margin-bottom: 18px;
  }

  .quote {
    padding: 75px 7%;
  }

  .contact {
    grid-template-columns: minmax(0, 1fr);
    gap: 25px;
  }

  .contact .section-label {
    grid-column: auto;
  }

  .contact-side {
    max-width: 100%;
  }

  .booking-choice {
    width: 100%;
  }

  .footer {
    flex-direction: column;
    align-items: flex-start;
    padding: 35px 6%;
  }
}

/* ACESSIBILIDADE */

a:focus-visible,
button:focus-visible {
  outline: 2px solid var(--gold-light);
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    transition-duration: .01ms !important;
  }
}
