function validateColumnCreation(req, res, next) {
  const errors = [];
  const { name } = req.body;

  if (!name) {
    errors.push('El nombre de la columna es requerido');
  } else if (typeof name !== 'string') {
    errors.push('El nombre debe ser una cadena de texto');
  } else if (name.trim().length === 0) {
    errors.push('El nombre no puede estar vacío');
  } else if (name.length > 100) {
    errors.push('El nombre no puede exceder 100 caracteres');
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

function validateColumnUpdate(req, res, next) {
  const errors = [];
  const { name } = req.body;

  if (!name) {
    errors.push('Debe proporcionar el nombre para actualizar');
  } else if (typeof name !== 'string') {
    errors.push('El nombre debe ser una cadena de texto');
  } else if (name.trim().length === 0) {
    errors.push('El nombre no puede estar vacío');
  } else if (name.length > 100) {
    errors.push('El nombre no puede exceder 100 caracteres');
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

function validateColumnReorder(req, res, next) {
  const errors = [];
  const { positions } = req.body;

  if (!positions) {
    errors.push('El array de posiciones es requerido');
  } else if (!Array.isArray(positions)) {
    errors.push('Las posiciones deben ser un array');
  } else if (positions.length === 0) {
    errors.push('Debe proporcionar al menos una columna para reordenar');
  } else {
    positions.forEach((item, index) => {
      if (!item.id) {
        errors.push(`Elemento ${index}: el ID es requerido`);
      }
      if (typeof item.position !== 'number') {
        errors.push(`Elemento ${index}: la posición debe ser un número`);
      }
      if (item.position < 0) {
        errors.push(`Elemento ${index}: la posición debe ser mayor o igual a 0`);
      }
    });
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
  validateColumnCreation,
  validateColumnUpdate,
  validateColumnReorder
};