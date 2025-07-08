import { defineEndpoint } from "../../config/endpoints";
import fs from "fs";
import { readJSONFile } from "../../utils/read-file";

defineEndpoint({
  path: "/desktop-instances",
  method: "get",
  callback: async (req, res) => {
    try {
      const desktopData = await readJSONFile(
        "./DASHBOARD_CONFIG/dashboard-config.json"
      );

      res.send(
        JSON.stringify({
          code: 200,
          message: "Got desktop instances",
          data: desktopData,
        })
      );
    } catch (err) {
      console.log(err);

      res.send(JSON.stringify({ code: 500, message: err.code }));
    }
  },
});
