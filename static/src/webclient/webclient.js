import { useEffect, useState } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { WebClient } from "@web/webclient/webclient";
import { HomeMenu } from "./home_menu/home_menu";
import { HomeMenuNavBar } from "./navbar/navbar";

export class HomeMenuWebClient extends WebClient {
    static template = "orbitalic_enterprise_colors.WebClient";
    static components = { ...WebClient.components, HomeMenu, NavBar: HomeMenuNavBar };

    setup() {
        super.setup();
        this.pwa = useService("pwa");
        this.homeMenu = useState(useService("home_menu"));
        useEffect(
            (hasHomeMenu) => {
                document.body.classList.toggle("o_home_menu_background", hasHomeMenu);
            },
            () => [this.homeMenu.hasHomeMenu]
        );
    }

    _loadDefaultApp() {
        if (this.pwa.isScopedApp) {
            return super._loadDefaultApp();
        }
        this.homeMenu.open();
    }
}
