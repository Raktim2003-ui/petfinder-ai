const express = require('express')
const router = express.Router()
const {loginUser, signupUser, updateUser, updatePassword} = require('../Controller/UserController')

router.post('/login', loginUser)
router.post('/signup', signupUser)
router.put('/update', updateUser)
router.put('/update-password', updatePassword)

module.exports = router


// Abhi kya ho raha hai: ye bss optional hai
// router.put('/update', updateUser); mein requireAuth nahi laga hai — matlab request bina token check kiye seedha updateUser tak pahunch rahi hai.
// Agar requireAuth laga doge to kya hoga:
// router.put('/update', requireAuth, updateUser);
// Ab jab bhi /update par request aayegi, pehle requireAuth check karega ki request ke header mein valid Authorization: Bearer <token> hai ya nahi. Token sahi hoga tabhi updateUser chalega, warna 401 error de kar wahin ruk jayega.
// Kab lagana hai:
// Sirf tab lagana jab aapka frontend profile update ki request ke saath Authorization: Bearer <token> header bhej raha ho. Agar frontend token nahi bhej raha aur aapne requireAuth laga diya, to update karne par Authorization token missing error aa jayega.