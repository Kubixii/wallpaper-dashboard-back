import {
  setCellSizeMultiplier,
  setDesktopInstancesAmount,
} from "../../config/runtime-vars";

import { defineEndpoint } from "../../config/endpoints";
import { readJSONFile } from "../../utils/read-file";

defineEndpoint({
  type: "default",
  path: "/desktop-instances",
  method: "get",
  callback: async (req, res) => {
    try {
      const desktopData = await readJSONFile(
        "./DASHBOARD_CONFIG/dashboard-config.json"
      );

      if (!desktopData.length === 0) throw "No configuration present";

      setDesktopInstancesAmount(desktopData.desktopInstancesAmount);
      setCellSizeMultiplier(desktopData.cellSizeMultiplier);

      res.send(
        JSON.stringify({
          code: 200,
          message: "Got desktop instances",
          data: desktopData,
        })
      );
    } catch (err) {
      res.status(500);
      res.send(JSON.stringify({ code: res.statusCode, message: err }));
    }
  },
});
