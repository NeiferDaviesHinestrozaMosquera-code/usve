import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, MapPin, User, Phone, Mail, Car } from 'lucide-react';
import { Lang, translations } from '../i18n';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicleTitle: string;
  vehicleId: string;
  currentLang?: Lang;
}

const AppointmentModal = ({ 
  isOpen, 
  onClose, 
  vehicleTitle, 
  vehicleId,
  currentLang = 'es'
}: AppointmentModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    location: '',
    message: '',
    appointmentType: 'viewing'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const t = translations[currentLang];

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', 
    '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const locations = [
    { value: 'showroom-madrid', label: 'Showroom Madrid Centro' },
    { value: 'showroom-barcelona', label: 'Showroom Barcelona' },
    { value: 'showroom-valencia', label: 'Showroom Valencia' },
    { value: 'home-delivery', label: currentLang === 'es' ? 'Entrega a domicilio' : currentLang === 'fr' ? 'Livraison à domicile' : 'Home Delivery' },
  ];

  const appointmentTypes = [
    { value: 'viewing', label: t.appointment.viewing, icon: Car },
    { value: 'test-drive', label: t.appointment.testDrive, icon: Car },
    { value: 'inspection', label: t.appointment.inspection, icon: Car },
    { value: 'paperwork', label: t.appointment.paperwork, icon: User }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Guardar en localStorage para que el administrador pueda ver las citas en tiempo real
    const existingAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const newAppointment = {
      id: Date.now().toString(),
      vehicleId,
      vehicleTitle,
      ...formData,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('appointments', JSON.stringify([newAppointment, ...existingAppointments]));

    // Simulación elegante de comunicación con el backend API (2 segundos)
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Cerrar el modal automáticamente del todo después de un breve delay
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        location: '',
        message: '',
        appointmentType: 'viewing'
      });
    }, 2800);
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-effect rounded-2xl shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabezal */}
            <div className="sticky top-0 bg-slate-900/90 backdrop-blur-md border-b border-white/5 p-6 rounded-t-2xl z-10">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <Calendar className="h-5.5 w-5.5 text-blue-500" />
                    {t.appointment.title}
                  </h2>
                  <p className="text-xs text-white/60 mt-1 font-semibold">
                    {vehicleTitle}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/5 text-white/50 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Cuerpo */}
            <div className="p-6">
              {isSuccess ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-5 border border-green-500/30">
                    <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-white mb-2">{t.appointment.success}</h3>
                  <p className="text-sm text-white/60 max-w-md mx-auto leading-relaxed font-medium">
                    {t.appointment.successMessage}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Tipo de cita */}
                  <div>
                    <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-3">
                      {t.appointment.appointmentType}
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {appointmentTypes.map((type) => {
                        const Icon = type.icon;
                        const isSelected = formData.appointmentType === type.value;
                        return (
                          <label
                            key={type.value}
                            className={`relative flex flex-col items-center justify-center gap-2 p-3.5 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                              isSelected
                                ? 'border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/10 text-white'
                                : 'border-white/5 bg-white/5 text-white/60 hover:border-white/10 hover:text-white'
                            }`}
                          >
                            <input
                              type="radio"
                              name="appointmentType"
                              value={type.value}
                              checked={isSelected}
                              onChange={handleInputChange}
                              className="sr-only"
                            />
                            <Icon className={`h-5 w-5 ${isSelected ? 'text-blue-400' : 'text-white/40'}`} />
                            <span className="text-[11px] font-bold text-center leading-tight">
                              {type.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Datos Personales */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">
                        <User className="inline h-3.5 w-3.5 mr-1 text-blue-500" />
                        {t.appointment.fullName}
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="input-field w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500 placeholder-white/30"
                        placeholder={currentLang === 'es' ? 'Tu nombre de pila' : currentLang === 'fr' ? 'Votre nom complet' : 'Your full name'}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">
                        <Phone className="inline h-3.5 w-3.5 mr-1 text-teal-500" />
                        {t.appointment.phone}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="input-field w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500 placeholder-white/30"
                        placeholder="+34 600 000 000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">
                      <Mail className="inline h-3.5 w-3.5 mr-1 text-indigo-500" />
                      {t.appointment.email}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="input-field w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500 placeholder-white/30"
                      placeholder="driver@autoelite.com"
                    />
                  </div>

                  {/* Fecha y Hora */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">
                        <Calendar className="inline h-3.5 w-3.5 mr-1 text-pink-500" />
                        {t.appointment.preferredDate}
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        min={getTomorrowDate()}
                        required
                        className="input-field w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">
                        <Clock className="inline h-3.5 w-3.5 mr-1 text-amber-500" />
                        {t.appointment.preferredTime}
                      </label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        required
                        className="input-field w-full px-4 py-3 bg-slate-900 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500"
                      >
                        <option value="">{currentLang === 'es' ? 'Seleccionar hora' : currentLang === 'fr' ? 'Choisir l\'heure' : 'Select time'}</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Ubicación */}
                  <div>
                    <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">
                      <MapPin className="inline h-3.5 w-3.5 mr-1 text-red-500" />
                      {t.appointment.location}
                    </label>
                    <select
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      required
                      className="input-field w-full px-4 py-3 bg-slate-900 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500"
                    >
                      <option value="">{currentLang === 'es' ? 'Seleccionar showroom o entrega' : currentLang === 'fr' ? 'Sélectionner un showroom' : 'Select Showroom / Delivery'}</option>
                      {locations.map((loc) => (
                        <option key={loc.value} value={loc.value}>
                          {loc.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Mensaje adicional */}
                  <div>
                    <label className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">
                      {t.appointment.additionalMessage}
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={3}
                      className="input-field w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500 placeholder-white/30 resize-none"
                      placeholder={currentLang === 'es' ? 'Ej: prefiero el contacto por WhatsApp...' : 'e.g., I prefer Whatsapp contact...'}
                    />
                  </div>

                  {/* Botonera */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/5">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 py-3.5 bg-slate-800 hover:bg-slate-700/80 text-white font-semibold text-sm rounded-xl transition-all duration-300 cursor-pointer"
                    >
                      {t.appointment.cancel}
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-blue-800 disabled:to-indigo-800 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-500/10 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          {t.appointment.sending}
                        </>
                      ) : (
                        t.appointment.schedule
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AppointmentModal;
