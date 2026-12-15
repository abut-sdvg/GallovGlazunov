
// OPEN MODAL

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}


// CLOSE MODAL

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}


// CLOSE MODAL WHEN CLICKING OUTSIDE

document.querySelectorAll('.modal').forEach(modal => {

    modal.addEventListener('click', function(event) {

        if (event.target === modal) {
            modal.classList.remove('active');
        }

    });

});


// SWITCH BETWEEN LOGIN AND REGISTER

function switchAuth(type) {

    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const title = document.getElementById('authTitle');
    const tabs = document.querySelectorAll('.auth-tab');

    document.getElementById('authMessage').textContent = '';

    if (type === 'login') {

        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');

        title.textContent = 'Вход';

        tabs[0].classList.add('active');
        tabs[1].classList.remove('active');

    } else {

        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');

        title.textContent = 'Регистрация';

        tabs[0].classList.remove('active');
        tabs[1].classList.add('active');

    }

}


// DEMONSTRATION FORM SUBMISSION

function demoSubmit(event, type) {

    event.preventDefault();

    if (type === 'register') {

        const password = document.querySelector(
            '#registerForm input[type="password"]'
        );

        const passwords = document.querySelectorAll(
            '#registerForm input[type="password"]'
        );

        if (passwords[0].value !== passwords[1].value) {
            document.getElementById('authMessage').textContent =
                'Пароли не совпадают!';
            return;
        }

    }

    if (type === 'booking') {

        const message = event.target.querySelector('.form-message');

        if (!validateBookingDate()) {
            return;
        }

        message.textContent =
            'Спасибо! Ваша заявка подготовлена.';

        event.target.reset();

        setMinimumBookingDate();

    } else {

        document.getElementById('authMessage').textContent =
            type === 'login'
            ? 'Демонстрационный вход выполнен!'
            : 'Демонстрационная регистрация завершена!';

        event.target.reset();

    }

}


// CLOSE MODAL WITH ESCAPE KEY

document.addEventListener('keydown', function(event) {

    if (event.key === 'Escape') {

        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });

    }

});

// SET MINIMUM BOOKING DATE TO TODAY

function setMinimumBookingDate() {

    const dateInput = document.getElementById('bookingDate');

    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    const today = `${year}-${month}-${day}`;

    dateInput.min = today;
}

setMinimumBookingDate();


// CHECK BOOKING DATE AND TIME

function validateBookingDate() {

    const dateInput = document.getElementById('bookingDate');
    const timeInput = document.getElementById('bookingTime');

    const selectedDate = dateInput.value;
    const selectedTime = timeInput.value;

    if (!selectedDate || !selectedTime) {
        return false;
    }

    // Create selected date and time

    const bookingDateTime = new Date(
        `${selectedDate}T${selectedTime}:00`
    );

    const currentDateTime = new Date();

    // Check whether booking is in the future

    if (bookingDateTime <= currentDateTime) {

        alert('Нельзя записаться на прошедшее время!');

        return false;
    }

    return true;
}


// UPDATE BOOKING SUBMISSION

const bookingForm = document.querySelector(
    '#bookingModal form'
);

bookingForm.addEventListener('submit', function(event) {

    if (!validateBookingDate()) {

        event.preventDefault();

        return;
    }

});
