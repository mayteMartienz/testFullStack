import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';
import MainForm from './MainForm';
import { enviarDatosUsuario } from '../services/api';

vi.mock('../services/api', () => ({
  enviarDatosUsuario: vi.fn(),
}));

describe('Pruebas Unitarias para MainForm', () => {
  
  test('debería renderizar los elementos iniciales de la marca por defecto (Shopinbaz)', () => {
    render(<MainForm />);
    
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    
    expect(screen.getByRole('button', { name: /comenzar/i })).toBeInTheDocument();
  });

  test('debería permitir escribir en el input del nombre', () => {
    render(<MainForm />);
    
    const input = screen.getByPlaceholderText(/escribe tu nombre/i || /ingresa/i);
    
    fireEvent.change(input, { target: { value: 'Juan Pérez' } });
    
    expect(input.value).toBe('Juan Pérez');
  });

    test('debería mostrar el número consecutivo en pantalla al enviar el formulario con éxito', async () => {
        enviarDatosUsuario.mockResolvedValueOnce('5');

        render(<MainForm />);
        
        const input = screen.getByPlaceholderText(/escribe tu nombre/i || /ingresa/i);
        fireEvent.change(input, { target: { value: 'Prueba Uno' } });
        
        const botonComenzar = screen.getByRole('button', { name: /comenzar/i });
        fireEvent.click(botonComenzar);

        expect(enviarDatosUsuario).toHaveBeenCalledWith('Prueba Uno');

        await waitFor(() => {
        const elementoExito = screen.getByText((content) => content.includes('Tu número consecutivo es: #5'));
        expect(elementoExito).toBeInTheDocument();
        });
    });
    test('Debería cambiar de marca dinámicamente al usar el select', () => {
        render(<MainForm />);
        
        // CAMBIO AQUÍ: Buscamos el elemento directamente por su tipo combo-box (select)
        const select = screen.getByRole('combobox');
        
        // El resto se queda exactamente igual
        fireEvent.change(select, { target: { value: 'elektra' } });
        expect(select.value).toBe('elektra');
        
        const logoImg = screen.getByAltText('Logo elektra');
        expect(logoImg).toBeInTheDocument();
    });

  test('Debería activar el reconocimiento de voz al hacer clic en el micrófono', () => {
    const mockStart = vi.fn();

    // Creamos una función constructora tradicional para simular la API nativa
    function MockSpeechRecognition() {
      this.lang = 'es-MX';
      this.interimResults = false;
      this.start = mockStart;
    }

    // La asignamos correctamente al entorno del navegador simulado
    global.window.SpeechRecognition = MockSpeechRecognition;
    global.window.webkitSpeechRecognition = MockSpeechRecognition;

    render(<MainForm />);
    
    // Buscamos el botón de dictar por voz usando su atributo title
    const botonVoz = screen.getByTitle('Dictar por voz');
    fireEvent.click(botonVoz);
    
    // Ahora sí comprobará exitosamente que se ejecutó el método .start()
    expect(mockStart).toHaveBeenCalled();
  });
});