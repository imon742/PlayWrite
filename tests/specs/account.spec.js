import Account from "../pages/account";
import {test} from "@playwright/test";

test.describe("EverShop site Account Test Suite", () => {
   let account;
    test.beforeEach(async ({page}) => {
    account = new Account(page);
    await page.goto("https://demo.evershop.io/");
   });
   test("Successfully create a new account",  async({page}) => {
     await account.clickAccountIcon();
     await account.clickCreateAccountLink();
     await account.enterFullName("John Doe");
     await account.enterEmail("john.do1@yopmail.com");
     await account.enterPassword("Password123!");
     await account.clickSignUpButton();  // Fixed: Use sign-up button instead of link

    });

   test("Successfully logout from the account",  async({page}) => {
            await account.clickAccountIcon();
        await account.enterEmail("john.do1@yopmail.com");
        await account.enterPassword("Password123!");
        await account.clickSignInButton();  // Fixed: Capital I
    await page.goto("https://demo.evershop.io/account");  // Navigate to account page
    await account.clickLogoutButton();  // Logout directly after login

    });

    test("Successfully login to the account with valid credentials",  async({page}) => {
        await account.clickAccountIcon();
        await account.enterEmail("john.do1@yopmail.com");
        await account.enterPassword("Password123!");
        await account.clickSignInButton();  // Fixed: Capital I
    });
});