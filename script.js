function generate() {
    const name = document.getElementById('name').value;
    const role = document.getElementById('role').value;
    const outputDiv = document.getElementById('output');

    if (!name) {
        outputDiv.innerHTML = 'Пожалуйста, введите имя.';
        outputDiv.style.color = 'orange';
        return;
    }

    const greeting = `С 8 Марта ${role} ${name}! 🎉`;
    outputDiv.innerHTML = greeting;
    outputDiv.style.color = '#333';
    
    // Запускаем конфетти при создании поздравления
    createConfetti();
}

// Функция для создания конфетти
function createConfetti() {
    const colors = ['#ff00ff', '#ff99ff', '#ffccff', '#ff66ff', '#ff33ff'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            // Случайный цвет
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            // Случайный размер
            const size = Math.random() * 10 + 5;
            confetti.style.width = size + 'px';
            confetti.style.height = size + 'px';
            
            // Случайная позиция слева
            confetti.style.left = Math.random() * 100 + '%';
            
            // Случайная длительность анимации
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            
            document.body.appendChild(confetti);
            
            // Удаляем конфетти после анимации
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 50); // Запускаем конфетти с небольшой задержкой
    }
}