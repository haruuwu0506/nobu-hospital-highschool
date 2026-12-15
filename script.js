// メニュー開閉（スマホ表示）
const btn = document.querySelector('.menu');
const nav = document.getElementById('gnav');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', e => {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}
// 画像が無いときは枠だけ表示する
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
    if (img.classList.contains('exam')) {
      const p = document.createElement('p');
      p.className = 'pending';
      p.textContent = '準備中です（' + img.getAttribute('src') + '）';
      img.replaceWith(p);
    } else {
      img.remove();
    }
  });
});
