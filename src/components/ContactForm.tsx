import React, { useState } from 'react';

export const ContactForm = () => {
  const [result, setResult] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult("Enviando...");
    const formData = new FormData(event.currentTarget);

    // Reemplaza TU_ACCESS_KEY con la clave gratuita que te da web3forms.com
    formData.append("access_key", "TU_ACCESS_KEY_AQUI");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("¡Mensaje enviado con éxito! Me pondré en contacto contigo pronto.");
      (event.target as HTMLFormElement).reset();
    } else {
      setResult("Ocurrió un error. Por favor intenta de nuevo.");
    }
  };

  return (
    <section id="contacto" className="py-20 px-4 max-w-4xl mx-auto">
      <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12 shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-2">Iniciar un Proyecto</h2>
        <p className="text-gray-400 mb-8">Cuéntame sobre tu idea y te responderé en menos de 24 horas.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Nombre</label>
              <input 
                type="text" 
                name="name" 
                required 
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Correo Electrónico</label>
              <input 
                type="email" 
                name="email" 
                required 
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors"
                placeholder="tu@email.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Detalles del Proyecto</label>
            <textarea 
              name="message" 
              rows={4} 
              required 
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors resize-none"
              placeholder="¿Qué tipo de sitio web necesitas y cuáles son tus objetivos?"
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="w-full bg-white text-black font-semibold py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors duration-200"
          >
            Enviar Mensaje
          </button>
        </form>

        {result && <p className="mt-4 text-center text-sm text-gray-300">{result}</p>}
      </div>
    </section>
  );
};