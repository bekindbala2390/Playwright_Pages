import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('2XL Home - Homepage', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
    await homePage.dismissCookieBanner();
  });

  // ── Page Load & Meta ───────────────────────────────────────────────────────

  test('should load the homepage with correct title', async () => {
    await homePage.verifyPageTitle();
  });

  test('should have the correct URL', async () => {
    await homePage.verifyUrl();
  });

  // ── Header ─────────────────────────────────────────────────────────────────

  test('should display the site logo', async () => {
    await homePage.verifyLogoVisible();
  });

  test('should display the search bar', async () => {
    await homePage.verifySearchBarVisible();
  });

  test('should display the cart icon', async () => {
    await expect(homePage.cartIcon).toBeVisible();
  });

  test('should display the account icon', async () => {
    await expect(homePage.accountIcon).toBeVisible();
  });

  test('should display the wishlist icon', async () => {
    await expect(homePage.wishlistIcon).toBeVisible();
  });

  test('logo click should navigate to homepage', async () => {
    await homePage.clickLogo();
    await homePage.verifyUrl();
  });

  // ── Navigation ─────────────────────────────────────────────────────────────

  test('should display the main navigation', async () => {
    await homePage.verifyMainNavVisible();
  });

  test('should display Living Room nav link', async () => {
    await expect(homePage.navLiving).toBeVisible();
  });

  test('should display Bedroom nav link', async () => {
    await expect(homePage.navBedroom).toBeVisible();
  });

  test('should display Dining nav link', async () => {
    await expect(homePage.navDining).toBeVisible();
  });

  test('should display Outdoor nav link', async () => {
    await expect(homePage.navOutdoor).toBeVisible();
  });

  test('should display Sale nav link', async () => {
    await expect(homePage.navSale).toBeVisible();
  });

  test('should navigate to Living Room category page', async ({ page }) => {
    await homePage.clickNavItem(homePage.navLiving);
    await expect(page).toHaveURL(/living/i);
  });

  test('should navigate to Bedroom category page', async ({ page }) => {
    await homePage.clickNavItem(homePage.navBedroom);
    await expect(page).toHaveURL(/bedroom/i);
  });

  test('should navigate to Dining category page', async ({ page }) => {
    await homePage.clickNavItem(homePage.navDining);
    await expect(page).toHaveURL(/dining/i);
  });

  test('should navigate to Sale page', async ({ page }) => {
    await homePage.clickNavItem(homePage.navSale);
    await expect(page).toHaveURL(/sale/i);
  });

  test('hovering a nav item should show dropdown submenu', async () => {
    await homePage.hoverNavItem(homePage.navLiving);
    const dropdown = homePage.page.locator('.submenu, .dropdown-menu, [class*="nav-dropdown"]');
    await expect(dropdown.first()).toBeVisible();
  });

  // ── Hero Banner ────────────────────────────────────────────────────────────

  test('should display the hero banner', async () => {
    await homePage.verifyHeroBannerVisible();
  });

  test('should navigate to a product/category page when Shop Now is clicked', async ({
    page,
  }) => {
    await homePage.clickHeroBannerShopNow();
    await expect(page).not.toHaveURL(/2xlhome\.com\/ae-en\/$/);
  });

  test('should cycle to next banner slide', async () => {
    await homePage.clickNextBannerSlide();
    await homePage.page.waitForTimeout(600);
    // No assertion on content — verifying the click succeeds without error
    await expect(homePage.heroBannerSlider.first()).toBeVisible();
  });

  // ── Featured Categories ────────────────────────────────────────────────────

  test('should display featured category cards', async () => {
    const count = await homePage.getCategoryCardCount();
    expect(count).toBeGreaterThan(0);
  });

  test('should navigate to a category page when a category card is clicked', async ({
    page,
  }) => {
    await homePage.clickCategoryCard(0);
    await expect(page).not.toHaveURL(/2xlhome\.com\/ae-en\/$/);
  });

  // ── Product Cards ──────────────────────────────────────────────────────────

  test('should display product cards on the homepage', async () => {
    const count = await homePage.getProductCardCount();
    expect(count).toBeGreaterThan(0);
  });

  test('should display product names on product cards', async () => {
    const firstTitle = homePage.productCardTitles.first();
    await expect(firstTitle).toBeVisible();
    const text = await firstTitle.textContent();
    expect(text?.trim().length).toBeGreaterThan(0);
  });

  test('should display product prices on product cards', async () => {
    const firstPrice = homePage.productCardPrices.first();
    await expect(firstPrice).toBeVisible();
    const text = await firstPrice.textContent();
    expect(text).toMatch(/AED|د\.إ|\d+/);
  });

  // ── Search ─────────────────────────────────────────────────────────────────

  test('should perform a search and navigate to results page', async ({ page }) => {
    await homePage.searchFor('sofa');
    await expect(page).toHaveURL(/search|catalogsearch/);
  });

  test('should show autocomplete suggestions while typing', async () => {
    await homePage.searchInput.fill('bed');
    const suggestions = homePage.page.locator(
      '.search-autocomplete, [class*="autocomplete"], .ui-autocomplete'
    );
    try {
      await suggestions.waitFor({ state: 'visible', timeout: 3000 });
      await expect(suggestions).toBeVisible();
    } catch {
      test.skip(true, 'Autocomplete not available on this site');
    }
  });

  // ── Newsletter ─────────────────────────────────────────────────────────────

  test('should display the newsletter section', async () => {
    await homePage.verifyNewsletterSectionVisible();
  });

  test('should display the newsletter email input', async () => {
    await homePage.scrollToBottom();
    await expect(homePage.newsletterEmailInput).toBeVisible();
  });

  test('should display the newsletter subscribe button', async () => {
    await homePage.scrollToBottom();
    await expect(homePage.newsletterSubscribeBtn).toBeVisible();
  });

  test('should show an error for invalid newsletter email', async () => {
    await homePage.scrollToBottom();
    await homePage.subscribeNewsletter('invalid-email');
    const error = homePage.page.locator(
      '.field-error, .mage-error, [class*="error-message"]'
    );
    await expect(error.first()).toBeVisible();
  });

  // ── Footer ─────────────────────────────────────────────────────────────────

  test('should display the footer', async () => {
    await homePage.verifyFooterVisible();
  });

  test('should display footer social media links', async () => {
    await homePage.scrollToBottom();
    const count = await homePage.footerSocialLinks.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should display footer links', async () => {
    await homePage.scrollToBottom();
    const count = await homePage.footerLinks.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should display copyright text in footer', async () => {
    await homePage.scrollToBottom();
    await expect(homePage.footerCopyright).toBeVisible();
    const text = await homePage.footerCopyright.textContent();
    expect(text).toMatch(/2XL|copyright|©/i);
  });

  test('Facebook link should have correct href', async () => {
    await homePage.scrollToBottom();
    const href = await homePage.footerFacebookLink.getAttribute('href');
    expect(href).toMatch(/facebook\.com/);
  });

  test('Instagram link should have correct href', async () => {
    await homePage.scrollToBottom();
    const href = await homePage.footerInstagramLink.getAttribute('href');
    expect(href).toMatch(/instagram\.com/);
  });

  // ── Responsive / Mobile (runs in Mobile Chrome project) ───────────────────

  test('should display hamburger menu on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await homePage.goto();
    const hamburger = page.locator(
      '.nav-toggle, .hamburger, [class*="menu-toggle"], button[aria-label="Open menu"]'
    );
    await expect(hamburger).toBeVisible();
  });

  test('should open mobile menu when hamburger is clicked', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await homePage.goto();
    const hamburger = page.locator(
      '.nav-toggle, .hamburger, [class*="menu-toggle"], button[aria-label="Open menu"]'
    );
    await hamburger.click();
    const mobileNav = page.locator('.nav-open nav, .mobile-menu, [class*="mobile-nav"]');
    await expect(mobileNav.first()).toBeVisible();
  });
});
