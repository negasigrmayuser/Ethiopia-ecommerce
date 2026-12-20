import multer from "multer";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";

const uploadDirectory = path.resolve("uploads");

// Create uploads folder if it doesn't exist
fs.mkdirSync(uploadDirectory, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory);
  },

  filename: (req, file, cb) => {
    const extensions = {
      "image/jpeg": ".jpg",
      "image/png": ".png",
      "image/webp": ".webp"
    };

    const extension = extensions[file.mimetype];

    cb(null, `${randomUUID()}${extension}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (!allowedTypes.includes(file.mimetype)) {
    return cb(new Error("Only JPG, PNG and WEBP images are allowed"));
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB
  }
});

export default upload;


// import multer from "multer";

// const fileFilter = (req, file, cb) => {
//   const allowedTypes = [
//     "image/jpeg",
//     "image/png",
//     "image/webp"
//   ];

//   if (!allowedTypes.includes(file.mimetype)) {
//     return cb(
//       new Error("Only JPG, PNG and WEBP images are allowed")
//     );
//   }

//   cb(null, true);
// };

// const upload = multer({
//   storage: multer.memoryStorage(),

//   fileFilter,

//   limits: {
//     fileSize: 5 * 1024 * 1024
//   }
// });

// export default upload;


