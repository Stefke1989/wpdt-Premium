const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';
const LOGIN_URL = `${BASE_URL}/wp-login.php`;

export async function goToLoginPage(page) {
    await page.goto(LOGIN_URL);
}

export async function loginToPro(page, username, password) {
    const usernameTextbox = page.getByLabel('Username or Email Address');
    const passwordTextbox = page.getByLabel('Password', { exact: true });
    const loginButton = page.getByRole('button', { name: 'Log In' });

    await usernameTextbox.fill(username);
    await passwordTextbox.fill(password);
    await loginButton.click();

}
