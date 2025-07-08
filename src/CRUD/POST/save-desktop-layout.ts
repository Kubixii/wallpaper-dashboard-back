import { defineEndpoint } from "../../config/endpoints";
import fs from "fs";

defineEndpoint({
  path: "/save-desktop-layout",
  method: "post",
  callback: async (req, res) => {
    try {
      const desktopConfig = {
        desktopInstancesAmount: 0,
        desktopInstances: [req.body],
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
