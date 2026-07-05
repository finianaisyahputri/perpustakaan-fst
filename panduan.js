function toggleAccordion(button) {
    const item = button.closest('.accordion-item');
    const isActive = item.classList.contains('active');
    
    // Close all items
    document.querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('active');
    });
    
    // Toggle clicked item
    if (!isActive) {
        item.classList.add('active');
    }
}

function switchRole(button) {
    const buttons = button.parentElement.querySelectorAll('button');
    const pill = document.getElementById('role-pill');
    const index = Array.from(buttons).indexOf(button);
    
    buttons.forEach((btn, i) => {
        if (i === index) {
            btn.classList.replace('text-on-surface-variant', 'text-on-surface');
        } else {
            btn.classList.replace('text-on-surface', 'text-on-surface-variant');
        }
    });
    
    if (pill) {
        pill.style.transform = `translateX(${index * 100}%)`;
    }
}

// Initialize first item open
window.addEventListener('DOMContentLoaded', () => {
    const firstItem = document.querySelector('.accordion-item');
    if (firstItem) firstItem.classList.add('active');
});