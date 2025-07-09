import { ICONS_PER_DESKTOP_INSTANCE } from "../GET/init-desktop-config";
import { defineEndpoint } from "../../config/endpoints";
import fs from "fs";

defineEndpoint({
  path: "/save-desktop-layout",
  method: "post",
  callback: async (req, res) => {
    try {
      const desktopConfig = {
        desktopInstancesAmount: req.body.length / ICONS_PER_DESKTOP_INSTANCE,
        desktopIcons: req.body,
      };

      await fs.writeFile(
        "./DASHBOARD_CONFIG/dashboard-config.json",
        JSON.stringify(desktopConfig),
        () => {}
      );

      res.send();
    } catch (err) {
      console.log(err);
    }
  },
});
