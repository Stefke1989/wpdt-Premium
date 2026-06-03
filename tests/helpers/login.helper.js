export async function goToLoginPage(page) {
    await page.goto('http://localhost:8080/wp-login.php');
}

export async function loginToPro(page, username, password) {
    const usernameTextbox = page.getByLabel('Username or Email Address');
    const passwordTextbox = page.getByLabel('Password', { exact: true });
    const loginButton = page.getByRole('button', { name: 'Log In' });

    await usernameTextbox.fill(username);
    await passwordTextbox.fill(password);
    await loginButton.click();

}
