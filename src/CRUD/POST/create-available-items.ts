import { defineEndpoint } from "../../config/endpoints";
import multer from "multer";

defineEndpoint({
  path: "/create-available-items",
  method: "post",
  isFileUpload: true,
  callback: (req, res) => {
    if (req.files && req.files.image) {
      console.log("Odebrano plik PNG:", req.files.image[0]);
      // Możesz uzyskać dostęp do ścieżki pliku poprzez req.files.image[0].path
    }

    res.send({ EEEEEEEE: "FSDFSD" });
  },
});
