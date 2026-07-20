const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");
const Review=require("../models/review.js");
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js");
const {listingSchema,reviewSchema}=require("../schema.js");
const listingController=require("../controllers/listing.js");
const multer=require('multer')
const{storage}=require("../cloudConfig.js");
const upload=multer({storage});

const validateReview=(req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);
   
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
         throw new ExpressError(400,errMsg);
    }else{
        next();
   }
};

router
.route("/")//index route
.get(wrapAsync(listingController.index))//create route
.post(
  isLoggedIn,
  upload.single("image"),
  validateListing,
  wrapAsync(listingController.createListing)
);

//New route
   router.get("/new",isLoggedIn,listingController.renderNewForm);
   
router.route("/:id")
.get(
   wrapAsync(listingController.showListing))
   .put(
  isLoggedIn,
  isOwner,
  upload.single("image"),
  validateListing,
  wrapAsync(listingController.updateListing)
)
.delete(
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.destroyListing)
)

  
//Edit route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);


//Reviews
//Post Route
router.post("/:id/reviews",isLoggedIn, validateReview,wrapAsync(async(req,res)=>{
  let listing=await Listing.findById(req.params.id);
  let newReview= new Review(req.body.review);
newReview.author=req.user._id;
  listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();

  res.redirect(`/listings/${listing._id}`);//redirecting to that page only
}));

//Delete Review Route
router.delete("/listings/:id/reviews/:reviewId",
  wrapAsync(async(req,res)=>{
    let {id,reviewId}=req.params;

    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
    await Review.findByIdAndDelete(reviewId);

    res.redirect(`/listings/${id}`);
  })
);

module.exports=router;