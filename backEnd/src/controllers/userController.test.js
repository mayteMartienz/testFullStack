require('dotenv').config();
const request = require('supertest');
const CryptoJS = require('crypto-js');
const mongoose = require('mongoose');

const User = require('../models/User');
jest.mock('../models/User');

jest.mock('../config/db.js', () => jest.fn());

const app = require('../app'); 
const SECRET_KEY = process.env.SECRET_KEY || "clave_tests";

describe('Pruebas Unitarias - UserController con Mocks (Backend)', () => {
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('POST /api/process-user -> Debe procesar, guardar y retornar el consecutivo cifrado', async () => {
    const nombreOriginal = "Mayte";
    const nombreCifrado = CryptoJS.AES.encrypt(nombreOriginal, SECRET_KEY).toString();
    const consecutivoSimulado = 15;

    User.findOne.mockReturnValue({
      sort: jest.fn().mockResolvedValue({
        name: nombreOriginal,
        consecutiveNumber: consecutivoSimulado
      })
    });

    User.prototype.save = jest.fn().mockResolvedValue({
      name: nombreOriginal,
      consecutiveNumber: consecutivoSimulado
    });

    const response = await request(app)
      .post('/api/process-user')
      .send({ encryptedName: nombreCifrado });

    if (response.status !== 201) {
      console.log("Causa del fallo del servidor:", response.body);
    }

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('encryptedResult');

    const bytes = CryptoJS.AES.decrypt(response.body.encryptedResult, SECRET_KEY);
    const consecutivoDescifrado = bytes.toString(CryptoJS.enc.Utf8);

    expect(consecutivoDescifrado).toBeDefined();
    expect(typeof consecutivoDescifrado).toBe("string");
  });

  test('POST /api/process-user -> Debe fallar con 400 si no se envía el campo encryptedName', async () => {
    const response = await request(app)
      .post('/api/process-user')
      .send({}); 

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Falta el nombre encriptado en la petición.');
  });
});