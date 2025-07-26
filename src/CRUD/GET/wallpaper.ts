import { defineEndpoint } from "../../config/endpoints";
import fs from "fs";

const WALLPAPERS_DIR = "./assets/wallpapers";

const PUBLIC_ASSETS_PATH = "/static/wallpapers/";

defineEndpoint({
  type: "default",
  path: "/wallpaper",
  method: "get",
  callback: (req, res) => {
    try {
      const wallpapers = fs.readdirSync(WALLPAPERS_DIR).map((filename) => {
        return filename;
      });

      const wallpaper =
        wallpapers[Math.floor(Math.random() * wallpapers.length)];

      const wallpaperPath = `${PUBLIC_ASSETS_PATH}${wallpaper}`;

      res.status(200);
      res.send({ code: res.statusCode, data: { wallpaperPath } });
    } catch (err) {
      res.status(500);
      res.send({ code: res.statusCode, data: err });
    }
  },
});
