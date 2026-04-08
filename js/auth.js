// Tabs
        document.querySelectorAll('.tab-btn, .switch-tab').forEach(el => {
            el.addEventListener('click', e => {
                e.preventDefault();
                const tab = el.dataset.tab;
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
                document.querySelectorAll('.auth-tab-content').forEach(c => c.classList.toggle('active', c.id === tab + '-tab'));
            });
        });
        // Toggle password
        document.querySelectorAll('.toggle-password').forEach(btn => {
            btn.addEventListener('click', () => {
                const inp = document.getElementById(btn.dataset.target);
                inp.type = inp.type === 'password' ? 'text' : 'password';
            });
        });
        // Login validation
        document.getElementById('loginForm').addEventListener('submit', e => {
            e.preventDefault();
            const email = document.getElementById('loginEmail');
            const pass  = document.getElementById('loginPassword');
            const emailErr = document.getElementById('loginEmailErr');
            const passErr  = document.getElementById('loginPassErr');
            let ok = true;
            if (!email.value.includes('@')) { emailErr.textContent = 'Informe um email válido.'; emailErr.classList.add('show'); ok = false; } else { emailErr.classList.remove('show'); }
            if (pass.value.length < 6) { passErr.textContent = 'Senha deve ter ao menos 6 caracteres.'; passErr.classList.add('show'); ok = false; } else { passErr.classList.remove('show'); }
            if (ok) alert('Login realizado! (demonstração)');
        });
