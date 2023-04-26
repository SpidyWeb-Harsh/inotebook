const express = require('express');
const router = express.Router();

router.get('/',(req,res) => {
    obj = {
        name : "Harsh",
        id : 4124,
    }

    res.json(obj);
})

module.exports = router;