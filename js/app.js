const messageBox = document.getElementById('message');
const previewNotice = 'Public preview only. Nothing you enter here is sent or saved.';

function showPreviewNotice() {
  messageBox.textContent = previewNotice;
  messageBox.className = 'message error';
  messageBox.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('leaveRows').innerHTML = '<tr><td colspan="6">Backend is not connected in this public preview.</td></tr>';
document.getElementById('gateLogs').textContent = 'Backend is not connected in this public preview.';

document.getElementById('leaveForm').addEventListener('submit', event => {
  event.preventDefault();
  showPreviewNotice();
});

document.getElementById('gateForm').addEventListener('submit', event => {
  event.preventDefault();
  showPreviewNotice();
});

document.getElementById('refreshButton').addEventListener('click', showPreviewNotice);
