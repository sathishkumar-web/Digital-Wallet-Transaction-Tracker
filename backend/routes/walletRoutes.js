const express = require('express');
const router = express.Router();
const Wallet = require('../models/Wallet');

// Get all wallets
router.get('/', async (req, res) => {
    try {
        const wallets = await Wallet.find();
        res.json(wallets);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

// Create new wallet
router.post('/', async (req, res) => {
    try {
        const wallet = new Wallet({ owner: req.body.owner });
        const savedWallet = await wallet.save();
        res.json(savedWallet);
    } catch (err) {
        res.status(400).json({ msg: err.message });
    }
});

module.exports = router;
