import Header from '@/components/Header';
import Hero from '@/components/Hero';
import VehicleCard from '@/components/VehicleCard';
import AnimatedSection from '@/components/AnimatedSection';
import AnimeSection from '@/components/AnimeSection';

// Datos de ejemplo para vehículos
const sampleVehicles = [
  {
    id: '1',
    title: 'BMW X5 xDrive30d',
    price: 45000,
    year: 2020,
    mileage: 45000,
    fuel: 'Diésel',
    location: 'Madrid',
    rating: 4.8,
    images: ['/images/N57tTFvYizP7.jpg', '/images/hQSZCHZ1X3Ra.webp'],
    featured: true,
  },
  {
    id: '2',
    title: 'Audi A4 Avant',
    price: 32000,
    year: 2019,
    mileage: 62000,
    fuel: 'Gasolina',
    location: 'Barcelona',
    rating: 4.6,
    images: ['/images/9jutZXntMccC.jpg', '/images/11dqnpkUFMoi.jpg'],
  },
  {
    id: '3',
    title: 'Mercedes-Benz C-Class',
    price: 38000,
    year: 2021,
    mileage: 28000,
    fuel: 'Híbrido',
    location: 'Valencia',
    rating: 4.9,
    images: ['/images/rgFHutQyv7NI.webp', '/images/Q3tuMi6ATkyF.jpg'],
  },
  {
    id: '4',
    title: 'Volkswagen Golf GTI',
    price: 28000,
    year: 2020,
    mileage: 35000,
    fuel: 'Gasolina',
    location: 'Sevilla',
    rating: 4.7,
    images: ['/images/eubDAdW9DmfQ.jpg', '/images/oSe3cBGjIbbp.jpg'],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      
      {/* Sección de vehículos destacados */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
              Vehículos <span className="gradient-text">Destacados</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Descubre nuestra selección de vehículos premium, cuidadosamente verificados 
              y listos para su nuevo propietario.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {sampleVehicles.map((vehicle, index) => (
              <VehicleCard 
                key={vehicle.id} 
                vehicle={vehicle} 
                index={index}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="btn-primary text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              Ver Todos los Vehículos
            </button>
          </div>
        </div>
      </section>

      {/* Sección de tecnología y animaciones */}
      <AnimatedSection />

      {/* Sección con animaciones de anime.js */}
      <AnimeSection />
    </main>
  );
}

