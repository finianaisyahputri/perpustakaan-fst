let backpackCount = 0;

function handlePinjam(button) {
    const container = button.closest('.item-action-container');
    const counterComponent = container.querySelector('.counter-component');
    const qtyDisplay = container.querySelector('.qty-display');
    
    button.classList.add('hidden');
    counterComponent.classList.remove('hidden');
    
    qtyDisplay.textContent = '1';
    updateBackpack(1);
}

function updateQty(button, delta) {
    const container = button.closest('.item-action-container');
    const qtyDisplay = container.querySelector('.qty-display');
    const mainActionBtn = container.querySelector('.main-action-btn');
    const counterComponent = container.querySelector('.counter-component');
    
    let currentQty = parseInt(qtyDisplay.textContent);
    let newQty = currentQty + delta;
    
    if (newQty > 0) {
        qtyDisplay.textContent = newQty;
        updateBackpack(delta);
    } else {
        counterComponent.classList.add('hidden');
        mainActionBtn.classList.remove('hidden');
        updateBackpack(-1);
    }
}

function updateBackpack(delta) {
    backpackCount += delta;
    const badge = document.getElementById('backpack-badge');
    
    if (backpackCount > 0) {
        badge.classList.remove('hidden');
        badge.textContent = backpackCount;
    } else {
        badge.classList.add('hidden');
        badge.textContent = '0';
    }
}

tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      "colors": { /* ... warna kamu ... */ },
      "borderRadius": {
              "DEFAULT": "0.125rem",
              "lg": "0.25rem",
              "xl": "0.5rem",
              "full": "0.75rem"
      },
      // Ganti ukuran spacing dari px ke rem
      "spacing": {
              "gutter": "1.5rem",   // 24px
              "lg": "1.5rem",       // 24px
              "md": "1rem",         // 16px
              "xl": "2rem",         // 32px
              "unit": "0.25rem",    // 4px
              "xxl": "3rem",        // 48px
              "margin-mobile": "1rem",
              "xs": "0.25rem",
              "sm": "0.5rem"
      },
      // Ganti fontSize dari px ke rem agar sensitif terhadap Zoom browser
      "fontSize": {
              "body-lg": ["1.125rem", {"lineHeight": "1.75rem", "fontWeight": "400"}], // 18px
              "headline-lg-mobile": ["1.5rem", {"lineHeight": "2rem", "fontWeight": "600"}], // 24px
              "label-sm": ["0.75rem", {"lineHeight": "1rem", "letterSpacing": "0.05em", "fontWeight": "600"}],
              "body-md": ["1rem", {"lineHeight": "1.5rem", "fontWeight": "400"}], // 16px
              "headline-md": ["1.5rem", {"lineHeight": "2rem", "fontWeight": "600"}],
              "label-md": ["0.875rem", {"lineHeight": "1.25rem", "letterSpacing": "0.01em", "fontWeight": "500"}],
              "display-lg": ["3rem", {"lineHeight": "3.5rem", "letterSpacing": "-0.02em", "fontWeight": "700"}],
              "headline-lg": ["2rem", {"lineHeight": "2.5rem", "letterSpacing": "-0.01em", "fontWeight": "600"}]
      }
    },
  },
}