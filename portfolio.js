 document.addEventListener('DOMContentLoaded', function () {
            // Small stagger to simulate progressive load
            const cards = document.querySelectorAll('.card');
            cards.forEach((c, i) => {
                c.style.opacity = 0;
                c.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    c.style.transition = 'all 450ms cubic-bezier(.2,.9,.3,1)';
                    c.style.opacity = 1;
                    c.style.transform = 'translateY(0)';
                }, 220 + i * 120);
            });

            // Accessibility: attach keyboard focus styles to socials
            const socials = document.querySelectorAll('.socials a');
            socials.forEach(s => {
                s.addEventListener('focus', () => s.style.boxShadow = '0 10px 30px rgba(22,160,133,0.08)');
                s.addEventListener('blur', () => s.style.boxShadow = '');
            })
        });