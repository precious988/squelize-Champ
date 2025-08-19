const express = require('express');
const {createArtiste, getAllArtiste, getOneArtiste, update, deleteAnArtiste, deleteAllArtiste} = require('../controllers/artisteController');

const router = express.Router();

router.post('/artiste', createArtiste);

router.get('/artiste', getAllArtiste);

router.get('/artiste/:id', getOneArtiste);

router.patch('/artiste/:id', update);

router.delete('/artiste/:id', deleteAnArtiste);

router.delete('/artiste', deleteAllArtiste);

module.exports = router;