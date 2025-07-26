import { defineEndpoint } from "../../config/endpoints";
import { readJSONFile } from "../../utils/read-file";

defineEndpoint({
  type: "default",
  method: "get",
  path: "/get-available-items",
  callback: async (req, res) => {
    try {
      const availableItems = await readJSONFile(
        "./DASHBOARD_CONFIG/available-icons.json"
      );

      res.send(
        JSON.stringify({
          code: 200,
          message: "Got avaliable items",
          data: availableItems,
        })
      );
    } catch (err) {
      res.status(500);
      res.send(JSON.stringify({ code: res.statusCode, message: err }));
    }
  },
});
