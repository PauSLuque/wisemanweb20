const log = document.getElementById('log');
const f = document.getElementById('f');
const t = document.getElementById('t');
const b = document.getElementById('b');

function add(role, text) {
  const div = document.createElement('div');
  div.className = `msg ${role}`;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

f.addEventListener('submit', async (e) => {
  e.preventDefault();
  const content = t.value.trim();
  if (!content) return;

  add('user', content);
  t.value = '';
  b.disabled = true;

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ messages: [{ role: 'user', content }] })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || 'Error en /api/chat');
    add('assistant', data.output_text ?? '(sin texto)');
  } catch (err) {
    add('assistant', `⚠️ Error: ${err.message}`);
  } finally {
    b.disabled = false;
  }
});