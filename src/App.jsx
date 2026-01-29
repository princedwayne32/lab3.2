const loginForm = document.getElementById('loginForm');

function handleSubmit(event, type) {
    event.preventDefault();
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.innerText;

    // 1. Visual Feedback: Add a loading spinner state
    btn.innerHTML = `<span class="animate-spin inline-block mr-2">◌</span> Processing...`;
    btn.disabled = true;

    // 2. Simulate an API Request
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        
        // Success Animation
        const card = document.querySelector('.glass');
        card.classList.add('scale-95', 'opacity-50');
        
        setTimeout(() => {
            alert(`${type} successful! Redirecting to your workspace...`);
            card.classList.remove('scale-95', 'opacity-50');
        }, 300);
    }, 1500);
}