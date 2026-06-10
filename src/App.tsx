import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Car, 
  MapPin, 
  Gauge, 
  Fuel, 
  Clock, 
  Sparkles, 
  Search, 
  Star, 
  AlertCircle,
  TrendingUp,
  CreditCard,
  Phone,
  Mail,
  User,
  CheckCircle,
  HelpCircle,
  ArrowRight
} from 'lucide-react';

import { Lang, translations } from './i18n';
import Header from './components/Header';
import Hero from './components/Hero';
import VehicleCard, { Vehicle } from './components/VehicleCard';
import AnimatedSection from './components/AnimatedSection';
import AnimeSection from './components/AnimeSection';
import AppointmentModal from './components/AppointmentModal';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [lang, setLang] = useState<Lang>('es');
  const [activeView, setActiveView] = useState<string>('home');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  
  // Estados de Búsqueda y Filtros
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState<number>(60000);
  const [selectedFuel, setSelectedFuel] = useState<string>('all');
  
  // Reserva de citas
  const [bookingVehicle, setBookingVehicle] = useState<{ id: string; title: string } | null>(null);
  
  // Vehículo seleccionado en detalle
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  
  // Estado del Formulario Vender
  const [sellForm, setSellForm] = useState({
    brand: '',
    model: '',
    price: '',
    year: '',
    mileage: '',
    fuel: 'Gasoline',
    location: 'Madrid',
    engine: '',
    transmission: 'Automatic',
    color: '',
    description: '',
    imageLink: '',
    features: ''
  });
  const [sellSuccess, setSellSuccess] = useState(false);

  // Estado del Simulador Financiero
  const [financeCalc, setFinanceCalc] = useState({
    carPrice: 35000,
    downPayment: 7000,
    termMonths: 48,
    interestRate: 5.9
  });
  const [preApproveSuccess, setPreApproveSuccess] = useState(false);

  const t = translations[lang];

  // Sincronizar catálogo con LocalStorage
  const loadCatalog = () => {
    const stored = localStorage.getItem('vehicles');
    if (stored) {
      setVehicles(JSON.parse(stored));
    } else {
      // Si no existe, el admin lo inicializa automáticamente
      // Forzamos el montaje del panel brevemente para gatillar o cargamos el fallback idéntico
      const defaultVehicles: Vehicle[] = [
        {
          id: '1',
          title: 'BMW X5 xDrive30d',
          price: 45000,
          year: 2020,
          mileage: 45000,
          fuel: 'Diesel',
          location: 'Madrid',
          rating: 4.8,
          images: [
            'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=600',
            'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600'
          ],
          featured: true,
          brand: 'BMW',
          model: 'X5',
          color: 'Sophisto Grey',
          transmission: 'Automatic',
          engine: '3.0L inline-6 TwinPower Turbo Diesel',
          description: 'SUV de lujo en estado impecable. Equipado con tapicería de cuero Vernasca, techo solar panorámico, sistema de sonido Harman Kardon, suspensión neumática adaptativa y faros BMW Laserlight.',
          features: ['GPS', 'Tapicería Cuero', 'Techo Solar', 'Cámara 360°', 'Asientos Calefactables']
        },
        {
          id: '2',
          title: 'Audi A4 Avant 40 TFSI',
          price: 32000,
          year: 2019,
          mileage: 62000,
          fuel: 'Gasoline',
          location: 'Barcelona',
          rating: 4.6,
          images: [
            'https://images.unsplash.com/photo-1606830217094-1103597d53b4?q=80&w=600',
            'https://images.unsplash.com/photo-1486496146582-9ffcd0b2b2b7?q=80&w=600'
          ],
          featured: false,
          brand: 'Audi',
          model: 'A4',
          color: 'Glacier White metallic',
          transmission: 'Automatic S-tronic',
          engine: '2.0L 4-cylinder Turbocharged Gasoline',
          description: 'Familiar dinámico, polivalente y de gran confort. Equipamiento destacado: cuadro digital Audi Virtual Cockpit, portón trasero eléctrico, faros Matrix LED, climatizador de 3 zonas y llantas S-line de 18".',
          features: ['Audi Virtual Cockpit', 'Faros Matrix LED', 'Climatizador 3 zonas', 'Control de Crucero']
        },
        {
          id: '3',
          title: 'Mercedes-Benz C-Class C200d',
          price: 38000,
          year: 2021,
          mileage: 28000,
          fuel: 'Hybrid',
          location: 'Valencia',
          rating: 4.9,
          images: [
            'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=600',
            'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600'
          ],
          featured: true,
          brand: 'Mercedes-Benz',
          model: 'Clase C',
          color: 'Obsidian Black',
          transmission: 'Automatic 9G-TRONIC',
          engine: '2.0L 4-cylinder Diesel con tecnología EQ Boost microhíbrida',
          description: 'Berlina deportiva con etiqueta ambiental ECO. Incluye el paquete deportivo exterior e interior AMG Line, pantalla central de 11.9 pulgadas, iluminación ambiental premium y faros High Performance LED.',
          features: ['Paquete AMG Line', 'Pantalla central 11.9"', 'Etiqueta ECO', 'Sensor de ángulo muerto']
        },
        {
          id: '4',
          title: 'Volkswagen Golf GTI Performance',
          price: 28000,
          year: 2020,
          mileage: 35000,
          fuel: 'Gasoline',
          location: 'Seville',
          rating: 4.7,
          images: [
            'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=600',
            'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=600'
          ],
          featured: false,
          brand: 'Volkswagen',
          model: 'Golf GTI',
          color: 'Tornado Red',
          transmission: 'Automatic DSG 7',
          engine: '2.0L TSI de 4 cilindros turbocargado de 245 CV',
          description: 'El compacto hot hatch de referencia global en versión de rendimiento óptimo. Diferencial de deslizamiento limitado mecánico, suspensión adaptativa DCC, llantas Pretoria de 19 pulgadas y cuadro digital Active Info Display.',
          features: ['Bloqueo Diferencial', 'DCC Suspensión adaptativa', 'Active Info Display', 'Llantas Pretoria 19"']
        }
      ];
      localStorage.setItem('vehicles', JSON.stringify(defaultVehicles));
      setVehicles(defaultVehicles);
    }
  };

  useEffect(() => {
    loadCatalog();
  }, [activeView]);

  // Manejar el submit de publicación rápida
  const handlePublishSell = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sellForm.brand || !sellForm.model || !sellForm.price) return;

    const newId = Date.now().toString();
    const formattedTitle = `${sellForm.brand} ${sellForm.model}`;
    const featuresList = sellForm.features
      ? sellForm.features.split(',').map(s => s.trim()).filter(Boolean)
      : ['ABS', 'Airbags', 'Aire Acondicionado'];

    const newVehicle: Vehicle = {
      id: newId,
      title: formattedTitle,
      brand: sellForm.brand,
      model: sellForm.model,
      price: Number(sellForm.price),
      year: Number(sellForm.year || 2021),
      mileage: Number(sellForm.mileage || 15000),
      fuel: sellForm.fuel,
      location: sellForm.location,
      rating: 5.0,
      transmission: sellForm.transmission,
      engine: sellForm.engine || '1.5L EcoBoost',
      color: sellForm.color || 'Gris metalizado',
      description: sellForm.description || 'Vehículo revisado recientemente en excelentes condiciones generales.',
      images: [sellForm.imageLink || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600'],
      features: featuresList,
      featured: false
    };

    const updated = [newVehicle, ...vehicles];
    localStorage.setItem('vehicles', JSON.stringify(updated));
    setVehicles(updated);
    
    setSellSuccess(true);
    setTimeout(() => {
      setSellSuccess(false);
      setSellForm({
        brand: '',
        model: '',
        price: '',
        year: '',
        mileage: '',
        fuel: 'Gasoline',
        location: 'Madrid',
        engine: '',
        transmission: 'Automatic',
        color: '',
        description: '',
        imageLink: '',
        features: ''
      });
      // Navegamos al catálogo para ver su coche publicado!
      setActiveView('vehicles');
    }, 2500);
  };

  // Cálculo cuotas simulador
  const calculateFees = () => {
    const principal = financeCalc.carPrice - financeCalc.downPayment;
    if (principal <= 0) return 0;
    const monthlyRate = (financeCalc.interestRate / 100) / 12;
    const months = financeCalc.termMonths;
    const fee = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(fee || 0);
  };

  const handlePreApprove = () => {
    setPreApproveSuccess(true);
    setTimeout(() => {
      setPreApproveSuccess(false);
    }, 4000);
  };

  // Filtrado de vehículos
  const filteredVehicles = vehicles.filter((v) => {
    const matchesSearch = searchQuery
      ? v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.model?.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    const matchesLocation = selectedLocation
      ? v.location.toLowerCase() === selectedLocation.toLowerCase()
      : true;

    const matchesCategory = selectedCategory && selectedCategory !== 'all'
      ? (selectedCategory === 'sports' && (v.brand === 'BMW' || v.brand === 'Volkswagen' || v.brand === 'Mercedes-Benz' || v.brand === 'Porsche')) ||
        (selectedCategory === 'suv' && v.brand === 'BMW') ||
        (selectedCategory === 'sedan' && (v.brand === 'Audi' || v.brand === 'Mercedes-Benz'))
      : true;

    const matchesPrice = v.price <= priceRange;

    const matchesFuel = selectedFuel && selectedFuel !== 'all'
      ? v.fuel.toLowerCase() === selectedFuel.toLowerCase()
      : true;

    return matchesSearch && matchesLocation && matchesCategory && matchesPrice && matchesFuel;
  });

  const featuredVehicles = vehicles.filter(v => v.featured);

  return (
    <div className="min-h-screen text-white bg-slate-950 font-sans leading-relaxed selection:bg-blue-500 selection:text-white">
      
      {/* Cabezal */}
      <Header 
        currentLang={lang} 
        onChangeLang={setLang} 
        activeView={activeView} 
        onChangeView={(view) => {
          setActiveView(view);
          setSelectedCategory('all');
          setSearchQuery('');
          setSelectedLocation('');
        }}
      />

      {/* Vistas Dinámicas */}
      <main className="min-h-screen text-slate-100">
        <AnimatePresence mode="wait">
          
          {/* VISTA 1: INICIO (HOME) */}
          {activeView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero 
                currentLang={lang} 
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                onSearch={(query, loc) => {
                  setSearchQuery(query);
                  setSelectedLocation(loc);
                  setActiveView('vehicles'); // Salta directamente al inventario de búsqueda
                }}
              />

              {/* Showcase de Vehículos Destacados */}
              <section className="py-20 bg-slate-900/60 border-t border-white/5 relative">
                <div className="container mx-auto px-4 md:px-6 lg:px-8">
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
                    <div>
                      <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full mb-3">
                        <Sparkles className="h-3.5 w-3.5 text-blue-400 animate-pulse" />
                        <span className="text-[10px] font-extrabold text-blue-400 uppercase tracking-widest">
                          {t.vehicles.featured}
                        </span>
                      </div>
                      <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
                        {lang === 'es' ? 'Colección' : 'Premium'}{' '}
                        <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                          {t.vehicles.featuredHighlight}
                        </span>
                      </h2>
                      <p className="text-white/50 text-xs md:text-sm max-w-xl mt-1.5 font-medium leading-relaxed">
                        {t.vehicles.featuredDescription}
                      </p>
                    </div>
                    
                    <button
                      onClick={() => setActiveView('vehicles')}
                      className="px-5 py-3 bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all duration-300 group cursor-pointer"
                    >
                      <span>{t.vehicles.viewAll}</span>
                      <ArrowRight className="h-4 w-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {featuredVehicles.length > 0 ? (
                      featuredVehicles.slice(0, 4).map((v, idx) => (
                        <VehicleCard
                          key={v.id}
                          vehicle={v}
                          index={idx}
                          currentLang={lang}
                          onOpenBooking={(vId, vTitle) => setBookingVehicle({ id: vId, title: vTitle })}
                          onSelectVehicle={setSelectedVehicle}
                        />
                      ))
                    ) : (
                      <div className="col-span-full py-12 text-center text-white/40">
                        {lang === 'es' ? 'No hay vehículos destacados en este momento.' : 'No featured vehicles available.'}
                      </div>
                    )}
                  </div>
                </div>
              </section>

              <AnimatedSection currentLang={lang} />
              <AnimeSection currentLang={lang} />
            </motion.div>
          )}

          {/* VISTA 2: VEHÍCULOS (CATÁLOGO COMPLETO) */}
          {activeView === 'vehicles' && (
            <motion.div
              key="vehicles"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="container mx-auto px-4 md:px-6 lg:px-8 pt-28 pb-20"
            >
              <div className="text-center lg:text-left mb-12">
                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                  {lang === 'es' ? 'Catálogo de' : 'Automobile'}{' '}
                  <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                    {lang === 'es' ? 'Vehículos Disponibles' : 'Showroom Inventory'}
                  </span>
                </h1>
                <p className="text-white/50 text-xs md:text-sm mt-2 max-w-xl">
                  {lang === 'es' 
                    ? 'Explora las mejores marcas y peritajes garantizados para tu tranquilidad.' 
                    : 'Explore highly vetted premium models with immediate paperwork support.'}
                </p>
              </div>

              {/* Sidebar layout con filtros */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Panel de Filtros */}
                <div className="lg:col-span-3 space-y-6">
                  <div className="glass-effect rounded-2xl p-5 border border-white/5 space-y-6 sticky top-24">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-3 border-b border-white/5 flex items-center gap-2">
                       <TrendingUp className="h-4 w-4 text-blue-500" />
                       <span>{lang === 'es' ? 'Filtros de Búsqueda' : 'Search Refinements'}</span>
                    </h3>

                    {/* Búsqueda */}
                    <div>
                      <label className="block text-[11px] font-bold text-white/50 uppercase mb-2">Buscar libre</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 placeholder-white/30"
                          placeholder="Audi, BMW..."
                        />
                        <Search className="absolute right-3 top-2.5 h-3.5 w-3.5 text-white/30" />
                      </div>
                    </div>

                    {/* Rango de Precio */}
                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-white/50 uppercase mb-2">
                        <span>Precio Máx</span>
                        <span className="text-blue-400 font-extrabold">€{priceRange.toLocaleString()}</span>
                      </div>
                      <input
                        type="range"
                        min="20000"
                        max="60000"
                        step="1000"
                        value={priceRange}
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                    </div>

                    {/* Combustible */}
                    <div>
                      <label className="block text-[11px] font-bold text-white/50 uppercase mb-2">Combustible</label>
                      <select
                        value={selectedFuel}
                        onChange={(e) => setSelectedFuel(e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                      >
                        <option value="all">Ver Todos</option>
                        <option value="Gasoline">{t.fuel.gasoline}</option>
                        <option value="Diesel">{t.fuel.diesel}</option>
                        <option value="Hybrid">{t.fuel.hybrid}</option>
                        <option value="Electric">{t.fuel.electric}</option>
                      </select>
                    </div>

                    {/* Ubicaciones */}
                    <div>
                      <label className="block text-[11px] font-bold text-white/50 uppercase mb-2">Sede</label>
                      <select
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                      >
                        <option value="">Cualquier Ciudad</option>
                        <option value="Madrid">Madrid</option>
                        <option value="Barcelona">Barcelona</option>
                        <option value="Valencia">Valencia</option>
                        <option value="Sevilla">Sevilla</option>
                      </select>
                    </div>

                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedLocation('');
                        setSelectedCategory('all');
                        setPriceRange(60000);
                        setSelectedFuel('all');
                      }}
                      className="w-full py-2.5 bg-slate-800 hover:bg-slate-700/80 text-white font-bold text-xs rounded-xl border border-white/5 transition-all cursor-pointer"
                    >
                      {lang === 'es' ? 'Restablecer Filtros' : 'Reset Filters'}
                    </button>
                  </div>
                </div>

                {/* Grid de Resultados */}
                <div className="lg:col-span-9">
                  {filteredVehicles.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {filteredVehicles.map((v, idx) => (
                        <VehicleCard
                          key={v.id}
                          vehicle={v}
                          index={idx}
                          currentLang={lang}
                          onOpenBooking={(vId, vTitle) => setBookingVehicle({ id: vId, title: vTitle })}
                          onSelectVehicle={setSelectedVehicle}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-20 bg-slate-900 rounded-3xl border border-white/5">
                      <AlertCircle className="h-10 w-10 text-white/30 mx-auto mb-4" />
                      <h3 className="text-lg font-bold text-white mb-1">No se hallaron vehículos</h3>
                      <p className="text-white/50 text-xs font-semibold">
                        Intenta ajustar los parámetros de búsqueda o de precio máximo.
                      </p>
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          )}

          {/* VISTA 3: VENDER (PUBLISH OWN VEHICLE) */}
          {activeView === 'sell' && (
            <motion.div
              key="sell"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="container mx-auto px-4 md:px-6 lg:px-8 pt-28 pb-20"
            >
              <div className="max-w-3xl mx-auto">
                <div className="text-center mb-10">
                  <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                    {t.navigation.publishVehicle}
                  </h1>
                  <p className="text-white/50 text-xs md:text-sm mt-2">
                    {lang === 'es' 
                      ? 'Tasación instantánea. Tu coche expuesto frente a millares de compradores en renders de alta gama.' 
                      : 'Showcase your automobile in front of thousands of daily verified visual buyers.'}
                  </p>
                </div>

                {sellSuccess ? (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="glass-effect rounded-2xl p-8 border border-green-500/20 text-center py-16"
                  >
                    <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-5 border border-green-500/20 text-green-400">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">¡Coche Registrado Exitosamente!</h3>
                    <p className="text-white/60 text-sm max-w-md mx-auto">
                      Hemos dado de alta tu vehículo en nuestro sistema de inventarios local. Redireccionando para inspeccionarlo en el escaparate...
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handlePublishSell} className="glass-effect rounded-2xl p-6 md:p-8 border border-white/5 space-y-6 shadow-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Marca</label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500 placeholder-white/30"
                          placeholder="Porsche"
                          value={sellForm.brand}
                          onChange={(e) => setSellForm({ ...sellForm, brand: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Modelo</label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500 placeholder-white/30"
                          placeholder="Taycan 4S"
                          value={sellForm.model}
                          onChange={(e) => setSellForm({ ...sellForm, model: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Precio (€)</label>
                        <input
                          type="number"
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500"
                          placeholder="55000"
                          value={sellForm.price}
                          onChange={(e) => setSellForm({ ...sellForm, price: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Año</label>
                        <input
                          type="number"
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500"
                          placeholder="2021"
                          value={sellForm.year}
                          onChange={(e) => setSellForm({ ...sellForm, year: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Kilómetros (km)</label>
                        <input
                          type="number"
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500"
                          placeholder="18000"
                          value={sellForm.mileage}
                          onChange={(e) => setSellForm({ ...sellForm, mileage: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Combustible</label>
                        <select
                          className="w-full px-4 py-3 bg-slate-900 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500"
                          value={sellForm.fuel}
                          onChange={(e) => setSellForm({ ...sellForm, fuel: e.target.value })}
                        >
                          <option value="Gasoline">Gasolina</option>
                          <option value="Diesel">Diésel</option>
                          <option value="Hybrid">Híbrido</option>
                          <option value="Electric">Eléctrico</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Ubicación de Sede</label>
                        <select
                          className="w-full px-4 py-3 bg-slate-900 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500"
                          value={sellForm.location}
                          onChange={(e) => setSellForm({ ...sellForm, location: e.target.value })}
                        >
                          <option value="Madrid">Madrid</option>
                          <option value="Barcelona">Barcelona</option>
                          <option value="Valencia">Valencia</option>
                          <option value="Sevilla">Sevilla</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Transmisión</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500"
                          placeholder="Automática S-Tronic"
                          value={sellForm.transmission}
                          onChange={(e) => setSellForm({ ...sellForm, transmission: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Color carrocería</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500"
                          placeholder="Gris Pizarra metalizado"
                          value={sellForm.color}
                          onChange={(e) => setSellForm({ ...sellForm, color: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Imagen URL de Portada</label>
                      <input
                        type="url"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500 placeholder-white/30"
                        placeholder="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80"
                        value={sellForm.imageLink}
                        onChange={(e) => setSellForm({ ...sellForm, imageLink: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Equipamiento destacado (separados por coma)</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500 placeholder-white/30"
                        placeholder="Techo panorámico, Faros LED, Control de carril"
                        value={sellForm.features}
                        onChange={(e) => setSellForm({ ...sellForm, features: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Descripción comercial del coche</label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-blue-500 placeholder-white/30 resize-none"
                        placeholder="Escribe aquí los extras, historial de peritajes y cualquier detalle..."
                        value={sellForm.description}
                        onChange={(e) => setSellForm({ ...sellForm, description: e.target.value })}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-blue-500/10 cursor-pointer"
                    >
                      {lang === 'es' ? 'Publicar Vehículo Ahora' : 'Publish My Automobile'}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}

          {/* VISTA 4: FINANCIACIÓN (CALCULATOR) */}
          {activeView === 'financing' && (
            <motion.div
              key="financing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="container mx-auto px-4 md:px-6 lg:px-8 pt-28 pb-20"
            >
              <div className="max-w-4xl mx-auto space-y-10">
                <div className="text-center">
                  <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                    {lang === 'es' ? 'Simulación de' : 'Automobile'}{' '}
                    <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                      {lang === 'es' ? 'Financiación Flexible' : 'Financing & Loan Rates'}
                    </span>
                  </h1>
                  <p className="text-white/50 text-xs md:text-sm mt-2">
                    Preaprueba tu crédito de forma completamente digital e instantánea, con tasas fijas preferenciales.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Simulador */}
                  <div className="lg:col-span-7 bg-slate-900 border border-white/5 rounded-2xl p-6 space-y-6 shadow-2xl">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-3 border-b border-white/5 flex items-center gap-2">
                      <CreditCard className="h-4.5 w-4.5 text-blue-500" />
                      Ajuste de parámetros
                    </h3>

                    <div className="space-y-4">
                      {/* Precio del Coche */}
                      <div>
                        <div className="flex justify-between text-xs text-white/50 font-bold mb-2">
                          <span>Valor del vehículo</span>
                          <span className="text-white">€{financeCalc.carPrice.toLocaleString()}</span>
                        </div>
                        <input
                          type="range"
                          min="15000"
                          max="80000"
                          step="1000"
                          value={financeCalc.carPrice}
                          onChange={(e) => setFinanceCalc({ ...financeCalc, carPrice: Number(e.target.value) })}
                          className="w-full accent-blue-500"
                        />
                      </div>

                      {/* Entrada */}
                      <div>
                        <div className="flex justify-between text-xs text-white/50 font-bold mb-2">
                          <span>Entrada inicial</span>
                          <span className="text-white">€{financeCalc.downPayment.toLocaleString()}</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max={financeCalc.carPrice - 5000}
                          step="500"
                          value={financeCalc.downPayment}
                          onChange={(e) => setFinanceCalc({ ...financeCalc, downPayment: Number(e.target.value) })}
                          className="w-full accent-blue-500"
                        />
                      </div>

                      {/* Plazo */}
                      <div>
                        <label className="block text-xs text-white/50 font-bold mb-2">Plazo amortización</label>
                        <select
                          value={financeCalc.termMonths}
                          onChange={(e) => setFinanceCalc({ ...financeCalc, termMonths: Number(e.target.value) })}
                          className="w-full px-4 py-3 bg-slate-950 border border-white/10 rounded-xl text-white text-xs font-bold"
                        >
                          <option value={24}>24 Meses (2 años)</option>
                          <option value={36}>36 Meses (3 años)</option>
                          <option value={48}>48 Meses (4 años)</option>
                          <option value={60}>60 Meses (5 años)</option>
                          <option value={72}>72 Meses (6 años)</option>
                          <option value={84}>84 Meses (7 años)</option>
                        </select>
                      </div>

                      {/* Tasa fija */}
                      <div>
                        <div className="flex justify-between text-xs text-white/50 font-bold mb-2">
                          <span>Tasa de Interés nominal (T.I.N.)</span>
                          <span className="text-white">{financeCalc.interestRate}%</span>
                        </div>
                        <input
                          type="range"
                          min="3.9"
                          max="9.9"
                          step="0.1"
                          value={financeCalc.interestRate}
                          onChange={(e) => setFinanceCalc({ ...financeCalc, interestRate: Number(e.target.value) })}
                          className="w-full accent-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Resultados y Preaprobación */}
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <div className="glass-effect rounded-2xl p-6 border border-white/10 text-center space-y-4 shadow-2xl relative overflow-hidden">
                      {/* Ambient lines */}
                      <div className="absolute inset-0 bg-blue-500/5 blur-2xl -z-10 pointer-events-none" />

                      <p className="text-[11px] font-extrabold text-blue-400 uppercase tracking-widest">
                        Tu Tarifa mensual estimada
                      </p>
                      
                      <div className="text-4xl md:text-5xl font-black text-white leading-none">
                        €{calculateFees()}
                        <span className="text-xs text-white/40 font-bold pl-1">/ mes</span>
                      </div>

                      <div className="h-px bg-white/5 w-full" />

                      <div className="text-left text-[11px] text-white/60 space-y-2 font-semibold">
                        <div className="flex justify-between">
                          <span>Importe Financiado:</span>
                          <span className="text-white">€{(financeCalc.carPrice - financeCalc.downPayment).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total meses:</span>
                          <span className="text-white">{financeCalc.termMonths} meses</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Comisión de apertura:</span>
                          <span className="text-green-400">€0 (Gratis)</span>
                        </div>
                      </div>
                    </div>

                    {preApproveSuccess ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-5 bg-green-500/10 text-green-400 border border-green-500/20 rounded-2xl text-center flex flex-col items-center gap-2"
                      >
                        <CheckCircle className="h-7 w-7 text-green-400 shrink-0" />
                        <div>
                          <h4 className="font-bold text-sm text-white">¡Crédito Pre-Aprobado!</h4>
                          <p className="text-[11px] text-white/60 mt-1 leading-relaxed">
                            Hemos verificado tu perfil solvencia inicial de forma automática. Un asesor de AutoElite se pondrá en contacto contigo en breve.
                          </p>
                        </div>
                      </motion.div>
                    ) : (
                      <button
                        onClick={handlePreApprove}
                        className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-lg shadow-blue-500/15 cursor-pointer leading-tight"
                      >
                        Preaprobación de Crédito Inmediata
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* VISTA 5: CONTACTO (CONTACT US) */}
          {activeView === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="container mx-auto px-4 md:px-6 lg:px-8 pt-28 pb-20"
            >
              <div className="max-w-4xl mx-auto space-y-12">
                <div className="text-center">
                  <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                    {lang === 'es' ? 'Nuestras Sedes y' : 'Showrooms & '}{' '}
                    <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                      {lang === 'es' ? 'Canales de Contacto' : 'Location channels'}
                    </span>
                  </h1>
                  <p className="text-white/50 text-xs md:text-sm mt-2">
                    Visita nuestros Showrooms boutique o contáctanos por canales digitales para soporte pericial.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Información Sedes */}
                  <div className="space-y-6">
                    <div className="glass-effect p-6 rounded-2xl border border-white/5 space-y-4 shadow-xl">
                      <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-blue-500" />
                        Sede Central Madrid Centro
                      </h3>
                      <p className="text-white/60 text-xs md:text-sm font-medium leading-relaxed">
                        Paseo de la Castellana 120, Madrid, España.<br />
                        Asistencia pericial: +34 91 234 56 78<br />
                        Horario: Lunes a Sábado de 09:00 a 20:00.
                      </p>
                    </div>

                    <div className="glass-effect p-6 rounded-2xl border border-white/5 space-y-4 shadow-xl">
                      <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-indigo-500" />
                        Sede Cataluña Barcelona
                      </h3>
                      <p className="text-white/60 text-xs md:text-sm font-medium leading-relaxed">
                        Avinguda Diagonal 400, Barcelona, España.<br />
                        Asistencia pericial: +34 93 456 78 90<br />
                        Horario: Lunes a Sábado de 09:00 a 20:00.
                      </p>
                    </div>

                    <div className="glass-effect p-6 rounded-2xl border border-white/5 space-y-4 shadow-xl">
                      <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-teal-400" />
                        Canales Generales
                      </h3>
                      <div className="space-y-2 text-xs md:text-sm font-medium text-white/70">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4.5 w-4.5 text-blue-500" />
                          <span>soporte@autoelite3d.com</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4.5 w-4.5 text-green-400" />
                          <span>+34 900 123 456 (Soporte Gratuito)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Formulario Consulta */}
                  <form onSubmit={(e) => { e.preventDefault(); alert(lang === 'es' ? 'Mensaje recibido. Responderemos en menos de 2h.' : 'Message received.'); }} className="glass-effect p-6 md:p-8 rounded-2xl border border-white/5 space-y-5 shadow-xl">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-3 border-b border-white/5">
                      Enviar Mensaje Directo
                    </h3>
                    
                    <div>
                      <label className="block text-xs text-white/60 font-bold mb-2">Nombre completo</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-xs font-semibold focus:outline-none focus:border-blue-500 placeholder-white/30"
                        placeholder="Ej: David García"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-white/60 font-bold mb-2">Correo electrónico</label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-xs font-semibold focus:outline-none focus:border-blue-500 placeholder-white/30"
                        placeholder="david@correo.com"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-white/60 font-bold mb-2">Mensaje libre</label>
                      <textarea
                        rows={4}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-xs font-semibold focus:outline-none focus:border-blue-500 placeholder-white/30 resize-none"
                        placeholder="Escribe tu consulta y nos comunicaremos contigo de inmediato..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                    >
                      {lang === 'es' ? 'Enviar Consulta' : 'Send Message'}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          )}

          {/* VISTA 6: ADMIN PANEL */}
          {activeView === 'admin' && (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="container mx-auto px-4 md:px-6 lg:px-8 pt-28 pb-20"
            >
              <div className="mb-8 text-center lg:text-left">
                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                  {lang === 'es' ? 'Panel de Control' : 'Admin Control'}{' '}
                  <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                    {lang === 'es' ? 'Administración' : 'Center Hub'}
                  </span>
                </h1>
                <p className="text-white/50 text-xs md:text-sm mt-1">
                  Gestiona el catálogo de vehículos, los slides configurables del carrusel, enlaces de redes sociales periciales y citas de clientes.
                </p>
              </div>

              <AdminPanel currentLang={lang} onRefreshVehicles={loadCatalog} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* DETALLES DEL VEHÍCULO: MODAL FLOTANTE EXCLUSIVO */}
      <AnimatePresence>
        {selectedVehicle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 overflow-y-auto"
            onClick={() => setSelectedVehicle(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Botón cerrar */}
              <button
                onClick={() => setSelectedVehicle(null)}
                className="absolute top-6 right-6 p-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl border border-white/5 transition-colors cursor-pointer"
              >
                Cerrar x
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-6">
                {/* Imagen */}
                <div>
                  <img
                    src={selectedVehicle.images[0]}
                    alt={selectedVehicle.title}
                    className="w-full aspect-video md:aspect-[4/3] object-cover rounded-2xl border border-white/5 shadow-xl"
                  />
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="p-4 bg-white/5 rounded-xl text-center border border-white/5 font-semibold">
                      <div className="text-[10px] text-white/50 uppercase">Precio</div>
                      <div className="text-xl font-extrabold text-blue-400 mt-1">€{selectedVehicle.price.toLocaleString()}</div>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl text-center border border-white/5 font-semibold">
                      <div className="text-[10px] text-white/50 uppercase">Combustible</div>
                      <div className="text-sm font-bold text-white mt-1.5">{selectedVehicle.fuel}</div>
                    </div>
                  </div>
                </div>

                {/* Detalles */}
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-black text-white leading-tight">{selectedVehicle.title}</h2>
                    <p className="text-blue-400 font-bold text-xs mt-1 uppercase">Sede de {selectedVehicle.location}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs md:text-sm font-extrabold pb-4 border-b border-white/5">
                    <div className="text-white/60">Año construcción: <strong className="text-white">{selectedVehicle.year}</strong></div>
                    <div className="text-white/60">Kilometraje: <strong className="text-white">{selectedVehicle.mileage.toLocaleString()} km</strong></div>
                    <div className="text-white/60">Transmisión: <strong className="text-white">{selectedVehicle.transmission || 'Automatic DSG'}</strong></div>
                    <div className="text-white/60">Motorización: <strong className="text-white">{selectedVehicle.engine || '2.0L Turbo'}</strong></div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Descripción del vehículo</h4>
                    <p className="text-white/60 text-xs md:text-sm leading-relaxed font-semibold">
                      {selectedVehicle.description}
                    </p>
                  </div>

                  {selectedVehicle.features && selectedVehicle.features.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Equipamiento tecnológico</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedVehicle.features.map((feat, id) => (
                          <span key={id} className="px-2.5 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-bold rounded-lg border border-blue-500/25">
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 flex gap-4">
                    <button
                      onClick={() => {
                        setSelectedVehicle(null);
                        setBookingVehicle({ id: selectedVehicle.id, title: selectedVehicle.title });
                      }}
                      className="flex-1 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer"
                    >
                      {t.vehicles.scheduleAppointment}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL RESERVAR CITA INTERACTIVO */}
      {bookingVehicle && (
        <AppointmentModal
          isOpen={!!bookingVehicle}
          onClose={() => setBookingVehicle(null)}
          vehicleTitle={bookingVehicle.title}
          vehicleId={bookingVehicle.id}
          currentLang={lang}
        />
      )}

      {/* FOOTER PREMIUM COMPLETO */}
      <footer className="bg-slate-950 border-t border-white/5 py-12 md:py-16 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center md:text-left">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <div className="p-2 bg-blue-600 rounded-xl text-white">
                  <Car className="h-4.5 w-4.5" />
                </div>
                <span className="text-base font-black text-white">AutoElite</span>
              </div>
              <p className="text-white/40 text-[11px] leading-relaxed max-w-xs mx-auto md:mx-0">
                La forma moderna de comprar y vender vehículos usados. Visualizaciones 3D interactivas, peritajes exhaustivos y de total confianza.
              </p>
            </div>
            
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Secciones</h4>
              <ul className="space-y-2 text-xs text-white/50">
                <li><button onClick={() => setActiveView('home')} className="hover:text-blue-400">Inicio</button></li>
                <li><button onClick={() => setActiveView('vehicles')} className="hover:text-blue-400">Catálogo general</button></li>
                <li><button onClick={() => setActiveView('sell')} className="hover:text-blue-400">Vender coche</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Soporte</h4>
              <ul className="space-y-2 text-xs text-white/50">
                <li><button onClick={() => setActiveView('financing')} className="hover:text-blue-400">Planes financieros</button></li>
                <li><button onClick={() => setActiveView('contact')} className="hover:text-blue-400">Sedes y contacto</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Legal</h4>
              <p className="text-white/40 text-[11px] leading-relaxed">
                © 2026 AutoElite. Todos los derechos reservados. Las peritaciones 3D son simulaciones visuales garantizadas de soporte pericial.
              </p>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
