import { describe, test, expect, vi, beforeEach } from 'vitest';
import { enviarDatosUsuario } from './api';
import CryptoJS from 'crypto-js';

global.fetch = vi.fn();

describe('Pruebas en servicios de API (Frontend)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('enviarDatosUsuario debería encriptar correctamente y retornar el valor desencriptado del servidor', async () => {
    const SECRET_KEY = "encriptacion_aes";
    const falsoConsecutivoCifrado = CryptoJS.AES.encrypt("5", SECRET_KEY).toString();

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ encryptedResult: falsoConsecutivoCifrado }),
    });

    const resultado = await enviarDatosUsuario("Prueba");

    expect(resultado).toBe("5");
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  test('enviarDatosUsuario debería lanzar un error si la respuesta del servidor es incorrecta', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: async () => ({ error: "Falta el nombre encriptado en la petición." }),
      text: async () => "Falta el nombre encriptado en la petición." 
    });

    await expect(enviarDatosUsuario("Prueba")).rejects.toThrow("Falta el nombre encriptado en la petición.");
  });
});