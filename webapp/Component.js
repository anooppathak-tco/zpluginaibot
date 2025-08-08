/**
 * eslint-disable @sap/ui5-jsdocs/no-jsdoc
 */

sap.ui.define([
    "sap/ui/core/Component"
    ],
    function (Component) {
        return Component.extend("com.tco.zessflppluginaibot.Component", {

            /**
             * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
             * @public
             * @override
             */
            init: function () {
                // call the base component's init function
                
                var renderer = sap.ushell.Container.getRenderer("fiori2");
                renderer.addHeaderEndItem("sap.ushell.ui.shell.ShellHeadItem", {
                    id: "headerEnd1",
                    tooltip: "AI Bot",
                    icon: "sap-icon://ai"
                }, true, false);

            }
        });
    }
);