import { onWillRender, useEffect, useState } from "@odoo/owl";
import { _t } from "@web/core/l10n/translation";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";
import { NavBar } from "@web/webclient/navbar/navbar";

const systrayRegistry = registry.category("systray");

export class HomeMenuNavBar extends NavBar {
    setup() {
        super.setup();
        this.ui = useState(useService("ui"));
        this.homeMenu = useState(useService("home_menu"));
        this.systrayState = useState({ isBackendOnly: false });
        this.renderedHomeMenu = false;
        onWillRender(() => {
            this.renderedHomeMenu = this.homeMenu.hasHomeMenu;
        });
        useEffect(
            (hasHomeMenu) => {
                this.systrayState.isBackendOnly = hasHomeMenu;
                if (!hasHomeMenu) {
                    this.adapt();
                }
            },
            () => [this.renderedHomeMenu, this.systrayState.isBackendOnly]
        );
    }

    get menuToggleTitle() {
        return this.homeMenu.hasHomeMenu ? _t("Previous view") : _t("Home menu");
    }

    get hasBackendSystray() {
        return this.homeMenu.hasHomeMenu || this.systrayState.isBackendOnly;
    }

    get systrayItems() {
        if (!this.hasBackendSystray) {
            return super.systrayItems;
        }
        return systrayRegistry
            .getEntries()
            .map(([key, value]) => ({ key, ...value }))
            .filter((item) => !item.isDisplayed || item.isDisplayed(this.env))
            .reverse();
    }

    get shouldDisplayWebsiteSystray() {
        return !this.hasBackendSystray && super.shouldDisplayWebsiteSystray;
    }

    onMenuToggleClick() {
        if (this.ui.isSmall && !this.homeMenu.hasHomeMenu) {
            return this._openAppMenuSidebar();
        }
        this.homeMenu.toggle();
    }

    onAllAppsBtnClick() {
        if (this.isScopedApp) {
            return super.onAllAppsBtnClick();
        }
        this.homeMenu.open();
        this._closeAppMenuSidebar();
    }

    async _onMenuClicked(menu) {
        await this.onNavBarDropdownItemSelection(menu);
        this._closeAppMenuSidebar();
    }
}
