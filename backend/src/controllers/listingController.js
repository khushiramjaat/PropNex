const User = require("../models/User");
const Listing = require("../models/Listing");
const jwt = require("jsonwebtoken");

const createListing = async (req, res) => {
  try {

   const user = await User.findById(req.user.id);

if (!user) {
  return res.status(404).json({
    message: "User not found",
  });
}

if ((user.listingCredits || 0) <= 0) {
  return res.status(400).json({
    message:
      "No listing credits left. Please buy a listing package."
  });
}

    console.log("BODY =>", req.body);
console.log("FILES =>", req.files);
const {
  title,
  price,
  location,
  propertyType,
  description,
  phone,
  whatsapp,

  transactionType,
  bhk,
  carpetArea,
  builtUpArea,
  superBuiltUpArea,

  bathrooms,
  balconies,

  floor,
  totalFloors,

  propertyAge,
  facing,

  furnishing,

  carParking,
  bikeParking,

  city,
  pinCode,
  googleMapUrl,

  brokerName,
  agencyName,
  status,
 


  amenities,
swimmingPool,
lift,
gym,
} = req.body;

   const images = req.files?.images
  ? req.files.images.map(
      (file) =>
        `/uploads/${file.filename}`
    )
  : [];

const video =
  req.files?.video?.[0]
    ? `/uploads/${req.files.video[0].filename}`
    : "";

    const agentPhoto =
  req.files?.agentPhoto?.[0]
    ? `/uploads/${req.files.agentPhoto[0].filename}`
    : "";
console.log("AGENT PHOTO =", agentPhoto);

 const listing = await Listing.create({
  title,
  price,
  location,
  propertyType,
  description,
  phone,
  whatsapp,

  transactionType,
  bhk,
  carpetArea,
  builtUpArea,
  superBuiltUpArea,

  bathrooms,
  balconies,

  floor,
  totalFloors,

  propertyAge,
  facing,

  furnishing,

  carParking,
  bikeParking,

  city,
  pinCode,
  googleMapUrl,

  brokerName,
  agencyName,
  agentPhoto,
  status,

  amenities,
  swimmingPool,
  lift,
  gym,

  images,
  video,

  owner: req.user.id,
});

user.listingCredits -= 1;
await user.save();

res.status(201).json(listing);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getMyListings = async(req,res)=>{

try{

const listings = await Listing.find({
owner:req.user.id
})
.sort({
createdAt:-1
});


res.json(listings);


}catch(error){

res.status(500).json({
message:error.message
});

}

};
const getListings = async (req, res) => {
  try {

    console.log("GET LISTINGS HIT");

    const listings = await Listing.find().sort({
      createdAt: -1,
    });


    console.log("LISTINGS COUNT =", listings.length);


    res.json(listings);


  } catch (error) {

    console.log("LISTINGS ERROR =", error);


    res.status(500).json({
      message: error.message,
    });

  }
};

const getSingleListing = async (req, res) => {
  try {
console.log("Property Open:", req.params.id);

    const listing =
      await Listing.findById(req.params.id);

    listing.views += 1;

    await listing.save();

    res.json(listing);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteListing = async (req, res) => {
  try {
    await Listing.findByIdAndDelete(req.params.id);

    res.json({
      message: "Listing Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateListing = async (req, res) => {
  try {
    const updateData = {
      ...req.body,
    };
    if (req.files?.agentPhoto?.[0]) {
  updateData.agentPhoto =
    `/uploads/${req.files.agentPhoto[0].filename}`;
}

   if (req.files?.images?.length > 0) {
  updateData.images =
    req.files.images.map(
      (file) => `/uploads/${file.filename}`
    );
}

    const listing = await Listing.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(listing);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createListing,
  getListings,
  getMyListings,
  getSingleListing,
  deleteListing,
  updateListing,
};