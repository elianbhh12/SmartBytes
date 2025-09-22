'use client'
import React, { useState } from 'react';
import { ChevronRight, Code, BarChart3, Bot, Lightbulb, Globe, Mail, Phone, MapPin } from 'lucide-react';

const SmartBytesLanding = () => {
  const [activeService, setActiveService] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    // Validar que los campos obligatorios estén llenos
    if (!formData.name || !formData.email) {
      alert('Por favor completa al menos tu nombre y email');
      return;
    }

    // Crear mensaje para WhatsApp
    const message = `¡Hola SmartBytes! 

👤 *Nombre:* ${formData.name}
📧 *Email:* ${formData.email}
🏢 *Empresa:* ${formData.company || 'No especificada'}

💬 *Mensaje:*
${formData.message || 'Solicito información sobre sus servicios'}

¡Espero su respuesta!`;

    const whatsappUrl = `https://wa.me/573104391938?text=${encodeURIComponent(message)}`;
    
    // Mostrar confirmación
    alert('¡Gracias por tu interés! Te redirigimos a WhatsApp para una atención más rápida.');
    
    // Abrir WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Limpiar formulario
    setFormData({
      name: '',
      email: '',
      company: '',
      message: ''
    });
  };

  const services = [
    {
      icon: <Bot className="w-8 h-8" />,
      title: "Automatización Accesible para PyMEs",
      description: "Bots en Python + Excel/Correo, dashboards en Power BI y procesos simples. Reduce costos y gana eficiencia sin las herramientas costosas de las grandes empresas.",
      products: ["Bot automatización de reportes", "Dashboard flujo de caja Power BI", "Automatización de procesos manuales"]
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Productos Digitales de Data & BI",
      description: "Plantillas de Excel/Power BI listas para usar. Dashboards prearmados que conectas a tus datos en minutos.",
      products: ["Dashboard Financiero PyME", "Control de proyectos Power BI", "Plantillas Excel avanzadas"]
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Educación en IA y Automatización",
      description: "Microcursos y guías prácticas para automatizar tu negocio. Aprende IA aplicada sin ser experto técnico.",
      products: ["ChatGPT + Excel Express", "Python para PyMEs", "IA aplicada a negocios"]
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Desarrollo Web",
      description: "Sitios web modernos, aplicaciones web personalizadas y soluciones digitales que impulsan tu presencia online.",
      products: ["Páginas web corporativas", "Aplicaciones web", "E-commerce y tiendas online"]
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Consultoría Ágil",
      description: "Paquetes cerrados con precios fijos. Resultados rápidos sin contratos largos.",
      products: ["Dashboard en 1 semana", "Migración macro a Python", "Proyectos express"]
    }
  ];

  return (
    <div className="min-h-screen text-gray-200" style={{ backgroundColor: '#0b0d10' }}>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-purple-600/20 to-blue-600/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-24">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-500/20 border border-orange-500/30 mb-8">
              <span className="text-orange-400 font-medium">✨ Nueva empresa, soluciones innovadoras</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-orange-400 via-yellow-300 to-orange-500 bg-clip-text text-transparent">
              SmartBytes
            </h1>
            
            <p className="text-2xl md:text-3xl font-light mb-8 max-w-4xl mx-auto leading-relaxed">
              Transformamos tu negocio con <span className="text-orange-400 font-semibold">automatización inteligente</span> y <span className="text-orange-400 font-semibold">soluciones digitales</span> accesibles para PyMEs
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-semibold text-lg transition-all duration-300 hover:from-orange-400 hover:to-orange-500 hover:scale-105 shadow-lg shadow-orange-500/25"
              >
                Comenzar ahora
                <ChevronRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 border border-gray-600 rounded-xl font-semibold text-lg hover:bg-gray-800/50 transition-all duration-300"
              >
                Ver servicios
              </button>
            </div>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full opacity-20 blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-20 w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 blur-xl animate-pulse delay-500"></div>
      </section>

      {/* About Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 to-gray-800/50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Quiénes Somos
            </h2>
            <p className="text-xl max-w-4xl mx-auto leading-relaxed text-gray-300">
              SmartBytes es una empresa innovadora que revoluciona la forma en que las PyMEs acceden a la automatización y las soluciones digitales. Creemos que la tecnología avanzada no debe ser exclusiva de las grandes corporaciones.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur border border-gray-700/50">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-orange-500 rounded-xl flex items-center justify-center mb-6">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-orange-400">Innovación</h3>
              <p className="text-gray-300 leading-relaxed">
                Utilizamos las últimas tecnologías para crear soluciones que antes solo estaban al alcance de grandes empresas.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur border border-gray-700/50">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-500 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-blue-400">Accesibilidad</h3>
              <p className="text-gray-300 leading-relaxed">
                Hacemos que la automatización y el análisis de datos sean accesibles para PyMEs con precios justos.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur border border-gray-700/50">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-purple-400">Resultados</h3>
              <p className="text-gray-300 leading-relaxed">
                Enfocados en generar impacto real: reducción de costos, ahorro de tiempo y crecimiento del negocio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-blue-500/10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
              Qué Ofrecemos
            </h2>
            <p className="text-xl max-w-3xl mx-auto text-gray-300">
              Soluciones completas que transforman la manera en que tu empresa opera, desde automatización hasta desarrollo web
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-4">
              {services.map((service, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
                    activeService === index
                      ? 'bg-gradient-to-r from-orange-500/20 to-orange-600/20 border-orange-500/50 shadow-xl shadow-orange-500/20'
                      : 'bg-gray-800/40 border-gray-700/50 hover:bg-gray-800/60'
                  }`}
                  onClick={() => setActiveService(index)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${
                      activeService === index ? 'bg-orange-500/20 text-orange-400' : 'bg-gray-700/50 text-gray-400'
                    }`}>
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-xl font-bold mb-2 ${
                        activeService === index ? 'text-orange-400' : 'text-white'
                      }`}>
                        {service.title}
                      </h3>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:sticky lg:top-8">
              <div id="formulario" className="p-8 rounded-3xl bg-gradient-to-br from-gray-800/60 to-gray-900/80 backdrop-blur border border-gray-700/50">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-500/20 to-orange-600/20 text-orange-400">
                    {services[activeService].icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {services[activeService].title}
                  </h3>
                </div>
                
                <p className="text-gray-300 mb-8 leading-relaxed text-lg">
                  {services[activeService].description}
                </p>
                
                <div className="space-y-4">
                  <h4 className="text-xl font-semibold text-orange-400 mb-4">Productos destacados:</h4>
                  {services[activeService].products.map((product, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-gray-800/50 border border-gray-700/30">
                      <div className="w-2 h-2 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full"></div>
                      <span className="text-gray-200 font-medium">{product}</span>
                    </div>
                  ))}
                </div>
                
                <button 
                  onClick={() => {
                    const message = `Hola SmartBytes, me interesa el servicio de *${services[activeService].title}*. Me gustaría recibir más información sobre: ${services[activeService].products.join(', ')}.`;
                    const whatsappUrl = `https://wa.me/573104391938?text=${encodeURIComponent(message)}`;
                    window.open(whatsappUrl, '_blank');
                  }}
                  className="w-full mt-8 px-6 py-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-semibold text-lg hover:from-orange-400 hover:to-orange-500 transition-all duration-300 hover:scale-105 shadow-lg shadow-orange-500/25"
                >
                  Solicitar información por WhatsApp
                  <ChevronRight className="inline ml-2 w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Contacto
            </h2>
            <p className="text-xl max-w-3xl mx-auto text-gray-300">
              ¿Listo para transformar tu negocio? Conversemos sobre cómo podemos ayudarte a automatizar y crecer
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-500/20 to-orange-600/20 text-orange-400">
                  <Mail className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Email</h3>
                  <p className="text-gray-300 text-lg">contacto@smartbytes.com</p>
                  <p className="text-gray-400">Respuesta en menos de 24 horas</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-500/20 to-blue-600/20 text-blue-400">
                  <Phone className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">WhatsApp</h3>
                  <p className="text-gray-300 text-lg">+57 310 439 1938</p>
                  <p className="text-gray-400">Atención personalizada</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-purple-600/20 text-purple-400">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Ubicación</h3>
                  <p className="text-gray-300 text-lg">Medellín, Colombia</p>
                  <p className="text-gray-400">Servicio nacional e internacional</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-gray-800/60 to-gray-900/80 backdrop-blur border border-gray-700/50">
              <h3 className="text-2xl font-bold text-white mb-6">Solicita una consulta gratuita</h3>
              
              <div className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Tu nombre *"
                    className="w-full p-4 rounded-xl bg-gray-800/50 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500"
                  />
                </div>
                
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email *"
                    className="w-full p-4 rounded-xl bg-gray-800/50 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500"
                  />
                </div>
                
                <div>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Empresa (opcional)"
                    className="w-full p-4 rounded-xl bg-gray-800/50 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500"
                  />
                </div>
                
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Cuéntanos sobre tu proyecto (opcional)"
                    rows={4}
                    className="w-full p-4 rounded-xl bg-gray-800/50 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 resize-none"
                  />
                </div>
                
                <button
                  onClick={handleSubmit}
                  className="w-full px-6 py-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-semibold text-lg hover:from-orange-400 hover:to-orange-500 transition-all duration-300 hover:scale-105 shadow-lg shadow-orange-500/25"
                >
                  Enviar mensaje por WhatsApp
                  <ChevronRight className="inline ml-2 w-5 h-5" />
                </button>
                
                <p className="text-center text-gray-400 text-sm">
                  * Campos obligatorios. Te contactaremos en menos de 24 horas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
            SmartBytes
          </h3>
          <p className="text-gray-400 mb-6">
            Transformando PyMEs con tecnología inteligente y accesible
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 SmartBytes. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default SmartBytesLanding;