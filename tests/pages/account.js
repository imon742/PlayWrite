import AccountObjects from "../locators/accountObjects";

export default class Account {
    constructor(page) {
        this.page = page;
        this.locator = new AccountObjects(page);
    }

    async clickAccountIcon() {
        await this.locator.accountIcon.click();
    }

    async hoverAccountIcon() {
        await this.locator.accountIcon.hover();
    }

    async clickCreateAccountLink() {
        await this.locator.createAccountLink.click();
    }

    async enterEmail(email) {
        await this.locator.emailInput.fill(email);
    }

    async enterFullName(fullName) {
        await this.locator.fullNameInput.fill(fullName);
    }

    async enterPassword(password) {
        await this.locator.passwordInput.fill(password);
    }

    async clickSignUpButton() {
        await this.locator.signUpButton.click();
    }

    async clickSignInButton() {  // Fixed: Capital I for consistency
        await this.locator.signInButton.click();  // Updated locator reference
    }   

    async clickLogoutButton() {  // Fixed: Capital L for consistency
        await this.locator.logoutButton.click();
    }
}