/* Local-only demonstration of scanner-side acknowledgment. Does not call production APIs. */
(() => {
  const demo = document.getElementById('ackDemo');
  if (!demo) return;
  const send = document.getElementById('v9SendAlert');
  const reset = document.getElementById('v9ResetDemo');
  const title = document.getElementById('scanHeadline');
  const message = document.getElementById('scanCopy');
  const state = document.getElementById('scanStatus');
  const replies = [...demo.querySelectorAll('[data-v9-reply]')];
  function start() {
    title.textContent = 'Waiting for the owner';
    message.textContent = 'Your sample alert has been sent. Stay on this page to see the response.';
    state.textContent = 'Waiting for owner response…';
    send.disabled = true;
    send.textContent = 'Alert sent';
    replies.forEach(x => x.disabled = false);
  }
  function respond(button) {
    if (button.disabled) return;
    title.textContent = 'Owner responded';
    message.textContent = 'The owner selected a reply and it appeared right here, without reloading the page.';
    state.textContent = `✓ ${button.dataset.v9Reply}`;
    replies.forEach(x => x.disabled = true);
  }
  function clear() {
    title.textContent = 'Something to report?';
    message.textContent = 'A parked car is blocking an exit. Choose a reason and notify the owner privately.';
    state.textContent = 'Ready to send';
    send.textContent = 'Send sample alert';
    send.disabled = false;
    replies.forEach(x => x.disabled = true);
  }
  send.addEventListener('click', start);
  reset.addEventListener('click', clear);
  replies.forEach(x => x.addEventListener('click', () => respond(x)));
})();
