import { defineEndpoint, upload } from "../../config/endpoints";

defineEndpoint({
  type: "file",
  path: "/create-available-items/auto",
  method: "post",
  fileUploadMiddleware: upload.fields([
    { name: "image", maxCount: 1 },
    { name: "data", maxCount: 1 },
  ]),
  callback: (req, res) => {
    if (req.files && req.files.image) {
      console.log("Odebrano plik PNG:", req.files.image[0]);
      // Możesz uzyskać dostęp do ścieżki pliku poprzez req.files.image[0].path
    }

    res.send({ EEEEEEEE: "FSDFSDD" });
  },
});
