import { Component } from "@odoo/owl";
import { useBus, useService } from "@web/core/utils/hooks";
import { computeAppsAndMenuItems } from "@web/webclient/menus/menu_helpers";

export class HomeMenu extends Component {
    static template = "orbitalic_enterprise_colors.HomeMenu";
    static props = {};

    setup() {
        this.menuService = useService("menu");
        useBus(this.env.bus, "MENUS:APP-CHANGED", () => this.render());
    }

    get apps() {
        return computeAppsAndMenuItems(this.menuService.getMenuAsTree("root")).apps;
    }

    onAppClick(app) {
        return this.menuService.selectMenu(app.id);
    }
}
