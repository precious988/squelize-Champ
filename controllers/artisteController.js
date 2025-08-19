const artisteModel = require('../models/artiste');

//POST: Create an Artiste
exports.createArtiste = async (req, res) => {
  try {
    const {Name, Gender, Genre, Country, Record_label, is_married} = req.body;
    
    const newArtiste = await artisteModel.create({
      Name,
      Gender,
      Genre,
      Country,
      Record_label,
      is_married
    });

    res.status(201).json({
      message: 'Created successfully',
      data: newArtiste
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
};


//READ: Get all Artiste
exports.getAllArtiste = async (req, res) => {
  try {
    const AllArtistes = await artisteModel.findAll();

    res.status(200).json({
      message: 'All Artistes in the database',
      data: AllArtistes
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
};



//READ: view/get one
exports.getOneArtiste = async (req, res) => {
  try {
    const {id} = req.params;

    const Artiste = await artisteModel.findByPk(id);

    if (!Artiste) {
      res.status(404).json({
        message: `Artiste with the ID: ${id} not Found`
      })
    }

    res.status(200).json({
      message: 'Artiste Found',
      data: Artiste
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }  
};


exports.update = async (req, res) => {
  try {
    const newUpdate = req.body;

    const ArtisteId = req.params.id;

    const updateArtiste = await artisteModel.update(newUpdate, { where: {id: ArtisteId}})
    
    if (!updateArtiste) {
      res.status(404).json({
        message: `Artiste with the ID: ${id} not Found`
      })
    }

    res.status(200).json({
      message: 'Artiste successfully updated',
      data: updateArtiste
    })
    
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
};


exports.deleteAnArtiste = async (req, res) => {
  try {
    const ArtisteId = req.params.id;

    const deleteOne = await artisteModel.destroy({
      where: {id: ArtisteId}
    });

    if (!deleteOne) {
      res.status(404).json({
      message: `Artiste with the ID: ${id} not Found`
      })
    }

    res.status(200).json({
      message: 'Artiste deleted successfully',
      data: deleteOne
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
};


exports.deleteAllArtiste = async (req, res) => {
  try {
    
    const deleteAll = await artisteModel.destroy({
      where: {},
      truncate: false
    });

    if (!deleteAll) {
      res.status(404).json({
        message: 'This database is empty'
      })
    }

    res.status(200).json({
      message: 'Database cleared successfully'
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}