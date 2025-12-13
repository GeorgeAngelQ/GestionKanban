function validateTaskCreation(req, res, next) {
  const errors = [];
  const { title, description, priority, dueDate } = req.body;

  if (!title) {
    errors.push('El título de la tarea es requerido');
  } else if (typeof title !== 'string') {
    errors.push('El título debe ser una cadena de texto');
  } else if (title.trim().length === 0) {
    errors.push('El título no puede estar vacío');
  } else if (title.length > 200) {
    errors.push('El título no puede exceder 200 caracteres');
  }

  if (description !== undefined && description !== null) {
    if (typeof description !== 'string') {
      errors.push('La descripción debe ser una cadena de texto');
    } else if (description.length > 2000) {
      errors.push('La descripción no puede exceder 2000 caracteres');
    }
  }

  if (priority !== undefined && priority !== null) {
    const validPriorities = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];
    if (!validPriorities.includes(priority)) {
      errors.push('Prioridad inválida. Valores permitidos: LOW, MEDIUM, HIGH, URGENT');
    }
  }

  if (dueDate !== undefined && dueDate !== null) {
    const date = new Date(dueDate);
    if (isNaN(date.getTime())) {
      errors.push('Fecha límite inválida');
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

function validateTaskUpdate(req, res, next) {
  const errors = [];
  const { title, description, priority, dueDate } = req.body;

  if (title === undefined && 
      description === undefined && 
      priority === undefined && 
      req.body.assignedTo === undefined && 
      dueDate === undefined) {
    errors.push('Debe proporcionar al menos un campo para actualizar');
  }

  if (title !== undefined) {
    if (typeof title !== 'string') {
      errors.push('El título debe ser una cadena de texto');
    } else if (title.trim().length === 0) {
      errors.push('El título no puede estar vacío');
    } else if (title.length > 200) {
      errors.push('El título no puede exceder 200 caracteres');
    }
  }

  if (description !== undefined && description !== null) {
    if (typeof description !== 'string') {
      errors.push('La descripción debe ser una cadena de texto');
    } else if (description.length > 2000) {
      errors.push('La descripción no puede exceder 2000 caracteres');
    }
  }

  if (priority !== undefined) {
    const validPriorities = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];
    if (!validPriorities.includes(priority)) {
      errors.push('Prioridad inválida. Valores permitidos: LOW, MEDIUM, HIGH, URGENT');
    }
  }

  if (dueDate !== undefined && dueDate !== null) {
    const date = new Date(dueDate);
    if (isNaN(date.getTime())) {
      errors.push('Fecha límite inválida');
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

function validateTaskMove(req, res, next) {
  const errors = [];
  const { targetColumnId, targetPosition } = req.body;

  if (!targetColumnId) {
    errors.push('El ID de la columna destino es requerido');
  }

  if (targetPosition === undefined || targetPosition === null) {
    errors.push('La posición destino es requerida');
  } else if (typeof targetPosition !== 'number') {
    errors.push('La posición debe ser un número');
  } else if (targetPosition < 0) {
    errors.push('La posición debe ser mayor o igual a 0');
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
  validateTaskCreation,
  validateTaskUpdate,
  validateTaskMove
};