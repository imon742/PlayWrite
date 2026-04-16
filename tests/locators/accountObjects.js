export default class AccountObjects {
    constructor(page) {
       this.page = page;
        this.accountIcon = this.page.locator("//a[contains(@href, '/account/login')]").first();  // Add .first() to select the first match
        this.createAccountLink = this.page.locator("//a[contains(text(), 'Create')]");  // Updated to use contains for flexibility
        this.fullNameInput = this.page.locator("//input[@id='field-full_name']");
        this.emailInput = this.page.locator("//input[@id='field-email']");
        this.passwordInput = this.page.locator("//input[@id='field-password']");
        this.signUpButton = this.page.locator("//button[normalize-space()='Sign Up']");
        this.signInButton = this.page.locator("//button[normalize-space()='Sign In']");  // Fixed: Capital I
        this.logoutButton = this.page.locator("//button[contains(text(), 'Logout')]");  // Assuming it's a button with 'Logout'
    }
}