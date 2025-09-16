var express = require('express');
var router = express.Router();
var ctrlLocations = require('../controllers/locations');
var ctrlothers = require('../controllers/others');
var ctrlmain = require('../controllers/main');

router.get('/', ctrlLocations.homelist);
router.get('/locations', ctrlLocations.locationInfo);
router.get('/locations/location1', ctrlLocations.locationInfo1);
// ...existing code...
router.get('/locations/location2', ctrlLocations.locationInfo2);
// ...existing code...router.get('/location/review/new', ctrlLocations.addReview);

router.get('/about', ctrlothers.about);

router.get('/signin', ctrlmain.signin)
router.get('/review', ctrlmain.review)
router.get('/register', function(req, res, next) {
    res.render('register', { title: 'register' });
});


module.exports = router;