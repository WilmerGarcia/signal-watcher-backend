export const responseStatus = {
  OK: {
    code: 200,
    message: 'Operación exitosa.',
  },
  CREATED: {
    code: 201,
    message: 'Creado con éxito.',
  },
  NO_CONTENT: {
    code: 204,
    message: 'No hay contenido.',
  },

  BAD_REQUEST: {
    code: 400,
    message: 'La solicitud no es válida o está incompleta.',
  },
  UNAUTHORIZED: {
    code: 401,
    message: 'No autorizado. Se requiere autenticación.',
  },
  FORBIDDEN: {
    code: 403,
    message: 'Acción prohibida. No tienes permiso.',
  },
  NOT_FOUND: {
    code: 404,
    message: 'Recurso no encontrado.',
  },
  CONFLICT: {
    code: 409,
    message: 'Conflicto con el estado actual del recurso.',
  },
  UNPROCESSABLE_ENTITY: {
    code: 422,
    message: 'Requiere validaciones adicionales.',
  },

  INTERNAL_SERVER_ERROR: {
    code: 500,
    message: 'Error interno del servidor.',
  },
  SERVICE_UNAVAILABLE: {
    code: 503,
    message: 'El servicio no está disponible temporalmente.',
  },
};

