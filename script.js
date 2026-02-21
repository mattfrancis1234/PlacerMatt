async function fetchAndDisplayUsers() {
    const container = document.getElementById('user-container');
    const API_URL = 'https://jsonplaceholder.typicode.com/users';

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(response.status);
        }

        const users = await response.json();
        container.innerHTML = '';

        users.forEach(user => {
            const card = document.createElement('div');
            card.className = 'user-card';

            card.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        container.innerHTML = `<p class="error">Unable to load user data.</p>`;
    }
}

fetchAndDisplayUsers();