import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // ── Header ────────────────────────────────────────────────────────────────
  readonly logo: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly cartIcon: Locator;
  readonly cartCount: Locator;
  readonly wishlistIcon: Locator;
  readonly accountIcon: Locator;
  readonly languageSwitcher: Locator;
  readonly currencySwitcher: Locator;

  // ── Navigation ────────────────────────────────────────────────────────────
  readonly mainNav: Locator;
  readonly navLiving: Locator;
  readonly navBedroom: Locator;
  readonly navDining: Locator;
  readonly navOutdoor: Locator;
  readonly navDecor: Locator;
  readonly navLighting: Locator;
  readonly navKitchen: Locator;
  readonly navSale: Locator;

  // ── Hero / Banner ─────────────────────────────────────────────────────────
  readonly heroBanner: Locator;
  readonly heroBannerSlider: Locator;
  readonly heroBannerNextBtn: Locator;
  readonly heroBannerPrevBtn: Locator;
  readonly heroBannerShopNowBtn: Locator;

  // ── Featured Categories ───────────────────────────────────────────────────
  readonly featuredCategoriesSection: Locator;
  readonly categoryCards: Locator;

  // ── Promotional Banners ───────────────────────────────────────────────────
  readonly promoBanners: Locator;
  readonly promoShopNowLinks: Locator;

  // ── Featured / New Arrivals Products ─────────────────────────────────────
  readonly newArrivalsSection: Locator;
  readonly productCards: Locator;
  readonly productCardTitles: Locator;
  readonly productCardPrices: Locator;
  readonly addToCartButtons: Locator;
  readonly addToWishlistButtons: Locator;

  // ── Newsletter ────────────────────────────────────────────────────────────
  readonly newsletterSection: Locator;
  readonly newsletterEmailInput: Locator;
  readonly newsletterSubscribeBtn: Locator;

  // ── Footer ────────────────────────────────────────────────────────────────
  readonly footer: Locator;
  readonly footerLogo: Locator;
  readonly footerLinks: Locator;
  readonly footerSocialLinks: Locator;
  readonly footerFacebookLink: Locator;
  readonly footerInstagramLink: Locator;
  readonly footerContactInfo: Locator;
  readonly footerCopyright: Locator;

  // ── Cookie / Consent Banner ───────────────────────────────────────────────
  readonly cookieBanner: Locator;
  readonly cookieAcceptBtn: Locator;

  constructor(page: Page) {
    super(page);

    // ── Header ────────────────────────────────────────────────────────────
    this.logo = page.locator('.logo, a.logo, [class*="logo"] img, header .logo-img');
    this.searchInput = page.locator(
      'input#search, input[name="q"], input[placeholder*="Search"], .search-input input'
    );
    this.searchButton = page.locator(
      'button.search-button, [class*="search"] button[type="submit"], .action.search'
    );
    this.cartIcon = page.locator(
      'a.minicart-wrapper, a[href*="checkout/cart"], .cart-icon, [class*="cart-icon"]'
    );
    this.cartCount = page.locator(
      '.counter.qty .counter-number, .cart-qty, span[data-bind*="cartQty"]'
    );
    this.wishlistIcon = page.locator(
      'a[href*="wishlist"], .wishlist-icon, [class*="wishlist-link"]'
    );
    this.accountIcon = page.locator(
      '.customer-menu, a[href*="customer/account"], [class*="account-link"]'
    );
    this.languageSwitcher = page.locator(
      '[class*="lang-switcher"], .store-switcher, [id*="language"]'
    );
    this.currencySwitcher = page.locator(
      '[class*="currency-switcher"], .currency-switcher, [id*="currency"]'
    );

    // ── Navigation ────────────────────────────────────────────────────────
    this.mainNav = page.locator('nav.navigation, .nav-sections, #nav, [class*="main-nav"]');
    this.navLiving = page.locator('nav a:has-text("Living"), .nav-link:has-text("Living Room")');
    this.navBedroom = page.locator('nav a:has-text("Bedroom"), .nav-link:has-text("Bedroom")');
    this.navDining = page.locator('nav a:has-text("Dining"), .nav-link:has-text("Dining")');
    this.navOutdoor = page.locator('nav a:has-text("Outdoor"), .nav-link:has-text("Outdoor")');
    this.navDecor = page.locator('nav a:has-text("Decor"), .nav-link:has-text("Décor")');
    this.navLighting = page.locator(
      'nav a:has-text("Lighting"), .nav-link:has-text("Lighting")'
    );
    this.navKitchen = page.locator(
      'nav a:has-text("Kitchen"), .nav-link:has-text("Kitchen & Dining")'
    );
    this.navSale = page.locator('nav a:has-text("Sale"), .nav-link:has-text("Sale")');

    // ── Hero / Banner ─────────────────────────────────────────────────────
    this.heroBanner = page.locator(
      '.hero-banner, .homepage-hero, [class*="hero-section"], .slider-wrapper'
    );
    this.heroBannerSlider = page.locator(
      '.slick-slider, .swiper-container, [class*="banner-slider"]'
    );
    this.heroBannerNextBtn = page.locator(
      '.slick-next, .swiper-button-next, [aria-label="Next slide"]'
    );
    this.heroBannerPrevBtn = page.locator(
      '.slick-prev, .swiper-button-prev, [aria-label="Previous slide"]'
    );
    this.heroBannerShopNowBtn = page.locator(
      '.hero-banner a:has-text("Shop Now"), .hero-cta, [class*="hero"] a:has-text("Shop")'
    );

    // ── Featured Categories ───────────────────────────────────────────────
    this.featuredCategoriesSection = page.locator(
      '[class*="featured-categories"], .category-grid, .shop-by-category'
    );
    this.categoryCards = page.locator(
      '[class*="category-item"], .category-card, [class*="cat-card"]'
    );

    // ── Promotional Banners ───────────────────────────────────────────────
    this.promoBanners = page.locator(
      '[class*="promo-banner"], .promotional-banner, [class*="banner-section"]'
    );
    this.promoShopNowLinks = page.locator(
      '[class*="promo"] a:has-text("Shop"), [class*="banner"] a:has-text("Shop Now")'
    );

    // ── Featured / New Arrivals Products ─────────────────────────────────
    this.newArrivalsSection = page.locator(
      '[class*="new-arrivals"], .featured-products, [class*="product-section"]'
    );
    this.productCards = page.locator(
      '.product-item, .product-card, [class*="product-item-info"]'
    );
    this.productCardTitles = page.locator(
      '.product-item-name a, .product-card-title, [class*="product-name"]'
    );
    this.productCardPrices = page.locator(
      '.price-box .price, .product-price, [class*="product-price"]'
    );
    this.addToCartButtons = page.locator(
      'button[title="Add to Cart"], .tocart, .add-to-cart-button'
    );
    this.addToWishlistButtons = page.locator(
      'a[data-action="add-to-wishlist"], .towishlist, [class*="wishlist-btn"]'
    );

    // ── Newsletter ────────────────────────────────────────────────────────
    this.newsletterSection = page.locator(
      '.newsletter, [class*="newsletter-section"], #newsletter'
    );
    this.newsletterEmailInput = page.locator(
      '#newsletter, input[name="email"][type="email"], .newsletter input[type="email"]'
    );
    this.newsletterSubscribeBtn = page.locator(
      '.newsletter button, button:has-text("Subscribe"), [class*="newsletter"] button[type="submit"]'
    );

    // ── Footer ────────────────────────────────────────────────────────────
    this.footer = page.locator('footer, .footer-container, #footer');
    this.footerLogo = page.locator('footer .logo, footer img[alt*="2XL"], .footer-logo');
    this.footerLinks = page.locator('footer ul li a, .footer-links a');
    this.footerSocialLinks = page.locator('footer .social-links a, [class*="social-icon"]');
    this.footerFacebookLink = page.locator(
      'footer a[href*="facebook"], footer a[title*="Facebook"]'
    );
    this.footerInstagramLink = page.locator(
      'footer a[href*="instagram"], footer a[title*="Instagram"]'
    );
    this.footerContactInfo = page.locator('.footer-contact, footer [class*="contact"]');
    this.footerCopyright = page.locator('.footer-copyright, footer .copyright, footer small');

    // ── Cookie / Consent Banner ───────────────────────────────────────────
    this.cookieBanner = page.locator('.cookie-notice, #cookie-banner, [class*="cookie-consent"]');
    this.cookieAcceptBtn = page.locator(
      '.cookie-notice button, #btn-cookie-allow, button:has-text("Accept")'
    );
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  async goto(): Promise<void> {
    await this.navigate('/');
    await this.page.waitForLoadState('networkidle');
  }

  async dismissCookieBanner(): Promise<void> {
    try {
      await this.cookieBanner.waitFor({ state: 'visible', timeout: 5000 });
      await this.cookieAcceptBtn.click();
      await this.cookieBanner.waitFor({ state: 'hidden', timeout: 5000 });
    } catch {
      // Cookie banner may not appear; proceed silently
    }
  }

  async searchFor(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchButton.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickLogo(): Promise<void> {
    await this.logo.first().click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async openCart(): Promise<void> {
    await this.cartIcon.click();
  }

  async openWishlist(): Promise<void> {
    await this.wishlistIcon.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async openAccount(): Promise<void> {
    await this.accountIcon.click();
  }

  async hoverNavItem(navItem: Locator): Promise<void> {
    await navItem.hover();
  }

  async clickNavItem(navItem: Locator): Promise<void> {
    await navItem.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickHeroBannerShopNow(): Promise<void> {
    await this.heroBannerShopNowBtn.first().click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickNextBannerSlide(): Promise<void> {
    await this.heroBannerNextBtn.click();
  }

  async clickPrevBannerSlide(): Promise<void> {
    await this.heroBannerPrevBtn.click();
  }

  async clickCategoryCard(index: number = 0): Promise<void> {
    await this.categoryCards.nth(index).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async subscribeNewsletter(email: string): Promise<void> {
    await this.newsletterEmailInput.fill(email);
    await this.newsletterSubscribeBtn.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async addFirstProductToCart(): Promise<void> {
    await this.addToCartButtons.first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async addFirstProductToWishlist(): Promise<void> {
    await this.addToWishlistButtons.first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async getProductCardCount(): Promise<number> {
    return this.productCards.count();
  }

  async getCategoryCardCount(): Promise<number> {
    return this.categoryCards.count();
  }

  async getCartItemCount(): Promise<string> {
    return (await this.cartCount.textContent()) ?? '0';
  }

  // ── Assertions ────────────────────────────────────────────────────────────

  async verifyLogoVisible(): Promise<void> {
    await expect(this.logo.first()).toBeVisible();
  }

  async verifySearchBarVisible(): Promise<void> {
    await expect(this.searchInput).toBeVisible();
  }

  async verifyMainNavVisible(): Promise<void> {
    await expect(this.mainNav).toBeVisible();
  }

  async verifyHeroBannerVisible(): Promise<void> {
    await expect(this.heroBanner.first()).toBeVisible();
  }

  async verifyFooterVisible(): Promise<void> {
    await this.scrollToBottom();
    await expect(this.footer).toBeVisible();
  }

  async verifyNewsletterSectionVisible(): Promise<void> {
    await this.scrollToBottom();
    await expect(this.newsletterSection).toBeVisible();
  }

  async verifyPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle(/2XL/i);
  }

  async verifyUrl(): Promise<void> {
    await expect(this.page).toHaveURL(/2xlhome\.com\/ae-en/);
  }
}
