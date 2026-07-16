const searchInput = document.getElementById('searchInput');

document.addEventListener('DOMContentLoaded', () => {
    const categories = document.querySelectorAll('.category');
    const noResults = document.getElementById('noResults');

    // Search functionality with simple debounce
    let timeout;
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                const lowerFilter = e.target.value.toLowerCase();
                let hasAnyVisible = false;

                categories.forEach(category => {
                    let hasVisibleInCat = false;
                    const cards = category.querySelectorAll('.command-card');
                    
                    cards.forEach(card => {
                        const searchData = card.getAttribute('data-search') || '';
                        if (searchData.includes(lowerFilter)) {
                            card.style.display = 'flex';
                            hasVisibleInCat = true;
                            hasAnyVisible = true;
                        } else {
                            card.style.display = 'none';
                        }
                    });

                    category.style.display = hasVisibleInCat ? 'block' : 'none';
                });

                if (noResults) {
                    noResults.style.display = hasAnyVisible ? 'none' : 'block';
                }
            }, 150);
        });
    }
});

