/**
 * Script Principal da Academia de Jiu-Jitsu
 * Funções: Menu Mobile, Scroll Reveal, Sticky Header, Smooth Scroll
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Menu Mobile (Hambúrguer)
    const navSlide = () => {
        const burger = document.querySelector('.burger');
        const nav = document.querySelector('.nav-links');
        const navLinks = document.querySelectorAll('.nav-links li');

        burger.addEventListener('click', () => {
            // Alternar Classe Nav
            nav.classList.toggle('nav-active');

            // Animar Links
            navLinks.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                } else {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                }
            });

            // Animação do Burger
            burger.classList.toggle('toggle');
        });

        // Fechar menu ao clicar em um link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (nav.classList.contains('nav-active')) {
                    nav.classList.remove('nav-active');
                    burger.classList.remove('toggle');
                    navLinks.forEach(l => l.style.animation = '');
                }
            });
        });
    }

    // 2. Scroll Reveal (Animação ao rolar a página)
    const scrollReveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        
        const revealOnScroll = () => {
            const windowHeight = window.innerHeight;
            const revealPoint = 150;

            reveals.forEach(reveal => {
                const revealTop = reveal.getBoundingClientRect().top;

                if (revealTop < windowHeight - revealPoint) {
                    reveal.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', revealOnScroll);
        // Executar uma vez no carregamento
        revealOnScroll();
    }

    // 3. Header Dinâmico (Muda a cor ao rolar)
    const stickyHeader = () => {
        const header = document.querySelector('header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(26, 26, 26, 1)';
                header.style.padding = '0.5rem 0';
            } else {
                header.style.background = 'rgba(26, 26, 26, 0.95)';
                header.style.padding = '1rem 0';
            }
        });
    }

    // 4. Smooth Scroll para links internos
    const smoothScroll = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // 5. Manipulação do Formulário de Contato
    const contactFormHandler = () => {
        const form = document.getElementById('main-contact-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Simulação de envio
                const btn = form.querySelector('button');
                const originalText = btn.innerText;
                
                btn.innerText = 'Enviando...';
                btn.disabled = true;

                setTimeout(() => {
                    alert('OSS! Recebemos sua mensagem. Entraremos em contato em breve para agendar sua aula!');
                    form.reset();
                    btn.innerText = originalText;
                    btn.disabled = false;
                }, 1500);
            });
        }
    }

    // Inicializar todas as funções
    const init = () => {
        navSlide();
        scrollReveal();
        stickyHeader();
        smoothScroll();
        contactFormHandler();
    }

    init();
});

// Keyframes para animação do menu mobile (injetado via JS se necessário, mas já está no CSS)
const style = document.createElement('style');
style.innerHTML = `
    @keyframes navLinkFade {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0px);
        }
    }
`;
document.head.appendChild(style);
