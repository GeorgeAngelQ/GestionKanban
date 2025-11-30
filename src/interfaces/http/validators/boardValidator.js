
function validateBoardCreation(req, res, next) {
  const errors = [];
  const { name, description } = req.body;

  if (!name) {
    errors.push('El nombre del tablero es requerido');
  } else if (typeof name !== 'string') {
    errors.push('El nombre debe ser una cadena de texto');
  } else if (name.trim().length === 0) {
    errors.push('El nombre no puede estar vacío');
  } else if (name.length > 100) {
    errors.push('El nombre no puede exceder 100 caracteres');
  }

  if (description !== undefined && description !== null) {
    if (typeof description !== 'string') {
      errors.push('La descripción debe ser una cadena de texto');
    } else if (description.length > 500) {
      errors.push('La descripción no puede exceder 500 caracteres');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors,
      message: 'Datos de entrada inválidos'
    });
  }

  next();
}

function validateBoardUpdate(req, res, next) {
  const errors = [];
  const { name, description } = req.body;

  if (!name && description === undefined) {
    errors.push('Debe proporcionar al menos un campo para actualizar');
  }

  if (name !== undefined) {
    if (typeof name !== 'string') {
      errors.push('El nombre debe ser una cadena de texto');
    } else if (name.trim().length === 0) {
      errors.push('El nombre no puede estar vacío');
    } else if (name.length > 100) {
      errors.push('El nombre no puede exceder 100 caracteres');
    }
  }

  if (description !== undefined && description !== null) {
    if (typeof description !== 'string') {
      errors.push('La descripción debe ser una cadena de texto');
    } else if (description.length > 500) {
      errors.push('La descripción no puede exceder 500 caracteres');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors,
      message: 'Datos de entrada inválidos'
    });
  }

  next();
}

module.exports = {
  validateBoardCreation,
  validateBoardUpdate
};