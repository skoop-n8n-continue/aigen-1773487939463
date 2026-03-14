document.addEventListener('DOMContentLoaded', () => {
    const stores = [
        { id: 1, name: 'Food Court', x: 100, y: 150, corridorX: 100, side: 'top' },
        { id: 2, name: 'Electronics', x: 230, y: 150, corridorX: 230, side: 'top' },
        { id: 3, name: 'Fashion Hub', x: 360, y: 150, corridorX: 360, side: 'top' },
        { id: 4, name: 'Department Store', x: 230, y: 350, corridorX: 230, side: 'bottom', isStart: true },
        { id: 5, name: 'Book Store', x: 490, y: 150, corridorX: 490, side: 'top' },
        { id: 6, name: 'Sports Gear', x: 620, y: 150, corridorX: 620, side: 'top' },
        { id: 7, name: 'Cinema', x: 490, y: 350, corridorX: 490, side: 'bottom' },
        { id: 8, name: 'Home Decor', x: 100, y: 350, corridorX: 100, side: 'bottom' },
        { id: 9, name: 'Beauty Salon', x: 360, y: 350, corridorX: 360, side: 'bottom' },
        { id: 10, name: 'Toy World', x: 620, y: 350, corridorX: 620, side: 'bottom' }
    ];

    const directoryList = document.getElementById('directoryList');
    const guidePath = document.getElementById('guidePath');
    const pathInstructions = document.getElementById('pathInstructions');
    const CORRIDOR_Y = 250;

    // Initialize Directory
    function initDirectory() {
        // Sort stores alphabetically for the directory
        const sortedStores = [...stores].sort((a, b) => a.name.localeCompare(b.name));

        sortedStores.forEach(store => {
            const item = document.createElement('div');
            item.className = 'directory-item';
            if (store.isStart) item.classList.add('is-start');

            item.innerHTML = `
                <span class="store-id">${store.id}</span>
                <span class="store-name">${store.name} ${store.isStart ? '(You Are Here)' : ''}</span>
            `;

            item.addEventListener('click', () => selectStore(store));
            directoryList.appendChild(item);
        });

        // Add click listeners to map stores directly
        stores.forEach(store => {
            const storeEl = document.getElementById(`store-${store.id}`);
            if (storeEl) {
                storeEl.style.cursor = 'pointer';
                storeEl.addEventListener('click', () => selectStore(store));
            }
        });
    }

    function selectStore(targetStore) {
        if (targetStore.isStart) {
            clearSelection();
            return;
        }

        // Update UI
        clearSelection();
        const storeEl = document.getElementById(`store-${targetStore.id}`);
        storeEl.classList.add('target');

        // Find and highlight directory item
        const items = document.querySelectorAll('.directory-item');
        items.forEach(item => {
            if (item.querySelector('.store-id').textContent == targetStore.id) {
                item.classList.add('active');
                item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });

        drawPath(targetStore);
    }

    function clearSelection() {
        document.querySelectorAll('.store').forEach(s => s.classList.remove('target'));
        document.querySelectorAll('.directory-item').forEach(i => i.classList.remove('active'));
        guidePath.setAttribute('d', '');
        pathInstructions.classList.remove('visible');
    }

    function drawPath(target) {
        const start = stores.find(s => s.isStart);

        // Path logic:
        // 1. From start store center (230, 350)
        // 2. To corridor entry (230, 250)
        // 3. Along corridor to target corridor entry (target.corridorX, 250)
        // 4. To target store center (target.x, target.y)

        const pathData = `M ${start.x} ${start.y}
                          L ${start.corridorX} ${CORRIDOR_Y}
                          L ${target.corridorX} ${CORRIDOR_Y}
                          L ${target.x} ${target.y}`;

        guidePath.setAttribute('d', pathData);

        // Update instructions
        pathInstructions.textContent = `Follow the path to ${target.name}`;
        pathInstructions.classList.add('visible');

        // Reset animation
        guidePath.style.animation = 'none';
        guidePath.offsetHeight; // trigger reflow
        guidePath.style.animation = null;
    }

    initDirectory();
});
