// const express = require('express');
// const router = express.Router();
// const { saveForm, getAdoptForms, deleteForm, deleteAllRequests } = require('../Controller/AdoptFormController');

// router.post('/save', saveForm);
// router.get('/getForms', getAdoptForms);
// router.delete('/reject/:id', deleteForm);
// router.delete('/delete/many/:id', deleteAllRequests);

// module.exports = router;


// with comments
const express = require('express');
const router = express.Router();
const {
    saveForm,
    getAdoptForms,
    deleteForm,
    deleteAllRequests,
} = require('../Controller/AdoptFormController');

// 1. Naya adoption form submit/save karne ke liye
router.post('/save', saveForm);

// 2. Saare adoption forms lane ke liye (Admin dashboard)
router.get('/getForms', getAdoptForms);

// 3. Ek single adoption form reject/delete karne ke liye (:id = form ki _id)
router.delete('/reject/:id', deleteForm);

// 4. Kisi ek pet ke saare adoption requests ek saath delete karne ke liye (:id = petId)
router.delete('/delete/many/:id', deleteAllRequests);

module.exports = router;