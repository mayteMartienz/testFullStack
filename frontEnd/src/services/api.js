import CryptoJS from 'crypto-js';

const BASE_URL = import.meta.env.VITE_BACKEND_URL;
const SECRET_KEY = "encriptacion_aes";

export const enviarDatosUsuario = async (nombre) => {
  try {
    // Encriptamos el nombre ingresado por el usuario
    const datosCifrados = CryptoJS.AES.encrypt(nombre.trim(), SECRET_KEY).toString();

    // Petición POST al back con el nombre encriptado
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ encryptedName: datosCifrados }), 
    });

    if (!response.ok) {
      try {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error en el servidor");
      } catch (e) {
        const textError = await response.text();
        throw new Error(textError || "Error en la petición");
      }
    }

    const data = await response.json();
    
    //  Respuesta del backend
    const bytes = CryptoJS.AES.decrypt(data.encryptedResult, SECRET_KEY);
    const resultadoDesencriptado = bytes.toString(CryptoJS.enc.Utf8);

    return resultadoDesencriptado;

  } catch (error) {
    console.error("Error en el flujo de datos cifrados:", error);
    throw error;
  }
};