'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Eye, Calendar, Gauge, Fuel, MapPin, Star } from 'lucide-react';

interface VehicleCardProps {
  vehicle: {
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
  };
  index?: number;
}

const VehicleCard = ({ vehicle, index = 0 }: VehicleCardProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === vehicle.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? vehicle.images.length - 1 : prev - 1
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`car-card glass-effect rounded-2xl overflow-hidden group cursor-pointer ${
        vehicle.featured ? 'ring-2 ring-[var(--accent-color)] ring-opacity-50' : ''
      }`}
    >
      {/* Badge de destacado */}
      {vehicle.featured && (
        <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-gradient-to-r from-[var(--accent-color)] to-[var(--secondary-color)] text-black text-xs font-semibold rounded-full">
          Destacado
        </div>
      )}

      {/* Galería de imágenes */}
      <div className="relative h-64 overflow-hidden">
        <motion.div
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-full"
        >
          <Image
            src={vehicle.images[currentImageIndex]}
            alt={vehicle.title}
            fill
            className="object-cover"
          />
          
          {/* Overlay con gradiente */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>

        {/* Controles de navegación de imágenes */}
        {vehicle.images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70"
            >
              ‹
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70"
            >
              ›
            </button>
            
            {/* Indicadores de imagen */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
              {vehicle.images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(i);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === currentImageIndex 
                      ? 'bg-[var(--accent-color)]' 
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Botones de acción */}
        <div className="absolute top-4 right-4 flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
              isLiked 
                ? 'bg-red-500 text-white' 
                : 'bg-black/50 text-white hover:bg-black/70'
            }`}
          >
            <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all duration-300"
          >
            <Eye className="h-5 w-5" />
          </motion.button>
        </div>
      </div>

      {/* Información del vehículo */}
      <div className="p-6">
        {/* Título y precio */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-white mb-1 group-hover:gradient-text transition-all duration-300">
              {vehicle.title}
            </h3>
            <div className="flex items-center space-x-1 text-sm text-white/60">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span>{vehicle.rating}</span>
              <span>•</span>
              <MapPin className="h-4 w-4" />
              <span>{vehicle.location}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold gradient-text">
              €{vehicle.price.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Especificaciones */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="flex items-center space-x-2 text-sm text-white/80">
            <Calendar className="h-4 w-4 text-[var(--accent-color)]" />
            <span>{vehicle.year}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-white/80">
            <Gauge className="h-4 w-4 text-[var(--accent-color)]" />
            <span>{vehicle.mileage.toLocaleString()} km</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-white/80">
            <Fuel className="h-4 w-4 text-[var(--accent-color)]" />
            <span>{vehicle.fuel}</span>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-[var(--accent-color)] to-[var(--secondary-color)] text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-[var(--accent-color)]/25 transition-all duration-300"
          >
            Ver Detalles
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 glass-effect border border-[var(--accent-color)] text-[var(--accent-color)] font-semibold rounded-lg hover:bg-[var(--accent-color)] hover:text-black transition-all duration-300"
          >
            Contactar
          </motion.button>
        </div>
      </div>

      {/* Efecto de brillo en hover */}
      <motion.div
        initial={{ opacity: 0, x: '-100%' }}
        animate={{ 
          opacity: isHovered ? 1 : 0, 
          x: isHovered ? '100%' : '-100%' 
        }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
      />
    </motion.div>
  );
};

export default VehicleCard;

