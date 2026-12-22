// Ayarlar: e-posta ve Instagram adresini buradan değiştir.
// OneonOne'a ait bir e-posta açılınca EMAIL'i güncelle.
// INSTAGRAM'a OneonOne'ın profil adresini yaz, buton kendiliğinden görünür.
const EMAIL = 'primordialblackholestudio@gmail.com';
const INSTAGRAM = '';
const SUBJECT = 'OneonOne demo';

document.querySelectorAll('[data-mail]').forEach((a) => {
  a.href = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}`;
  if (a.hasAttribute('data-show')) a.textContent = EMAIL;
});
if (INSTAGRAM) {
  document.querySelectorAll('[data-instagram]').forEach((a) => {
    a.href = INSTAGRAM;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.hidden = false;
  });
}
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
