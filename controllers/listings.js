const Listing = require("../models/listing")
const NodeGeocoder = require('node-geocoder');

const geocoder = NodeGeocoder({
    provider: 'openstreetmap'
});

module.exports.index = async(req,res)=>{
    const allListings = await Listing.find({});
    res.render("listings/index.ejs",{allListings});
};

module.exports.renderNewForm = async(req,res)=>{ 
    res.render("listings/new.ejs");
};

module.exports.showRoute = async(req,res)=>{
   let {id} = req.params;
   const listing = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner"); 
   if(!listing){
    req.flash("error","Listing you requested for does not exist");
    return res.redirect("/listings");
   }
   console.log(listing);
   res.render("listings/show.ejs",{listing});
};

module.exports.createRoute = async (req, res, next) => {
    try {
        const { listing } = req.body;

        if (!listing.location || !listing.category) {
            req.flash("error", "Please enter a location and select a category.");
            return res.redirect("/listings/new");
        }

        const geoData = await geocoder.geocode(listing.location);
        if (!geoData || geoData.length === 0) {
            req.flash("error", "Invalid location!");
            return res.redirect("/listings/new");
        }

        const [lng, lat] = [geoData[0].longitude, geoData[0].latitude];

        const newListing = new Listing({
            ...listing,           
            owner: req.user._id,  
            coordinates: [lng, lat]
        });

        if (req.file) {
            newListing.image = {
                url: req.file.path,
                filename: req.file.filename
            };
        }

        await newListing.save();

        req.flash("success", "New Listing Created!");
        return res.redirect("/listings"); // always use return

    } catch (err) {
        console.error("Create Route Error:", err);
        if (!res.headersSent) {  
            req.flash("error", "Something went wrong while creating the listing.");
            return res.redirect("/listings/new");
        }
        next(err);
    }
};

module.exports.editRoute = async(req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
    req.flash("error","Listing you requested for does not exist");
    return res.redirect("/listings");
   }
   let originalImageUrl = listing.image.url;
   originalImageUrl.replace("/upload","/upload/w_250");
    res.render("listings/edit.ejs",{listing,originalImageUrl});
};

module.exports.updateRoute = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { listing } = req.body;

        if (!listing.location) {
            req.flash("error", "Please enter a location.");
            return res.redirect(`/listings/${id}/edit`);
        }

        const geoData = await geocoder.geocode(listing.location);
        if (!geoData || geoData.length === 0) {
            req.flash("error", "Invalid location!");
            return res.redirect(`/listings/${id}/edit`);
        }
        const [lng, lat] = [geoData[0].longitude, geoData[0].latitude];

        let updatedListing = await Listing.findByIdAndUpdate(id, { ...listing }, { new: true });

        updatedListing.coordinates = [lng, lat];
        updatedListing.category = listing.category;

        if (req.file) {
            updatedListing.image = {
                url: req.file.path,
                filename: req.file.filename
            };
        }

        await updatedListing.save();

        req.flash("success", "Listing Updated Successfully!");
        return res.redirect(`/listings/${id}`);

    } catch (err) {
        console.error("Update Route Error:", err);

        if (!res.headersSent) { 
            req.flash("error", "Something went wrong while updating the listing.");
            return res.redirect(`/listings/${req.params.id}/edit`);
        }

        next(err);
    }
};



module.exports.deleteRoute = async(req,res)=>{
    let {id} = req.params;
    let deletedlisting = await Listing.findByIdAndDelete(id);
    console.log(deletedlisting);
    req.flash("success","Listing Deleted");
    res.redirect("/listings");
};



module.exports.category = async (req, res) => {
    try {
        const { category } = req.params;
        const allListings = await Listing.find({ category }); 
        res.render("listings/index", { allListings });
    } catch (err) {
        console.log(err);
        req.flash("error", "Unable to fetch listings for this category");
        res.redirect("/listings");
    }
};

module.exports.search = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) {
            return res.redirect("/listings"); 
        }

        const listings = await Listing.find({
            location: { $regex: q, $options: "i" }
        });

        res.render("listings/index", { allListings: listings });
    } catch (err) {
        console.log(err);
        req.flash("error", "Something went wrong while searching.");
        res.redirect("/listings");
    }
};