import React, { useState } from 'react';
import CryptoJS from 'crypto-js';
import brandConfig from '../config/brandConfig.json';
import { Mic, ShoppingCart, User } from 'lucide-react';
import { enviarDatosUsuario } from '../services/api';


function MainForm() {

  const [currentBrand, setCurrentBrand] = useState('shopinbaz'); 
  const brand = brandConfig[currentBrand]; 
  
  const [nombre, setNombre] = useState('');
  const [resultadoConsecutivo, setResultadoConsecutivo] = useState(null);
  const [estaGrabando, setEstaGrabando] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Tu navegador no soporta reconocimiento de voz. Intenta con Google Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'es-MX';
    recognition.interimResults = false;

    recognition.onstart = () => setEstaGrabando(true);
    recognition.onend = () => setEstaGrabando(false);
    
    recognition.onresult = (event) => {
      const voiceText = event.results[0][0].transcript;
      setNombre(voiceText.slice(0, 15)); 
    };

    recognition.start();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const data = await enviarDatosUsuario(nombre);
        console.log("Respuesta del servidor:", data);
        setResultadoConsecutivo(data);
        setNombre('');
    } catch (error) {
        console.error("Error al procesar:", error.message);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-white font-sans flex flex-col items-center justify-start p-5 relative">
      
      {/* SELECTOR DE MARCA DINÁMICO EN PANTALLA (SE AGREGO PARA VALIDAR QUE LOS PARAMETROS PARA PERSONALIZAR EL DISEÑO SE VISUALICEN EN TIEMPO REAL)*/}
      <div className="absolute top-5 right-5 bg-zinc-800 p-2.5 rounded-lg border border-zinc-700 flex items-center gap-2">
        <label className="text-xs text-zinc-400">Cambiar Marca:</label>
        <select 
          value={currentBrand} 
          onChange={(e) => {
            setCurrentBrand(e.target.value);
            setResultadoConsecutivo(null); 
            setNombre('');
          }}
          className="bg-zinc-900 text-white border border-zinc-700 px-2 py-1 rounded text-sm cursor-pointer outline-none"
        >
          <option value="shopinbaz">Shopinbaz</option>
          <option value="elektra">Elektra</option>
        </select>
      </div>

      {/* HEADER LOGO DINÁMICO */}
        <header className="mt-2 mb-4 flex justify-center">
            <img 
                src={brand.logo} 
                alt={`Logo ${currentBrand}`} 
                className="h-24 w-auto object-contain" 
            />
        </header>

      {/* CONTENEDOR CENTRAL */}
      <div className="w-full max-w-sm text-center flex flex-col items-center">
         <img
            src="/welcome.png"
            alt="Ilustración de bienvenida"
            className="w-40 h-auto mx-auto mb-4 object-contain"
        />

        {/* TEXTOS CONFIGURABLES */}
        <h1 
          className="text-2xl font-extrabold mb-2 transition-colors duration-300"
          style={{ color: brand.theme.primaryColor }}
        >
          {brand.welcomeTitle}
        </h1>
        <p className="text-zinc-400 text-sm mb-8 px-2.5 leading-relaxed">
          {brand.welcomeSubtitle}
        </p>

        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
          <label className="text-zinc-200 text-base mb-4">¿Cómo prefieres que te llamemos?</label>
          
          <div className="w-full relative border-b-2 border-zinc-700 mb-1.5">
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value.slice(0, 15))}
              placeholder={brand.inputPlaceholder}
              className="w-4/5 bg-transparent border-none outline-none text-white py-2 text-xl text-center"
            />
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`absolute right-2 top-2 bg-none border-none cursor-pointer text-lg transition-colors duration-200 ${estaGrabando ? 'text-red-500 animate-pulse' : 'text-zinc-500'}`}
              title="Dictar por voz"
            >
            <Mic 
                className={`w-6 h-6 transition-colors duration-200 ${
                    estaGrabando ? 'text-red-500 animate-pulse' : 'text-zinc-500 hover:text-zinc-300'
                }`}/>
            </button>
          </div>

          <div className="w-full text-right text-xs text-zinc-500 mb-8">
            {nombre.length}/15 caracteres
          </div>

          {/* BOTÓN ADAPTADO DINÁMICAMENTE */}
          <button
            type="submit"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="w-full py-3.5 rounded-xl font-bold text-base uppercase tracking-wide cursor-pointer transition-all duration-300 shadow-md"
            style={{
              backgroundColor: isHovered ? brand.theme.buttonHoverBg : brand.theme.buttonBg,
              color: isHovered ? brand.theme.buttonHoverText : brand.theme.buttonText,
            }}
          >
            Comenzar
          </button>
        </form>

        {/* RESPUESTA EN PANTALLA */}
        {resultadoConsecutivo && (
          <div className="mt-8 p-4 bg-zinc-800 border border-zinc-700 rounded-xl w-full shadow-inner animate-fade-in">
            <p className="text-zinc-400 text-xs mb-1">Registro procesado con éxito</p>
            <p className="text-emerald-400 text-lg font-bold">Tu número consecutivo es: #{resultadoConsecutivo}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MainForm;