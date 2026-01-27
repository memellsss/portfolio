const translations = {
    'pt': {
        'profile': 'Perfil',
        'about': 'Sobre mim',
        'certificates': 'Certificados',
        'projects': 'Projetos',
        'hire': 'Contratar',
        'name': 'Melany',
        'fullname': 'Ayala',
        'title': 'Desenvolvedora Fullstack Trainee',
        'about_me_section_title': 'Sobre Mim',
        'about_me_text': 'Aqui você pode adicionar informações sobre você...',
        'certificates_section_title': 'Certificados',
        'certificates_text': 'Aqui você pode listar seus certificados...',
        'projects_section_title': 'Meus Projetos',
        'projects_text': 'Aqui você pode mostrar seus projetos...',
        'hire_me_section_title': 'Me Contrate',
        'hire_me_text': 'Informações de contato ou um formulário para contratação...',
        'heriny_title': 'Heriny',
        'heriny_badge': 'App Web',
        'heriny_desc': 'Aplicação web moderna com design criativo e funcionalidade impressionante.',
        'travel_title': 'Travel App',
        'travel_badge': 'App React',
        'travel_desc': 'Aplicação completa de planejamento de viagens para sua próxima aventura.',
        'view_live': 'Ver ao Vivo',
        'quick_preview': 'Pré-visualização',
        'languages': 'Idiomas:',
        'portuguese_native': 'Português - Nativo',
        'english_b2': 'Inglês - B2 Upper',
        'french_a1': 'Francês - A1',
        'spanish_a1': 'Espanhol - A1',
        'soft_skills': 'Soft Skills:',
        'communication': 'Comunicação',
        'teamwork': 'Trabalho em Equipe e Colaboração',
        'adaptability': 'Adaptabilidade e Flexibilidade',
        'hard_skills': 'Hard Skills:',
        'java': 'Java',
        'javascript': 'JavaScript',
        'python': 'Python',
        'git': 'Git/ Github',
        'html_css': 'HTML/CSS',
        'sql': 'SQL',
        'education': 'Educação:',
        'fiap': 'Estude Sistemas de Informação na FIAP',
        'started': 'Iniciado em: Janeiro de 2025',
        'completion': 'Data de conclusão esperada: Dezembro de 2029',
        'softwares': 'Softwares:',
        'hire_title': 'Vamos Trabalhar Juntos',
        'hire_description': 'Estou sempre aberta a novas oportunidades e desafios. Se você gostou do meu trabalho e quer conversar sobre como posso ajudar seu projeto, entre em contato!',
        'linkedin_btn': 'Conectar no LinkedIn',
        'contact_form_title': 'Envie uma Mensagem',
        'contact_name': 'Seu Nome',
        'contact_email': 'Seu Email',
        'contact_message': 'Sua Mensagem',
        'contact_send': 'Enviar Mensagem',
        'contact_placeholder_name': 'Digite seu nome',
        'contact_placeholder_email': 'Digite seu email',
        'contact_placeholder_message': 'Conte-me sobre seu projeto...',
        'hire_title': 'Vamos Trabalhar Juntos',
        'hire_description': 'Estou sempre aberta a novas oportunidades e desafios. Se você gostou do meu trabalho e quer conversar sobre como posso ajudar seu projeto, entre em contato!',
        'linkedin_btn': 'Conectar no LinkedIn',
        'contact_form_title': 'Envie uma Mensagem',
        'contact_name': 'Seu Nome',
        'contact_email': 'Seu Email',
        'contact_message': 'Sua Mensagem',
        'contact_send': 'Enviar Mensagem',
        'contact_placeholder_name': 'Digite seu nome',
        'contact_placeholder_email': 'Digite seu email',
        'contact_placeholder_message': 'Conte-me sobre seu projeto...'
    },
    'en': {
        'profile': 'Profile',
        'about': 'About me',
        'certificates': 'Certificates',
        'projects': 'Projects',
        'hire': 'Hire me',
        'name': 'Melany',
        'fullname': 'Ayala',
        'title': 'Trainee Fullstack Developer',
        'about_me_section_title': 'About me',
        'about_me_text': 'Here you can add information about yourself...',
        'certificates_section_title': 'Certificates',
        'certificates_text': 'Here you can list your certificates...',
        'projects_section_title': 'My Projects',
        'projects_text': 'Here you can show your projects...',
        'hire_me_section_title': 'Hire me',
        'hire_me_text': 'Contact information or a hiring form...',
        'heriny_title': 'Heriny',
        'heriny_badge': 'Web App',
        'heriny_desc': 'Modern web application showcasing creative design and impressive functionality.',
        'travel_title': 'Travel App',
        'travel_badge': 'React App',
        'travel_desc': 'A comprehensive travel planning application for your next adventure.',
        'view_live': 'View Live',
        'quick_preview': 'Quick Preview',
        'languages': 'Languages:',
        'portuguese_native': 'Portuguese - Native',
        'english_b2': 'English - B2 upper',
        'french_a1': 'French - A1',
        'spanish_a1': 'Spanish - A1',
        'soft_skills': 'Soft Skills:',
        'communication': 'Communication',
        'teamwork': 'Teamwork and Collaboration',
        'adaptability': 'Adaptability and Flexibility',
        'hard_skills': 'Hard Skills:',
        'java': 'Java',
        'javascript': 'JavaScript',
        'python': 'Python',
        'git': 'Git/ Github',
        'html_css': 'HTML/CSS',
        'sql': 'SQL',
        'education': 'Education:',
        'fiap': 'Study Information Systems at FIAP',
        'started': 'Started in: January 2025',
        'completion': 'Expected completion date: December 2029',
        'softwares': 'Softwares:',
        'hire_title': "Let's Work Together",
        'hire_description': 'I\'m always open to new opportunities and challenges. If you liked my work and want to talk about how I can help your project, get in touch!',
        'linkedin_btn': 'Connect on LinkedIn',
        'contact_form_title': 'Send Me a Message',
        'contact_name': 'Your Name',
        'contact_email': 'Your Email',
        'contact_message': 'Your Message',
        'contact_send': 'Send Message',
        'contact_placeholder_name': 'Enter your name',
        'contact_placeholder_email': 'Enter your email',
        'contact_placeholder_message': 'Tell me about your project...'
    }
};

