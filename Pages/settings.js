document.addEventListener('DOMContentLoaded', function() {
    // Handle account form submission
    const accountForm = document.getElementById('account-form');
    accountForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Here you can add your logic to save the changes, e.g., send to server
        console.log('Account Settings Updated:', { username, email, password });
        alert('Account settings updated successfully!');
    });

    // Handle notification form submission
    const notificationForm = document.getElementById('notification-form');
    notificationForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission
        const emailNotifications = document.getElementById('email-notifications').checked;
        const smsNotifications = document.getElementById('sms-notifications').checked;

        // Here you can add your logic to save the changes, e.g., send to server
        console.log('Notification Settings Updated:', { emailNotifications, smsNotifications });
        alert('Notification settings updated successfully!');
    });

    // Handle language form submission
    const languageForm = document.getElementById('language-form');
    languageForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission
        const selectedLanguage = document.getElementById('language-select').value;

        // Here you can add your logic to save the changes, e.g., send to server
        console.log('Language Preference Updated:', selectedLanguage);
        alert('Language preference updated successfully!');
    });
});