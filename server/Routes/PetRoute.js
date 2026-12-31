const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { postPetRequest, approveRequest, deletePost, allPets } = require('../Controller/PetController');

// Multer storage config: uploaded pet photos kahan aur kis naam se save hongi
const storage = multer.diskStorage({
  // Destination: photo 'server/images' folder mein save hogi
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../images'));
  },
   // Filename: unique naam taaki 2 photos ek dusre ko overwrite na karein
    // Format: timestamp-randomNumber.extension (e.g., 1767092460000-482913045.jpg)
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

router.get('/request', (req, res) => allPets('Pending', req, res));
router.get('/approvedPets', (req, res) => allPets('Approved', req, res));
router.get('/adoptedPets', (req, res) => allPets('Adopted', req, res));
router.post('/services', upload.single('picture'), postPetRequest); // POST route: 'picture' field se single image upload karke pet request save karega
router.put('/approving/:id', approveRequest); // PUT route: admin kisi pet ko approve ya status update karega
router.delete('/delete/:id', deletePost);  // DELETE route: pet post aur uski image dono delete kareg

module.exports = router;