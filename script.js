document.addEventListener('DOMContentLoaded', () => {

    const fetchButton = document.getElementById('fetch-user-btn');
    const userContainer = document.getElementById('user-container');

    fetchButton.addEventListener('click', () => {
        fetchUserData();
    });

    /**
     * Функція для завантаження даних користувача з API
     */
    function fetchUserData() {
        // 1. Використовує fetch для запиту до API
        fetch('https://randomuser.me/api/')
            .then(response => {
                // 2. Перевіряє, чи успішна відповідь
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                // 3. Парсить JSON з відповіді. Це повертає promise
                return response.json(); 
            })
            .then(data => {
                // 4. Отримуємо об'єкт користувача (API повертає масив results)
                const user = data.results[0];
                
                // 5. Відображає користувача
                displayUser(user);
            })
            .catch(error => {
                // 6. Обробляє помилки
                console.error('There was a problem with the fetch operation:', error);
                userContainer.innerHTML += `<p style="color: red;">Failed to load user.</p>`;
            });
    }

    /**
     * Функція для відображення картки користувача на сторінці
     * @param {object} user - Об'єкт користувача з API
     */
    function displayUser(user) {
        // Створює новий div для картки
        const card = document.createElement('div');
        card.classList.add('user-card');

        // Збирає дані згідно Варіанту 4 (поля 1, 2, 4, 6, 8)
        
        // Поле 1: picture
        const picture = user.picture.large;
        
        // Поле 2: name
        const name = `${user.name.first} ${user.name.last}`;
        
        // Поле 4: city
        const city = user.location.city;
        
        // Поле 6: postcode
        const postcode = user.location.postcode;
        
        // Поле 8: phone
        const phone = user.phone;

        // Заповнює HTML картки
        card.innerHTML = `
            <img src="${picture}" alt="Фото ${name}">
            <div class="user-info">
                <h3>${name}</h3>
                <p><strong>City:</strong> ${city}</p>
                <p><strong>Postcode:</strong> ${postcode}</p>
                <p><strong>Phone:</strong> ${phone}</p>
            </div>
        `;

        // Додає нову картку до контейнера
        userContainer.appendChild(card);
    }

});