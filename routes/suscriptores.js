var express = require('express');
var router = express.Router();

router.get('/nuevo', function(req, res, next) {
  res.render('form-suscriptor');
});

router.get('/buscar', function(req, res, next) {
  res.render('suscriptor', { suscriptor: null });
});

router.post('/buscar', function(req, res, next) {
  const id = req.body.id;
  if (id) {
    return res.redirect(`/suscriptores/${id}`);
  }
  res.redirect('/suscriptores/buscar');
});

// GET /suscriptores/:id/json (devuelve suscriptor como JSON)
router.get('/:id/json', async function(req, res, next) {
  const db = require('../models');
  const id = req.params.id;
  try {
    const suscriptor = await db.Suscriptor.findByPk(id, {
      attributes: { exclude: ['createdAt', 'updatedAt'] },
      include: [{
        model: db.Interes,
        as: 'Intereses',
        attributes: ['descripcion'],
        through: { attributes: [] }
      }]
    });
    if (!suscriptor) return res.status(404).json({error: 'No encontrado'});
    res.json(suscriptor);
  } catch (error) {
    res.status(400).json({error: error.message});
  }
});

// --- MOVER /rango ANTES DE /:id ---
router.get('/rango', async function(req, res, next) {
  const db = require('../models');
  const { desde, hasta } = req.query;
  if (!desde || !hasta) {
    return res.render('rango-fechas');
  }
  try {
    const suscriptores = await db.Suscriptor.findAll({
      where: {
        fecha_registro: {
          [db.Sequelize.Op.between]: [
            new Date(desde + 'T00:00:00'),
            new Date(hasta + 'T23:59:59')
          ]
        }
      },
      include: [{ model: db.Interes, as: 'Intereses' }]
    });
    res.render('rango-fechas', { suscriptores });
  } catch (error) {
    res.render('rango-fechas', { suscriptores: [], error: error.message });
  }
});

// --- FIN MOVER ---

// --- MOVER /listar ANTES DE /:id ---
router.get('/listar', async function(req, res, next) {
  const db = require('../models');
  try {
    const suscriptores = await db.Suscriptor.findAll({
      include: [{ model: db.Interes, as: 'Intereses' }]
    });
    res.render('lista-suscriptores', { suscriptores });
  } catch (error) {
    res.render('lista-suscriptores', { suscriptores: [], error: error.message });
  }
});

// --- FIN MOVER ---

router.get('/:id', async function(req, res, next) {
  const db = require('../models');
  const id = req.params.id;
  try {
    const suscriptor = await db.Suscriptor.findByPk(id, {
      include: [{ model: db.Interes, as: 'Intereses' }]
    });
    res.render('suscriptor', { suscriptor });
  } catch (error) {
    res.render('suscriptor', { suscriptor: null, error: error.message });
  }
});

router.get('/listar', async function(req, res, next) {
  const db = require('../models');
  try {
    const suscriptores = await db.Suscriptor.findAll({
      include: [{ model: db.Interes, as: 'Intereses' }]
    });
    res.render('lista-suscriptores', { suscriptores });
  } catch (error) {
    res.render('lista-suscriptores', { suscriptores: [], error: error.message });
  }
});

router.get('/rango', async function(req, res, next) {
  const db = require('../models');
  const { desde, hasta } = req.query;
  if (!desde || !hasta) {
    return res.render('rango-fechas');
  }
  try {
    const suscriptores = await db.Suscriptor.findAll({
      where: {
        fecha_registro: {
          [db.Sequelize.Op.between]: [
            new Date(desde + 'T00:00:00'),
            new Date(hasta + 'T23:59:59')
          ]
        }
      },
      include: [{ model: db.Interes, as: 'Intereses' }]
    });
    res.render('rango-fechas', { suscriptores });
  } catch (error) {
    res.render('rango-fechas', { suscriptores: [], error: error.message });
  }
});

router.post('/', async function(req, res, next) {
  const { nombre, email } = req.body;
  try {
    const db = require('../models');
    await db.Suscriptor.create({
      nombre,
      email,
      fecha_registro: new Date()
    });
    res.render('form-suscriptor', { success: true });
  } catch (error) {
    console.error(error);
    res.render('form-suscriptor', { error: error.message });
  }
});

module.exports = router;
