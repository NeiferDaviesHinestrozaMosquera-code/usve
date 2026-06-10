import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Eye, Calendar, Gauge, Fuel, MapPin, Star } from 'lucide-react';
import { Lang, translations } from '../i18n';

export interface Vehicle {
  id: string;
  title: string;
  price: number;
  year: number;
  mileage: number;
  fuel: string;
  location: string;
  rating: number;
  images: string[];
  featured?: boolean;
  brand?: string;
  model?: string;
  color?: string;
  transmission?: string;
  engine?: string;
  description?: string;
  features?: string[];
}

interface VehicleCardProps {
  vehicle: Vehicle;
  index?: number;
  currentLang?: Lang;
  onOpenBooking?: (vId: string, vTitle: string) => void;
  onSelectVehicle?: (v: Vehicle) => void;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ 
  vehicle, 
  index = 0, 
  currentLang = 'es', 
  onOpenBooking,
  onSelectVehicle
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const t = translations[currentLang];

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === vehicle.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? vehicle.images.length - 1 : prev - 1
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => onSelectVehicle?.(vehicle)}
      className={`glass-effect rounded-2xl overflow-hidden group cursor-pointer relative ${
        vehicle.featured ? 'ring-2 ring-blue-500/50' : 'border border-white/10'
      }`}
    >
      {/* Badge de destacado */}
      {vehicle.featured && (
        <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs font-semibold rounded-full shadow-lg">
          {currentLang === 'es' ? 'Destacado' : currentLang === 'fr' ? 'Sélectionné' : 'Featured'}
        </div>
      )}

      {/* Galería de imágenes */}
      <div className="relative h-60 overflow-hidden">
        <motion.div
          animate={{ scale: isHovered ? 1.08 : 1 }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-full"
        >
          <img
            src={vehicle.images[currentImageIndex] || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600"}
            alt={vehicle.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Overlay gradiente */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>

        {/* Controles de navegación */}
        {vehicle.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-slate-950/50 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-slate-950/80"
            >
              &lsaquo;
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-slate-950/50 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-slate-950/80"
            >
              &rsaquo;
            </button>
            
            {/* Indicadores de imagen */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5 z-10">
              {vehicle.images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(i);
                  }}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    i === currentImageIndex 
                      ? 'bg-blue-500 w-3' 
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Botones de acción rápidos */}
        <div className="absolute top-4 right-4 flex space-x-2 z-20">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300 backdrop-blur-md ${
              isLiked 
                ? 'bg-red-500 text-white shadow-lg' 
                : 'bg-slate-950/40 text-white hover:bg-slate-950/60'
            }`}
          >
            <Heart className={`h-4.5 w-4.5 ${isLiked ? 'fill-current' : ''}`} />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectVehicle?.(vehicle);
            }}
            className="w-9 h-9 bg-slate-950/40 text-white rounded-full flex items-center justify-center hover:bg-slate-950/60 backdrop-blur-md"
          >
            <Eye className="h-4.5 w-4.5" />
          </motion.button>
        </div>
      </div>

      {/* Información del Vehículo */}
      <div className="p-5 flex flex-col justify-between flex-1">
        <div>
          {/* Título y Valoración */}
          <div className="flex justify-between items-start gap-2 mb-3">
            <h3 className="text-[17px] font-bold text-white group-hover:text-blue-400 transition-colors duration-300 line-clamp-1">
              {vehicle.title}
            </h3>
            <div className="flex items-center space-x-1 shrink-0 px-2 py-0.5 bg-slate-800/60 text-yellow-400 text-xs font-semibold rounded-md border border-white/5">
              <Star className="h-3 w-3 fill-current" />
              <span>{vehicle.rating.toFixed(1)}</span>
            </div>
          </div>

          {/* Precio y Localidad */}
          <div className="flex justify-between items-baseline mb-4">
            <span className="text-[20px] font-extrabold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              €{vehicle.price.toLocaleString()}
            </span>
            <span className="text-xs text-white/50 flex items-center gap-1">
              <MapPin className="h-3 w-3 text-blue-500" />
              {t.locations[vehicle.location.toLowerCase() as keyof typeof t.locations] || vehicle.location}
            </span>
          </div>

          {/* Características Técnicas rápidas */}
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-white/5 mb-5 text-[11px] font-medium text-white/70">
            <div className="flex flex-col items-center gap-1 py-1 px-1.5 bg-white/5 rounded-lg border border-white/5">
              <Calendar className="h-3.5 w-3.5 text-blue-500" />
              <span>{vehicle.year}</span>
            </div>
            <div className="flex flex-col items-center gap-1 py-1 px-1.5 bg-white/5 rounded-lg border border-white/5">
              <Gauge className="h-3.5 w-3.5 text-blue-400" />
              <span>{vehicle.mileage.toLocaleString()} km</span>
            </div>
            <div className="flex flex-col items-center gap-1 py-1 px-1.5 bg-white/5 rounded-lg border border-white/5">
              <Fuel className="h-3.5 w-3.5 text-indigo-400" />
              <span className="truncate max-w-full">
                {t.fuel[vehicle.fuel.toLowerCase() as keyof typeof t.fuel] || vehicle.fuel}
              </span>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectVehicle?.(vehicle);
            }}
            className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700/80 text-white/90 font-semibold text-xs rounded-xl border border-white/5 transition-colors duration-300"
          >
            {t.vehicles.viewDetails}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => {
              e.stopPropagation();
              onOpenBooking?.(vehicle.id, vehicle.title);
            }}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md hover:shadow-blue-500/20 shadow-blue-500/10 transition-all duration-300 cursor-pointer"
          >
            {t.vehicles.scheduleAppointment}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default VehicleCard;
