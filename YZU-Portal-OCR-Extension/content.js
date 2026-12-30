let defaults = { sid: '', psw: '', autologin: false, timeout: 1000, lang: 'TW' };

// The page adds its language click handlers a little after loading,
// so keep clicking until the language changes (5 seconds at most).
function selectLanguage(lang, done, tries = 50) {
    const link = document.getElementById(lang === 'EN' ? 'lnkEN' : 'lnkTW');
    const selected = () => !link || link.classList.contains('lnkLangShow');

    if (!selected()) link.click();
    if (selected() || tries === 0) return done();
    setTimeout(() => selectLanguage(lang, done, tries - 1), 100);
}

// The page's reCAPTCHA puts its token in #hidToken a second or more after loading.
// A login sent before that has no token, so wait for it (15 seconds at most).
function whenTokenReady(done, tries = 150) {
    const token = document.getElementById('hidToken');

    if (!token || token.value) return done();
    if (tries > 0) setTimeout(() => whenTokenReady(done, tries - 1), 100);
}

// The login page reloads after a failed login. Stop after a few tries in a row,
// so that a wrong password is not sent forever.
const MAX_TRIES = 3;

function submitLogin() {
    const tries = Number(sessionStorage.getItem('autoLoginTries'));
    if (tries >= MAX_TRIES) return;

    sessionStorage.setItem('autoLoginTries', tries + 1);
    document.querySelector('#ibnSubmit').click();
}

chrome.storage.sync.get(defaults, settings => {
    // This script also runs on yzu.edu.tw pages that have no login form.
    // Reaching one of them means the next login starts counting from zero.
    if (!document.getElementById('Txt_UserID')) {
        sessionStorage.removeItem('autoLoginTries');
        return;
    }

    document.getElementById('Txt_UserID').value = settings.sid;
    document.getElementById('Txt_Password').value = settings.psw;

    selectLanguage(settings.lang, () => {
        if (settings.autologin) {
            setTimeout(() => whenTokenReady(submitLogin), settings.timeout);
        }
    });
})