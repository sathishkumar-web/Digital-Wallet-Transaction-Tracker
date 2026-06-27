const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const Wallet = require('../models/Wallet');

// Get all transactions
router.get('/', async (req, res) => {
    try {
        const transactions = await Transaction.find();
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

// Add a new transaction
router.post('/', async (req, res) => {
    try {
        const { walletId, type, amount } = req.body;
        const wallet = await Wallet.findById(walletId);

        if (!wallet) return res.status(404).json({ msg: "Wallet not found" });

        if (type === 'credit') wallet.balance += amount;
        else if (type === 'debit') {
            if (wallet.balance < amount)
                return res.status(400).json({ msg: "Insufficient balance" });
            wallet.balance -= amount;
        }

        const transaction = new Transaction({ walletId, type, amount });
        await transaction.save();
        await wallet.save();

        res.json(transaction);
    } catch (err) {
        res.status(400).json({ msg: err.message });
    }
});

module.exports = router;

