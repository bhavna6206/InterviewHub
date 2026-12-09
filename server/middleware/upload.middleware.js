import multer from "multer";
import path from "path";


// Storage Configuration
const storage = multer.diskStorage({

  destination: function (req, file, cb) {

    cb(
      null,
      "uploads/resumes/"
    );

  },


  filename: function (req, file, cb) {

    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1E9) +
      path.extname(file.originalname);


    cb(
      null,
      uniqueName
    );

  },

});



// File Filter
const fileFilter = (req, file, cb) => {

  const allowedTypes = [
    "application/pdf"
  ];


  if (
    allowedTypes.includes(
      file.mimetype
    )
  ) {

    cb(
      null,
      true
    );

  } else {

    cb(
      new Error(
        "Only PDF files are allowed"
      ),
      false
    );

  }

};



// Upload Middleware
const upload = multer({

  storage,

  fileFilter,

  limits: {

    fileSize:
      5 * 1024 * 1024,

  },

});


export default upload;