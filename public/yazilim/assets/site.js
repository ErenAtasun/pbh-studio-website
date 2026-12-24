// Ayarlar: e-posta ve Instagram adresini buradan değiştir.
// Alan adına bağlı e-posta açılınca (ör. merhaba@pbhyazilim.com) EMAIL'i güncelle.
// Instagram hesabı açılınca INSTAGRAM'a profil adresini yaz, buton kendiliğinden görünür.
const EMAIL = 'primordialblackholestudio@gmail.com';
const INSTAGRAM = 'https://www.instagram.com/pbhyazilim/';
const SUBJECT = 'Web sitesi hakkında';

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
