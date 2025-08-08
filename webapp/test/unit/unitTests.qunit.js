/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"comtco/zess_flp_plugin_aibot/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
