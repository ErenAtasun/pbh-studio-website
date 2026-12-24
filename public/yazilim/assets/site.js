// Ayarlar: iletişim bilgilerini buradan değiştir.
const INSTAGRAM = 'pbhyazilim';
const EMAIL = 'primordialblackholestudio@gmail.com';
const TELEFON = ''; // ör. '+905xxxxxxxxx'. Yazılınca "Arayın" düğmesi kendiliğinden görünür.

// Telefondaki örnek ekranlar. Fiyatlar ve saatler temsilidir.
const ORNEK = {
  kuafor: { ad: 'Lale Kuaför', durum: 'Bugün açık, 09.00 – 19.00', soru: 'Yarın için saat seçin',
    sec: ['10.00', '11.30', '14.00', '16.30'], dolu: [0, 2], cta: (s) => `${s} için randevu al`, tamam: (s) => `Randevunuz alındı, ${s}`,
    liste: [['Kesim ve fön', '650 TL'], ['Boya', '1.400 TL'], ['Manikür', '450 TL']] },
  pastane: { ad: 'Deniz Pastanesi', durum: 'Bugün açık, 08.00 – 20.00', soru: 'Pasta kaç kişilik olsun?',
    sec: ['6', '10', '15', '20'], dolu: [], cta: (s) => `${s} kişilik pasta sipariş et`, tamam: (s) => `Siparişiniz alındı, ${s} kişilik`,
    liste: [['Çikolatalı pasta', '900 TL'], ['Meyveli pasta', '950 TL'], ['Su böreği, kilo', '480 TL']] },
  klinik: { ad: 'Ada Diş Kliniği', durum: 'Bugün açık, 09.00 – 18.00', soru: 'Yarın için saat seçin',
    sec: ['09.30', '11.00', '13.30', '15.00'], dolu: [1], cta: (s) => `${s} için randevu al`, tamam: (s) => `Randevunuz alındı, ${s}`,
    liste: [['Muayene', '20 dk'], ['Diş taşı temizliği', '30 dk'], ['Dolgu', '45 dk']] },
  kurs: { ad: 'Çınar Kurs', durum: 'Kayıtlar açık', soru: 'Öğrenci kaçıncı sınıfta?',
    sec: ['5', '6', '7', '8'], dolu: [], cta: (s) => `${s}. sınıf için ön kayıt yap`, tamam: (s) => `Ön kaydınız alındı, ${s}. sınıf`,
    liste: [['Matematik', 'Haftada 4 saat'], ['Fen bilimleri', 'Haftada 3 saat'], ['Deneme sınavı', 'Ayda 2 kez']] },
};

{
  const $ = (id) => document.getElementById(id);
  const all = (q, f) => document.querySelectorAll(q).forEach(f);
  let tur = 'kuafor';
  let secili = '11.30';

  const mail = () => {
    const ad = $('ad').value.trim();
    const konu = ad ? `${ad} için web sitesi hakkında` : 'Web sitesi hakkında';
    all('[data-mail]', (a) => { a.href = `mailto:${EMAIL}?subject=${encodeURIComponent(konu)}`; a.textContent = EMAIL; });
  };
  const adYaz = () => {
    const ad = $('ad').value.trim() || ORNEK[tur].ad;
    $('s-ad').textContent = ad;
    $('s-ad').classList.toggle('uzun', ad.length > 15);
    $('h-ad').textContent = ad;
    $('m-metin').textContent = `Merhaba, ${$('ad').value.trim() || 'işletmem'} için web sitesi yaptırmak istiyorum.`;
    mail();
  };
  const cta = (bitti) => {
    $('s-cta').textContent = bitti ? ORNEK[tur].tamam(secili) : ORNEK[tur].cta(secili);
    $('s-cta').classList.toggle('bitti', bitti);
  };
  const ekran = () => {
    const o = ORNEK[tur];
    $('site').dataset.tur = tur;
    $('ad').placeholder = o.ad;
    $('s-durum').textContent = o.durum;
    $('s-soru').textContent = o.soru;
    secili = o.sec[1] && !o.dolu.includes(1) ? o.sec[1] : o.sec[0];
    $('s-sec').replaceChildren(...o.sec.map((s, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = s;
      b.disabled = o.dolu.includes(i);
      if (!b.disabled) b.setAttribute('aria-pressed', String(s === secili));
      return b;
    }));
    $('s-liste').replaceChildren(...o.liste.map(([a, b]) => {
      const li = document.createElement('li');
      li.append(Object.assign(document.createElement('span'), { textContent: a }), Object.assign(document.createElement('b'), { textContent: b }));
      return li;
    }));
    cta(false);
    adYaz();
  };

  $('ad').addEventListener('input', adYaz);
  $('dene').addEventListener('submit', (e) => { e.preventDefault(); $('ad').blur(); });
  all('[name=tur]', (r) => r.addEventListener('change', () => { tur = r.value; ekran(); }));
  $('s-sec').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    secili = b.textContent;
    $('s-sec').querySelectorAll('[aria-pressed]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    cta(false);
  });
  $('s-cta').addEventListener('click', () => cta(true));

  $('m-kopya').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('m-metin').textContent); $('m-kopya').textContent = 'Kopyalandı'; }
    catch { getSelection().selectAllChildren($('m-metin')); $('m-kopya').textContent = 'Seçildi, basılı tutup kopyalayın'; }
    setTimeout(() => { $('m-kopya').textContent = 'Mesajı kopyala'; }, 2500);
  });

  all('[data-dm]', (a) => { a.href = `https://ig.me/m/${INSTAGRAM}`; });
  all('[data-ig]', (a) => { a.href = `https://www.instagram.com/${INSTAGRAM}/`; a.textContent = `@${INSTAGRAM}`; });
  if (TELEFON) all('[data-tel]', (a) => { a.href = `tel:${TELEFON}`; a.hidden = false; });
  all('[data-year]', (e) => { e.textContent = new Date().getFullYear(); });

  // Sayfa yenilenince tarayıcı eski seçimi geri getirebilir.
  tur = document.querySelector('[name=tur]:checked')?.value || 'kuafor';
  ekran();

  // Alttaki düğme, iletişim bölümü görününce çekilir.
  if ('IntersectionObserver' in window) {
    const goz = new IntersectionObserver(([k]) => $('cubuk').classList.toggle('sakla', k.isIntersecting), { rootMargin: '0px 0px -80px' });
    goz.observe($('iletisim'));
  }
}
