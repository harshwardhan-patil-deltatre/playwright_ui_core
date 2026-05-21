import { Page } from "@playwright/test";

export class HomePage {
    readonly page: Page;
    private readonly logoByAltText = "Olympic Channel";

    constructor(page: Page) {
        this.page = page;
    }

    homepageLogoLocator() {
        return this.page.getByAltText(this.logoByAltText);
    }

    async waitForLoad() {
        await this.page.waitForLoadState("domcontentloaded");
    }
}