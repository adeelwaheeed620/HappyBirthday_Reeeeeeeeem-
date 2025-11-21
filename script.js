// Navigate between pages
function goToPage(pageName) {
    const page = pageName.toLowerCase();
    window.location.href = `${page}.html`;
}

// Open gift box animation
function openGift() {
    const giftBox = document.getElementById('giftBox');
    const giftContent = document.getElementById('giftContent');
    const giftText = document.getElementById('giftText');
    
    if (giftBox && giftContent) {
        giftBox.style.animation = 'spin 0.6s ease-out';
        giftText.style.display = 'none';
        
        setTimeout(() => {
            giftBox.style.display = 'none';
            giftContent.classList.remove('hidden');
            createConfetti();
        }, 600);
    }
}

// Celebrate more - create fireworks effect
function celebrateMore() {
    createFireworks();
    createConfetti();
}

// Create confetti falling effect
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    if (!confettiContainer) return;
    
    const confettiPieces = ['🎉', '🎊', '🎈', '🎁', '🌟', '✨', '💝', '💖', '🌹', '🎀'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.textContent = confettiPieces[Math.floor(Math.random() * confettiPieces.length)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-50px';
        confetti.style.fontSize = (Math.random() * 20 + 15) + 'px';
        confetti.style.opacity = '1';
        confetti.style.zIndex = '1000';
        confetti.style.pointerEvents = 'none';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear`;
        
        confettiContainer.appendChild(confetti);
        
        // Remove after animation completes
        setTimeout(() => confetti.remove(), 5000);
    }
}

// Create fireworks effect
function createFireworks() {
    const colors = ['#ff6b6b', '#667eea', '#764ba2', '#ffd700', '#ff1493'];
    
    for (let i = 0; i < 30; i++) {
        const firework = document.createElement('div');
        firework.style.position = 'fixed';
        firework.style.left = window.innerWidth / 2 + 'px';
        firework.style.top = window.innerHeight / 2 + 'px';
        firework.style.width = '10px';
        firework.style.height = '10px';
        firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        firework.style.borderRadius = '50%';
        firework.style.pointerEvents = 'none';
        firework.style.zIndex = '1000';
        
        document.body.appendChild(firework);
        
        const angle = (Math.PI * 2 * i) / 30;
        const velocity = Math.random() * 5 + 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let x = window.innerWidth / 2;
        let y = window.innerHeight / 2;
        let alpha = 1;
        
        const animate = () => {
            x += vx;
            y += vy;
            alpha -= 0.02;
            
            firework.style.left = x + 'px';
            firework.style.top = y + 'px';
            firework.style.opacity = alpha;
            
            if (alpha > 0) {
                requestAnimationFrame(animate);
            } else {
                firework.remove();
            }
        };
        
        animate();
    }
}

// Add CSS animation for falling confetti
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add page load animations
window.addEventListener('load', () => {
    // Play background music or add interactive sound effects
    addHoverEffects();
});

// Add interactive hover effects to buttons
function addHoverEffects() {
    const buttons = document.querySelectorAll('.btn-main, .btn-secondary');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            // Small visual feedback
            button.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'scale(1)';
        });
    });
}

// Create hearts floating effect on memory cards
function createFloatingHearts() {
    const memoryCards = document.querySelectorAll('.memory-card');
    
    memoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const heart = document.createElement('div');
            heart.textContent = '❤️';
            heart.style.position = 'absolute';
            heart.style.fontSize = '2rem';
            heart.style.animation = 'floatUp 1s ease-out forwards';
            heart.style.pointerEvents = 'none';
            
            card.style.position = 'relative';
            card.style.overflow = 'hidden';
            
            const rect = card.getBoundingClientRect();
            heart.style.left = Math.random() * rect.width + 'px';
            heart.style.bottom = '0px';
            
            card.appendChild(heart);
            
            setTimeout(() => heart.remove(), 1000);
        });
    });
}

// Add floating hearts animation CSS
const heartsStyle = document.createElement('style');
heartsStyle.textContent = `
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(0.5);
        }
    }
`;
document.head.appendChild(heartsStyle);

// Call the function when memory page loads
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    // ESC key to go back (if available)
    if (e.key === 'Escape') {
        const backButton = document.querySelector('.btn-back');
        if (backButton) backButton.click();
    }
});

// Create musical note animation for the page
function createMusicalNotes() {
    const notes = ['♪', '♫', '♬'];
    const note = document.createElement('div');
    note.textContent = notes[Math.floor(Math.random() * notes.length)];
    note.style.position = 'fixed';
    note.style.fontSize = '2rem';
    note.style.opacity = '0.5';
    note.style.pointerEvents = 'none';
    note.style.zIndex = '999';
    note.style.left = Math.random() * window.innerWidth + 'px';
    note.style.top = '-50px';
    note.style.animation = 'noteFloat 4s ease-out forwards';
    
    document.body.appendChild(note);
    setTimeout(() => note.remove(), 4000);
}

// Add floating notes animation
const notesStyle = document.createElement('style');
notesStyle.textContent = `
    @keyframes noteFloat {
        0% {
            opacity: 1;
            transform: translateY(0) translateX(0);
        }
        100% {
            opacity: 0;
            transform: translateY(100vh) translateX(100px);
        }
    }
`;
document.head.appendChild(notesStyle);

// Occasionally create floating musical notes
setInterval(() => {
    if (Math.random() > 0.7) {
        createMusicalNotes();
    }
}, 2000);
