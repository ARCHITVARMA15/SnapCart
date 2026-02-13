// import mongoose from 'mongoose';
// interface IGrocery {
//     _id?: mongoose.Types.ObjectId,
//     name: string,
//     category: string,
//     price: string,
//     unit: string,
//     image: string,
//     createdAt?: Date,
//     updatedAt?: Date
// }

// const grocerySchema = new mongoose.Schema<IGrocery>({
//     name: {
//         type: String,
//         required: true
//     },
//     category: {
//         type: String,
//         enum: [
//             "Fruits & Vegetables",
//             "Dairy & Eggs",
//             "Rice, Atta & Grains",
//             "Snacks & Biscuits",
//             "Spices & Masalas",
//             "Beverages & Drinks",
//             "Personal Care",
//             "Household Essentials",
//             "Instant & Packaged Food",
//             "Baby & Pet Care"
//         ],
//         required: true
//     },
//     price:{
//         type: String,
//         required:true
//     },
//     unit:{
//         type:String,
//         required:true,
//         enum:[
//             "kg" , "g" , "liter" , "ml","piece","pack"
//         ]
//     },
//      image:{
//         type:String,
//         required:true
//     },

// }, {
//     timestamps: true
// })
// //due to hot reloading in dev environment-to prevent the models from being made agaian and agan
// //we check if the model already exists in mogoose.models
// const Grocery = mongoose.models.Grocery || mongoose.model("Grocery",grocerySchema)
// export default Grocery



import mongoose from "mongoose";

interface IGrocery {
  _id?: mongoose.Types.ObjectId;
  name: string;
  category: string;
  price: string;
  unit: string;
  image: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const grocerySchema = new mongoose.Schema<IGrocery>(
  {
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: [
        "Fruits & Vegetables",
        "Dairy & Eggs",
        "Rice, Atta & Grains",
        "Snacks & Biscuits",
        "Spices & Masalas",
        "Beverages & Drinks",
        "Personal Care",
        "Household Essentials",
        "Instant & Packaged Food",
        "Baby & Pet Care",
      ],
      required: true,
    },
    price: {
      type: String, // (you can change to Number later)
      required: true,
    },
    unit: {
      type: String,
      required: true,
      enum: ["kg", "g", "liter", "ml", "piece", "pack"],
    },
    image: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Grocery =
  mongoose.models.Grocery ||
  mongoose.model<IGrocery>("Grocery", grocerySchema);

export default Grocery;
