// Filtro de categorias
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filtro = btn.dataset.filter;
                document.querySelectorAll('.componente-card-wrapper').forEach(wrapper => {
                    const mostrar = filtro === 'todos' || wrapper.dataset.categoria === filtro;
                    wrapper.classList.toggle('hidden', !mostrar);
                });
            });
        });

        // Flip de cards
        document.querySelectorAll('.flip-button').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                const cardId = btn.dataset.cardId;
                const card = document.getElementById('card-' + cardId);
                if (card) card.classList.toggle('flipped');
            });
        });
