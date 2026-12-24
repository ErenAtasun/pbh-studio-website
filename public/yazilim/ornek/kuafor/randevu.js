const adlar = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const secim = {};
function dugmeler(id, liste) {
  const kutu = document.getElementById(id);
  liste.forEach((ad, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = ad;
    b.setAttribute('aria-pressed', i === 0);
    if (i === 0) secim[id] = ad;
    b.onclick = () => {
      kutu.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      secim[id] = ad;
      document.getElementById('sonuc').textContent = '';
    };
    kutu.append(b);
  });
}
const gunler = [];
for (let i = 1; gunler.length < 4; i++) {
  const d = new Date();
  d.setDate(d.getDate() + i);
  if (d.getDay() > 1) gunler.push(`${adlar[d.getDay()]} ${d.getDate()}`);
}
dugmeler('gun', gunler);
dugmeler('saat', ['10.00', '11.30', '14.00', '15.30', '17.00', '18.30']);
document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const h = document.getElementById('hizmet').value;
  document.getElementById('sonuc').textContent =
    `${h}, ${secim.gun}, saat ${secim.saat}. Bu bir örnek olduğu için istek gönderilmedi. Gerçek sitede salona bildirim gider.`;
});
