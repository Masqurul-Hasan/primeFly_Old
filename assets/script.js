document.addEventListener('DOMContentLoaded', function () {
    const phoneNumber = typeof PHONE_NUMBER !== 'undefined' && PHONE_NUMBER
        ? PHONE_NUMBER
        : '+18335675798';

    // Update all tel links
    document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
        link.setAttribute('href', `tel:${phoneNumber}`);
    });

    // Track call button click
    document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
        link.addEventListener('click', function () {

            window.dataLayer = window.dataLayer || [];

            window.dataLayer.push({
                event: 'call_button_click'
            });

        });
    });

    const form = document.getElementById('leadForm');
    const messageBox = document.getElementById('formMessage');
    const tiltCards = document.querySelectorAll('.tilt-card');
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    const bottomClickCall = document.getElementById('bottomClickCall');
    const afterFormSection = document.getElementById('afterFormCallout');

    tiltCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            if (window.innerWidth <= 991) return;

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateX = ((y / rect.height) - 0.5) * -6;
            const rotateY = ((x / rect.width) - 0.5) * 6;

            card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', function () {
            const isOpen = mainNav.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        mainNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 991) {
                    mainNav.classList.remove('is-open');
                    navToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    function handleBottomCallBar() {
        if (!bottomClickCall || !afterFormSection) return;

        if (window.scrollY > 20) {
            bottomClickCall.classList.add('is-visible');
        } else {
            bottomClickCall.classList.remove('is-visible');
        }

        const sectionRect = afterFormSection.getBoundingClientRect();
        const barHeight = bottomClickCall.offsetHeight;
        const anchorPoint = window.innerHeight - barHeight;

        if (sectionRect.bottom <= anchorPoint) {
            bottomClickCall.classList.add('is-anchored');
        } else {
            bottomClickCall.classList.remove('is-anchored');
        }
    }

    window.addEventListener('scroll', handleBottomCallBar);
    window.addEventListener('resize', handleBottomCallBar);
    handleBottomCallBar();

    if (!form || !messageBox) return;

    const emailField = form.querySelector('[name="email"]');
    const phoneField = form.querySelector('[name="phone"]');

    function isValidEmail(email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return emailPattern.test(email);
    }

    function normalizeUSPhone(phone) {
        let digits = phone.replace(/\D/g, '');

        if (digits.length === 11 && digits.startsWith('1')) {
            digits = digits.slice(1);
        }

        return digits;
    }

    function isValidUSPhone(phone) {
        const normalized = normalizeUSPhone(phone);
        return normalized.length === 10;
    }

    function formatUSPhoneInput(value) {
        let digits = value.replace(/\D/g, '');

        if (digits.length > 11) {
            digits = digits.slice(0, 11);
        }

        if (digits.length === 0) return '';

        if (digits.length > 10 && digits.startsWith('1')) {
            digits = digits.slice(1);
        }

        if (digits.length > 10) {
            digits = digits.slice(0, 10);
        }

        if (digits.length <= 3) return `(${digits}`;
        if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
        return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    }

    if (phoneField) {
        phoneField.addEventListener('input', function () {
            this.value = formatUSPhoneInput(this.value);
        });

        phoneField.addEventListener('blur', function () {
            const normalized = normalizeUSPhone(this.value);
            if (normalized.length === 10) {
                this.value = formatUSPhoneInput(normalized);
            }
        });
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        messageBox.textContent = '';
        messageBox.className = 'form-message';

        const tripType = form.querySelector('[name="trip_type"]');
        const firstName = form.querySelector('[name="first_name"]');
        const lastName = form.querySelector('[name="last_name"]');
        const email = form.querySelector('[name="email"]');
        const phone = form.querySelector('[name="phone"]');

        if (!tripType || !tripType.value.trim()) {
            messageBox.textContent = 'Please select your trip type.';
            messageBox.classList.add('error');
            tripType?.focus();
            return;
        }

        if (!firstName || !firstName.value.trim()) {
            messageBox.textContent = 'Please enter your first name.';
            messageBox.classList.add('error');
            firstName?.focus();
            return;
        }

        if (!lastName || !lastName.value.trim()) {
            messageBox.textContent = 'Please enter your last name.';
            messageBox.classList.add('error');
            lastName?.focus();
            return;
        }

        if (!email || !email.value.trim()) {
            messageBox.textContent = 'Please enter your email address.';
            messageBox.classList.add('error');
            email?.focus();
            return;
        }

        if (!isValidEmail(email.value.trim())) {
            messageBox.textContent = 'Please enter a valid email address.';
            messageBox.classList.add('error');
            email?.focus();
            return;
        }

        if (!phone || !phone.value.trim()) {
            messageBox.textContent = 'Please enter your phone number.';
            messageBox.classList.add('error');
            phone?.focus();
            return;
        }

        if (!isValidUSPhone(phone.value.trim())) {
            messageBox.textContent = 'Please enter a valid US phone number.';
            messageBox.classList.add('error');
            phone?.focus();
            return;
        }

        messageBox.textContent = 'Form submitted successfully. Opening call now...';
        messageBox.classList.add('success');

        setTimeout(() => {
            window.location.href = `tel:${phoneNumber}`;
        }, 500);

        form.reset();
    });
});