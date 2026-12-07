async function loadPremieres() {
    const tbody = document.getElementById('premieres-body');
    try {
        const response = await fetch('http://localhost:8000/premieres');
        if (!response.ok) {
            throw new Error(`Ошибка сервера: ${response.status}`);
        }
        const result = await response.json();
        const premieres = result.data;
        tbody.innerHTML = '';
        premieres.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.title}</td>
                <td>${item.type}</td>
                <td>${item.year}</td>
                <td>${item.rating}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Ошибка при загрузке данных:', error);
        tbody.innerHTML = `
            <tr>
                <td colspan="4" class="error-text">
                Не удалось загрузить данные
                </td>
            </tr>
        `;
    }
}
loadPremieres();
setInterval(loadPremieres, 300000);