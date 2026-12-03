
const header = document.querySelector('.site-header');
const revealSections = document.querySelectorAll('.reveal');

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');



if (header) {

    function updateHeader() {
        header.classList.toggle('is-compact', window.scrollY > 24);
    }

    updateHeader();

    window.addEventListener('scroll', updateHeader, {
        passive: true
    });

}


if (menuToggle && navigation) {

    // Open or close the mobile menu
    function toggleMenu() {

        const isExpanded =
            menuToggle.getAttribute('aria-expanded') === 'true';

        menuToggle.setAttribute(
            'aria-expanded',
            String(!isExpanded)
        );

        menuToggle.setAttribute(
            'aria-label',
            isExpanded ? 'Open navigation menu' : 'Close navigation menu'
        );

        navigation.classList.toggle('is-open', !isExpanded);

    }


    function closeMenu() {

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');

        navigation.classList.remove('is-open');

    }


    menuToggle.addEventListener('click', toggleMenu);

    navigation.querySelectorAll('a').forEach(function(link) {

        link.addEventListener('click', closeMenu);

    });


    document.addEventListener('keydown', function(event) {

        if (
            event.key === 'Escape' &&
            menuToggle.getAttribute('aria-expanded') === 'true'
        ) {

            closeMenu();
            menuToggle.focus();

        }

    });


    window.addEventListener('resize', function() {

        if (window.innerWidth > 760) {
            closeMenu();
        }

    });

}


if ('IntersectionObserver' in window && revealSections.length > 0) {

    const observer = new IntersectionObserver(

        function(entries, currentObserver) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add('is-visible');

                    currentObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealSections.forEach(function(section) {

        observer.observe(section);

    });


    document.documentElement.classList.add('js-enabled');

} else {

    revealSections.forEach(function(section) {

        section.classList.add('is-visible');

    });

}
