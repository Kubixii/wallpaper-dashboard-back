import { defineEndpoint } from "../../config/endpoints";
import fs from "fs";
import { generateUUID } from "../../utils/generateUUID";
import { readJSONFile } from "../../utils/read-file";

export const ICONS_PER_DESKTOP_INSTANCE = 612;

defineEndpoint({
  path: "/init-desktop-config",
  method: "get",
  callback: async (req, res) => {
    try {
      const configTemplate = await readJSONFile(
        "./DASHBOARD_CONFIG/dashboard-config.template.json"
      );

      const initDesktopConfig = {
        ...configTemplate,
      };

      initDesktopConfig.desktopInstancesAmount = 3;

      initDesktopConfig.desktopIcons = new Array(
        initDesktopConfig.desktopInstancesAmount * ICONS_PER_DESKTOP_INSTANCE
      )
        .fill({})
        .map((_, i) => ({
          id: generateUUID(),
          data: {
            icon: "",
            title: "",
          },
        }));

      await fs.writeFile(
        "./DASHBOARD_CONFIG/dashboard-config.json",
        JSON.stringify(initDesktopConfig),
        () => {}
      );

      res.send(
        JSON.stringify({
          code: 200,
          message: "Config initialized successfully",
        })
      );
    } catch (err) {
      console.log(err);

      res.send(JSON.stringify({ code: 500, message: err.code }));
    }
  },
});