let currentLanguage = 'en';
function changeLanguage(lang) {
    currentLanguage = lang;
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        element.textContent = translations[currentLanguage][key] || key;
    });
    
    // Update placeholder translations
    document.querySelectorAll('[data-placeholder]').forEach(element => {
        const key = element.getAttribute('data-placeholder');
        element.placeholder = translations[currentLanguage][key] || key;
    });
}

// Project Preview Toggle
function togglePreview(index) {
    const preview = document.getElementById(`preview-${index}`);
    const btn = event.target;
    
    preview.classList.toggle('active');
    btn.classList.toggle('active');
}

// Smooth scroll enhancement
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Contact Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const message = document.getElementById('contact-message').value;
            
            if (name && email && message) {
                // Using formspree.io for free email submissions
                const formData = new FormData();
                formData.append('name', name);
                formData.append('email', email);
                formData.append('message', message);
                formData.append('_next', window.location.href);
                
                fetch('https://formspree.io/f/xyzgyepk', {
                    method: 'POST',
                    body: formData
                }).then(response => {
                    if (response.ok) {
                        showContactSuccess();
                        contactForm.reset();
                    }
                }).catch(error => {
                    console.error('Error:', error);
                    // Fallback to mailto
                    window.location.href = `mailto:melany.ayalaaa@gmail.com?subject=Contact from ${name}&body=${message}`;
                });
            } else {
                alert(currentLanguage === 'pt' ? 'Por favor, preencha todos os campos.' : 'Please fill in all fields.');
            }
        });
    }
});

function showContactSuccess() {
    const message = currentLanguage === 'pt' ? 
        'Mensagem enviada com sucesso! Entrarei em contato em breve.' : 
        'Message sent successfully! I will get back to you soon.';
    alert(message);
}

