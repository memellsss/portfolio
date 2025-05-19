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
        'projects_section_text': 'Aqui você pode mostrar seus projetos...',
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
        'projects_section_text': 'Here you can show your projects...',
        'hire_me_section_title': 'Hire me',
        'hire_me_text': 'Contact information or a hiring form...'
        
    }
};

let currentLanguage = 'en';

function changeLanguage(lang) {
    currentLanguage = lang;
    const elementsToTranslate = document.querySelectorAll('.translate');
    elementsToTranslate.forEach(element => {
        const key = element.dataset.translate;
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });

    // Traduzir os links
    document.querySelector('nav ul li:nth-child(1) a').textContent = translations[currentLanguage]['profile'];
    document.querySelector('nav ul li:nth-child(2) a').textContent = translations[currentLanguage]['about'];
    document.querySelector('nav ul li:nth-child(3) a').textContent = translations[currentLanguage]['certificates'];
    document.querySelector('nav ul li:nth-child(4) a').textContent = translations[currentLanguage]['projects'];
    document.querySelector('nav ul li:nth-child(5) a').textContent = translations[currentLanguage]['hire'];

    // Traduzir os títulos
    document.querySelector('#about h2').textContent = translations[currentLanguage]['about_me_section_title'];
    document.querySelector('#about p').textContent = translations[currentLanguage]['about_me_text'];
    document.querySelector('#certificates h2').textContent = translations[currentLanguage]['certificates_section_title'];
    document.querySelector('#certificates p').textContent = translations[currentLanguage]['certificates_text'];
    document.querySelector('#projects h2').textContent = translations[currentLanguage]['projects_section_title'];
    document.querySelector('#projects p').textContent = translations[currentLanguage]['projects_section_text'];
    document.querySelector('#hire h2').textContent = translations[currentLanguage]['hire_me_section_title'];
    document.querySelector('#hire p').textContent = translations[currentLanguage]['hire_me_text'];

    //hero
    document.querySelector('.name').firstChild.textContent = translations[currentLanguage]['name'];
    document.querySelector('.title').textContent = translations[currentLanguage]['title'];
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('nav ul li:nth-child(1) a').dataset.translate = 'profile';
    document.querySelector('nav ul li:nth-child(2) a').dataset.translate = 'about';
    document.querySelector('nav ul li:nth-child(3) a').dataset.translate = 'certificates';
    document.querySelector('nav ul li:nth-child(4) a').dataset.translate = 'projects';
    document.querySelector('nav ul li:nth-child(5) a').dataset.translate = 'hire';
    document.querySelector('.name').dataset.translate = 'name';
    document.querySelector('.title').dataset.translate = 'title';
    document.querySelector('#about h2').dataset.translate = 'about_me_section_title';
    document.querySelector('#about p').dataset.translate = 'about_me_text';
    document.querySelector('#certificates h2').dataset.translate = 'certificates_section_title';
    document.querySelector('#certificates p').dataset.translate = 'certificates_text';
    document.querySelector('#projects h2').dataset.translate = 'projects_section_title';
    document.querySelector('#projects p').dataset.translate = 'projects_section_text';
    document.querySelector('#hire h2').dataset.translate = 'hire_me_section_title';
    document.querySelector('#hire p').dataset.translate = 'hire_me_text';

    changeLanguage(currentLanguage); 
});