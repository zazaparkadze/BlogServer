const router = require('express').Router();

router.route('/').get((req, res) => {
    res.status(200).sendFile('public/family.jpg', {root: '/home/zaza/Node/mongo'},  (err) => {
        if (err) res.status(500).json({ "message": err.message });
    })
});
router.route('/package.json').get((req, res) => {
    res.status(200).sendFile('public/package.json', {root: '/home/zaza/Node/mongo'},  (err) => {
        if (err) res.status(500).json({ "message": err.message });
    })
});

module.exports = router;