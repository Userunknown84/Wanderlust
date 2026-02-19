const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOnwer,validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage })

router.route("/")
.get(wrapAsync(listingController.index))
.post(isLoggedIn,upload.single("listing[image]"),validateListing,wrapAsync(listingController.createRoute));

//New route
router.get("/new",isLoggedIn,wrapAsync(listingController.renderNewForm));

//Category
router.get("/category/:category",wrapAsync(listingController.category));

//Search
router.get("/search", wrapAsync(listingController.search));




router.route("/:id")
.get(wrapAsync(listingController.showRoute))
.put(isLoggedIn,isOnwer,upload.single("listing[image]"),validateListing,wrapAsync(listingController.updateRoute))
.delete(isLoggedIn,wrapAsync(listingController.deleteRoute));

//Edit route
router.get("/:id/edit",isLoggedIn,isOnwer,wrapAsync(listingController.editRoute));



// //Index Route
// router.get("/",wrapAsync(listingController.index));




// //Create route
// router.post("/",isLoggedIn,validateListing,wrapAsync(listingController.createRoute));


// //Update route
// router.put("/:id",isLoggedIn,isOnwer,validateListing,wrapAsync(listingController.updateRoute));


// //Delete route
// router.delete("/:id",isLoggedIn,wrapAsync(listingController.deleteRoute));

module.exports = router;