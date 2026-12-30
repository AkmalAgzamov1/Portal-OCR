// When the session has expired, the Portal shows an alert and goes to the login
// page only after OK is pressed. Skip that alert; every other one still appears.
// This runs in the page's own context, before the page's scripts, so the braces
// keep showAlert from becoming a global variable of the page.
{
    const showAlert = window.alert;

    window.alert = function (message) {
        if (String(message).includes('登入會期已過')) return;
        showAlert.call(window, message);
    };
}
