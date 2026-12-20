import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  },

  price: {
    type: Number,
    required: true,
    min: 0.01
  },

  description: {
    type: String,
    default: ""
  },

  category: {
    type: String,
    required: true,
    enum: ["Electronics", "Clothing", "Shoes", "Accessories"]
  },

  stock: {
    type: Number,
    default: 0,
    min: 0,
    validate: {
      validator: Number.isInteger,
      message: "Stock must be an integer"
    }
  },

  image: {
    type: String,
    default: ""
  },
    // New Cloudinary images
  // images: [
  //   {
  //     url: {
  //       type: String,
  //       required: true
  //     },
  //     publicId: {
  //       type: String,
  //       required: true
  //     },
  //     isMain: {
  //       type: Boolean,
  //       default: false
  //     }
  //   }
  // ],
}, {
  timestamps: true
});

const Product=mongoose.model("Product",productSchema)
export default Product;

