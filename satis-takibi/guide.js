'use strict';
const share = document.getElementById('share');
const statusText = document.getElementById('status');
const url = document.querySelector('link[rel=canonical]').href;
share.hidden = false;
if (!navigator.share) share.textContent = 'Bağlantıyı kopyala';
share.addEventListener('click', async () => {
  statusText.textContent = '';
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    statusText.textContent = 'Bağlantı kopyalandı.';
  } catch {
    statusText.textContent = 'Paylaşmak için bu adresi kopyalayın — ' + url;
  }
});
