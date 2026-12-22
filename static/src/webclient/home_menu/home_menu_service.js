import { reactive } from "@odoo/owl";
import { router } from "@web/core/browser/router";
import { registry } from "@web/core/registry";

export const homeMenuService = {
    dependencies: ["action", "title"],
    start(env, { action, title }) {
        let backgroundRoute = null;
        let backgroundTitle = null;

        function setVisibility(isVisible) {
            homeMenu.hasHomeMenu = isVisible;
            env.bus.trigger("HOME-MENU:TOGGLED");
        }

        const homeMenu = reactive({
            hasHomeMenu: false,
            hasBackgroundAction: false,
            open() {
                if (homeMenu.hasHomeMenu) {
                    return;
                }
                const controller = action.currentController;
                homeMenu.hasBackgroundAction = Boolean(controller);
                backgroundRoute = router.current.actionStack ? router.current : controller?.state;
                backgroundTitle = title.getParts().action;
                router.pushState({}, { replace: true, sync: true });
                title.setParts({ action: null });
                setVisibility(true);
            },
            close() {
                if (!homeMenu.hasHomeMenu || !homeMenu.hasBackgroundAction) {
                    return;
                }
                router.pushState(backgroundRoute || {}, { replace: true, sync: true });
                title.setParts({ action: title.getParts().action || backgroundTitle });
                setVisibility(false);
            },
            toggle() {
                return homeMenu.hasHomeMenu ? homeMenu.close() : homeMenu.open();
            },
        });

        env.bus.addEventListener("ACTION_MANAGER:UI-UPDATED", ({ detail: mode }) => {
            if (mode !== "new" && homeMenu.hasHomeMenu) {
                setVisibility(false);
            }
        });

        return homeMenu;
    },
};

registry.category("services").add("home_menu", homeMenuService);
