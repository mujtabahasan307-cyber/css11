const input = document.getElementById('code-input');
const water = document.getElementById('water');
const nextBtn = document.getElementById('next-btn');
const carrot = document.querySelector('.carrot');

// Update water position in real-time as user types
input.addEventListener('input', () => {
    water.style.cssText = input.value;
});

nextBtn.addEventListener('click', () => {
    const waterRect = water.getBoundingClientRect();
    const targetRect = carrot.getBoundingClientRect();

    // Check if water overlaps the carrot exactly
    const isSuccess = 
        Math.abs(waterRect.left - targetRect.left) < 5 &&
        Math.abs(waterRect.width - targetRect.width) < 5;

    if (isSuccess) {
        alert("🎉 Level Complete! The carrots are hydrated.");
    } else {
        alert("❌ Not quite. Check your grid-column values!");
    }
});