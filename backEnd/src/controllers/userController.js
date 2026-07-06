const User = require('../models/User');
const CryptoJS = require('crypto-js');

// Función auxiliar para calcular el siguiente número consecutivo
const getNextConsecutive = async () => {
  const lastUser = await User.findOne().sort({ consecutiveNumber: -1 });
  return lastUser ? lastUser.consecutiveNumber + 1 : 1;
};

exports.processUser = async (req, res) => {
  try {
    const { encryptedName } = req.body;

    if (!encryptedName) {
      return res.status(400).json({ error: 'Falta el nombre encriptado en la petición.' });
    }

    // Desencriptar el nombre recibido del Frontend
    const bytes = CryptoJS.AES.decrypt(encryptedName, process.env.SECRET_KEY);
    const decryptedName = bytes.toString(CryptoJS.enc.Utf8);

    if (!decryptedName) {
      return res.status(400).json({ error: 'Error al desencriptar el nombre. Llave incorrecta.' });
    }

    // Generar el número consecutivo
    const nextNumber = await getNextConsecutive();

    // Guardar el registro en MongoDB
    const newUser = new User({
      name: decryptedName,
      consecutiveNumber: nextNumber
    });
    await newUser.save();

    // Encriptar el número consecutivo antes de enviarlo
    const encryptedResponse = CryptoJS.AES.encrypt(nextNumber.toString(), process.env.SECRET_KEY).toString();

    // Responder al frontend con el dato protegido
    return res.status(201).json({ encryptedResult: encryptedResponse });

  } catch (error) {
    console.error('Error en userController:', error);
    return res.status(500).json({ error: 'Error interno en el servidor.' });
  }
};