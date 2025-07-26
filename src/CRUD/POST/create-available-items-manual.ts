import { defineEndpoint, upload } from "../../config/endpoints";
import { generateUUID } from "../../utils/generateUUID";
import { readJSONFile } from "../../utils/read-file";
import fs from "fs";

defineEndpoint({
  type: "file",
  path: "/create-available-items/manual",
  method: "post",
  fileUploadMiddleware: upload.fields([{ name: "images" }, { name: "data" }]),
  callback: async (req, res) => {
    if (req.files) {
      const newItems = req.files.images.map((image, index) => {
        const body = JSON.parse(req.body.data[index]);
        return {
          id: `${Math.random()}-${generateUUID()}`,
          index,
          data: {
            type: "icon",
            icon: image.path.replace("\assets", "").replaceAll("\\", "/"),
            title: body.name,
          },
        };
      });

      try {
        const avaliableItems = await readJSONFile(
          "./DASHBOARD_CONFIG/available-icons.json"
        );

        avaliableItems.push(...newItems);

        const parsed = avaliableItems.map((item, index) => ({
          ...item,
          index,
        }));

        await fs.writeFile(
          "./DASHBOARD_CONFIG/available-icons.json",
          JSON.stringify(parsed),
          () => {}
        );
      } catch (err) {
        console.log(err);

        res.send(JSON.stringify({ code: 500, message: err.code }));
      }
    }

    res.send({ EEEEEEEE: "FSDFSfdsfsdD" });
  },
});
