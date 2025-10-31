/* Interactivity: menu toggle & contact submit sending to backend */
document.addEventListener('DOMContentLoaded', function(){
  const menuToggle = document.getElementById('menuToggle');
  const navList = document.getElementById('navList');
  menuToggle && menuToggle.addEventListener('click', ()=> {
    const shown = navList.style.display === 'flex';
    navList.style.display = shown ? 'none' : 'flex';
  });

  const contactForm = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  const sendBtn = document.getElementById('sendBtn');

  if(contactForm){
    contactForm.addEventListener('submit', async function(e){
      e.preventDefault();
      formMsg.textContent = '';
      sendBtn.disabled = true;
      sendBtn.textContent = 'Sending...';

      const payload = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        message: document.getElementById('message').value.trim()
      };

      try {
        // Update BASE_URL if your backend runs on different host/port
        const BASE_URL = 'http://localhost:5000';
        const res = await fetch(BASE_URL + '/api/contact', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if(res.ok){
          formMsg.textContent = 'Thanks! I will get back to you soon.';
          contactForm.reset();
        } else {
          formMsg.textContent = data?.error || 'Something went wrong. Try again later.';
        }
      } catch (err) {
        console.error(err);
        formMsg.textContent = 'Could not reach server. Is the backend running?';
      } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = 'Send';
      }
    });
  }
});



const form = document.getElementById("contactForm");
    const status = document.getElementById("status");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const res = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        status.innerText = "✅ Message sent successfully!";
        form.reset();
      } else {
        status.innerText = "❌ Failed to send message. Try again later.";
      }
    });