import { CELL_BASE_HEIGHT, CELL_BASE_WIDTH } from "./init-desktop-config";
import {
  CELL_SIZE_MULTIPLIER,
  DESKTOP_INSTANCES,
} from "../../config/runtime-vars";

import { defineEndpoint } from "../../config/endpoints";
import fs from "fs";

defineEndpoint({
  type: "default",
  path: "/save-desktop-layout",
  method: "post",
  callback: async (req, res) => {
    console.log("DESKTOP INSTANCES", DESKTOP_INSTANCES);

    try {
      const desktopConfig = {
        desktopInstancesAmount: DESKTOP_INSTANCES,
        desktopIcons: req.body,
        cellBaseWidth: CELL_BASE_WIDTH,
        cellBaseHeight: CELL_BASE_HEIGHT,
        cellSizeMultiplier: CELL_SIZE_MULTIPLIER,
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
