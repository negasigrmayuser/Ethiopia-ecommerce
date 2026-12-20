import AppError from "../utils/AppError.js";

const allowedFields = [
  "name",
  "description",
  "price",
  "category",
  "stock",
  //"image"
];

const requiredFields = [
  "name",
  //"description",
  "price",
  "category",
  "stock"
];

const validateProduct = (mode = "create") => {
  return (req, res, next) => {
    const body = req.body;

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return next(new AppError("Request body must be an object", 400));
    }

    // Reject unknown fields
    const unknownFields = Object.keys(body).filter(
      (field) => !allowedFields.includes(field)
    );

    if (unknownFields.length > 0) {
      return next(
        new AppError(
          `Unknown fields: ${unknownFields.join(", ")}`,
          400
        )
      );
    }

    // POST and PUT require all core fields
    if (mode === "create" || mode === "replace") {
      const missingFields = requiredFields.filter(
        (field) => !(field in body)
      );

      if (missingFields.length > 0) {
        return next(
          new AppError(
            `Missing required fields: ${missingFields.join(", ")}`,
            400
          )
        );
      }
    }

    // PATCH must contain at least one field
    if (mode === "update" && Object.keys(body).length === 0 && !req.file) {
      return next(
        new AppError("Provide at least one field to update", 400)
      );
    }

    // Validate string fields
    const stringFields = [
      "name",
      "description",
      "category",
      "image"
    ];

    for (const field of stringFields) {
      if (field in body) {
        if (typeof body[field] !== "string") {
          return next(
            new AppError(`${field} must be a string`, 400)
          );
        }

        body[field] = body[field].trim();

        if (
          field !== "image" &&
          body[field].length === 0
        ) {
          return next(
            new AppError(`${field} cannot be empty`, 400)
          );
        }
      }
    }
//before your price and stock validation, convert their values:
    if("price" in body && body.price.trim?.() !==""){
       body.price = Number(body.price);
    }
    if ("stock" in body && body.stock.trim?.() !== "") {
       body.stock = Number(body.stock);
    }

    // Validate price
    if ("price" in body) {
      if (
        typeof body.price !== "number" ||
        !Number.isFinite(body.price) ||
        body.price < 0
      ) {
        return next(
          new AppError("Price must be a valid non-negative number", 400)
        );
      }
    }

    // Validate stock
    if ("stock" in body) {
      if (
        typeof body.stock !== "number" ||
        !Number.isInteger(body.stock) ||
        body.stock < 0
      ) {
        return next(
          new AppError("Stock must be a non-negative integer", 400)
        );
      }
    }

    // Validate string lengths
    if (body.name && body.name.length > 120) {
      return next(new AppError("Name is too long", 400));
    }

    if (body.description && body.description.length > 2000) {
      return next(new AppError("Description is too long", 400));
    }

    next();
  };
};

export default validateProduct;