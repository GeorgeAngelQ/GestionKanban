function validateUserRegistration(req, res, next) {
  const errors = [];
  const { email, password, name } = req.body;

  if (!email) {
    errors.push('El email es requerido');
  } else if (typeof email !== 'string') {
    errors.push('El email debe ser una cadena de texto');
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push('El formato del email es inválido');
    }
    if (email.length > 254) {
      errors.push('El email no puede exceder 254 caracteres');
    }
  }

  if (!password) {
    errors.push('La contraseña es requerida');
  } else if (typeof password !== 'string') {
    errors.push('La contraseña debe ser una cadena de texto');
  } else {
    if (password.length < 8) {
      errors.push('La contraseña debe tener al menos 8 caracteres');
    }
    if (password.length > 72) {
      errors.push('La contraseña no puede exceder 72 caracteres');
    }
  }

  if (!name) {
    errors.push('El nombre es requerido');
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

function validateUserLogin(req, res, next) {
  const errors = [];
  const { email, password } = req.body;

  if (!email) {
    errors.push('El email es requerido');
  } else if (typeof email !== 'string') {
    errors.push('El email debe ser una cadena de texto');
  }

  if (!password) {
    errors.push('La contraseña es requerida');
  } else if (typeof password !== 'string') {
    errors.push('La contraseña debe ser una cadena de texto');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors,
      message: 'Credenciales inválidas'
    });
  }

  next();
}

function validateUserUpdate(req, res, next) {
  const errors = [];
  const { name, email, password } = req.body;

  if (!name && !email && !password) {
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

  if (email !== undefined) {
    if (typeof email !== 'string') {
      errors.push('El email debe ser una cadena de texto');
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        errors.push('El formato del email es inválido');
      }
      if (email.length > 254) {
        errors.push('El email no puede exceder 254 caracteres');
      }
    }
  }

  if (password !== undefined) {
    if (typeof password !== 'string') {
      errors.push('La contraseña debe ser una cadena de texto');
    } else {
      if (password.length < 8) {
        errors.push('La contraseña debe tener al menos 8 caracteres');
      }
      if (password.length > 72) {
        errors.push('La contraseña no puede exceder 72 caracteres');
      }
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

function validateEmailParam(req, res, next) {
  const { email } = req.params;

  if (!email) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'El email es requerido'
      }
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'El formato del email es inválido'
      }
    });
  }

  next();
}

module.exports = {
  validateUserRegistration,
  validateUserLogin,
  validateUserUpdate,
  validateEmailParam
};