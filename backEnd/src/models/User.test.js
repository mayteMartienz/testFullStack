require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./User');

describe('Pruebas de Modelo - User (Mongoose)', () => {
  
  test('Debería fallar la validación si intentamos crear un usuario vacío', () => {
    const usuarioInvalido = new User({});

    // Ejecutamos la validación síncrona de Mongoose
    const error = usuarioInvalido.validateSync();
    
    // Verificamos que Mongoose lance un error de validación
    expect(error).toBeDefined();
    
    // Validamos que el error sea específicamente porque el campo 'name' es requerido
    // (Ajusta 'name' si en tu esquema el campo se llama de otra forma, ej. 'nombre')
    expect(error.errors.name).toBeDefined();
    expect(error.errors.name.kind).toBe('required');
  });

  test('Debería crear un objeto válido si se le pasan las propiedades correctas', () => {
    const datosUsuario = {
      name: 'Usuario Prueba Modelo',
      consecutiveNumber: 99
    };

    const usuarioValido = new User(datosUsuario);
    const error = usuarioValido.validateSync();

    // No debería haber ningún error de validación
    expect(error).toBeUndefined();
    
    // Verificamos que los datos se asignen correctamente en el objeto de Mongoose
    expect(usuarioValido.name).toBe(datosUsuario.name);
    expect(usuarioValido.consecutiveNumber).toBe(datosUsuario.consecutiveNumber);
  });
});