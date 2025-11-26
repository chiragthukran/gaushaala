const express = require('express');
const router = express.Router();
const Cow = require('../models/Cow');
const auth = require('../middleware/auth');

// GET all cows (with search) - Filtered by Shelter ID
router.get('/', auth, async (req, res) => {
    try {
        const { search } = req.query;
        let query = { shelterId: req.user.shelterId }; // Enforce shelter isolation

        if (search) {
            query.tagId = { $regex: search, $options: 'i' };
        }
        const cows = await Cow.find(query).sort({ createdAt: -1 });
        res.json(cows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET single cow by tagId - Public access
router.get('/:tagId', async (req, res) => {
    try {
        const cow = await Cow.findOne({ tagId: req.params.tagId });
        if (!cow) return res.status(404).json({ message: 'Cow not found' });
        res.json(cow);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST create new cow - Assign Shelter ID
router.post('/', auth, async (req, res) => {
    const cow = new Cow({
        ...req.body,
        shelterId: req.user.shelterId // Assign from logged-in user
    });
    try {
        const newCow = await cow.save();
        res.status(201).json(newCow);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT update cow - Enforce Shelter ID
router.put('/:tagId', auth, async (req, res) => {
    try {
        const updatedCow = await Cow.findOneAndUpdate(
            { tagId: req.params.tagId, shelterId: req.user.shelterId },
            req.body,
            { new: true }
        );
        if (!updatedCow) return res.status(404).json({ message: 'Cow not found' });
        res.json(updatedCow);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE cow - Enforce Shelter ID
router.delete('/:tagId', auth, async (req, res) => {
    try {
        const deletedCow = await Cow.findOneAndDelete({ tagId: req.params.tagId, shelterId: req.user.shelterId });
        if (!deletedCow) return res.status(404).json({ message: 'Cow not found' });
        res.json({ message: 'Cow deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST add treatment - Enforce Shelter ID
router.post('/:tagId/treatments', auth, async (req, res) => {
    try {
        const cow = await Cow.findOne({ tagId: req.params.tagId, shelterId: req.user.shelterId });
        if (!cow) return res.status(404).json({ message: 'Cow not found' });

        cow.treatments.push(req.body);

        // Update health status if provided
        if (req.body.healthStatus) {
            cow.healthStatus = req.body.healthStatus;
        }

        const updatedCow = await cow.save();
        res.status(201).json(updatedCow);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT update specific treatment - Enforce Shelter ID
router.put('/:tagId/treatments/:treatmentId', auth, async (req, res) => {
    try {
        const cow = await Cow.findOne({ tagId: req.params.tagId, shelterId: req.user.shelterId });
        if (!cow) return res.status(404).json({ message: 'Cow not found' });

        const treatment = cow.treatments.id(req.params.treatmentId);
        if (!treatment) return res.status(404).json({ message: 'Treatment not found' });

        if (req.body.status) treatment.status = req.body.status;
        if (req.body.date) treatment.date = req.body.date;
        if (req.body.medicine) treatment.medicine = req.body.medicine;
        if (req.body.description) treatment.description = req.body.description;
        if (req.body.vetName) treatment.vetName = req.body.vetName;

        // Auto-update cow health status if treatment is completed? 
        // For now, let's leave it manual or handled by frontend logic to prompt user.

        await cow.save();
        res.json(cow);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
