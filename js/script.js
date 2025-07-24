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
        'projects_section_title': 'Projetos',
        'projects_text': 'Aqui você pode mostrar seus projetos...',
        'hire_me_section_title': 'Contratar',
        'hire_me_text': 'Informações de contato ou um formulário para contratação...'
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
        'projects_section_title': 'Projects',
        'projects_text': 'Here you can show your projects...',
        'hire_me_section_title': 'Hire me',
        'hire_me_text': 'Contact information or a hiring form...'
    }
};

let currentLanguage = 'en';
function changeLanguage(lang) {
    currentLanguage = lang;
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        element.textContent = translations[currentLanguage][key] || key;
    });
}

