import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Car, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Upload, 
  Settings, 
  Users, 
  Calendar, 
  PlusCircle,
  Globe, 
  Shield, 
  Check,
  Info
} from 'lucide-react';
import { Lang, translations } from '../i18n';
import { Vehicle } from './VehicleCard';

interface SocialMedia {
  id: string;
  platform: string;
  url: string;
  icon: string;
  active: boolean;
}

interface CarouselItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  cta: string;
  active: boolean;
  order: number;
}

interface AdminPanelProps {
  currentLang?: Lang;
  onRefreshVehicles?: () => void;
}

const AdminPanel = ({ currentLang = 'es', onRefreshVehicles }: AdminPanelProps) => {
  const [activeTab, setActiveTab] = useState('vehicles');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [socialMedia, setSocialMedia] = useState<SocialMedia[]>([]);
  const [carouselItems, setCarouselItems] = useState<CarouselItem[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});
  
  const t = translations[currentLang];

  // Cargar datos persistidos en localStorage
  useEffect(() => {
    // 1. Cargar Vehículos
    const storedVehicles = localStorage.getItem('vehicles');
    if (storedVehicles) {
      setVehicles(JSON.parse(storedVehicles));
    } else {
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

    // 2. Cargar Redes Sociales
    const storedSocial = localStorage.getItem('socialMedia');
    if (storedSocial) {
      setSocialMedia(JSON.parse(storedSocial));
    } else {
      const defaultSocial = [
        { id: '1', platform: 'Facebook', url: 'https://facebook.com/autoelite', icon: 'facebook', active: true },
        { id: '2', platform: 'Instagram', url: 'https://instagram.com/autoelite3d', icon: 'instagram', active: true },
        { id: '3', platform: 'Twitter/X', url: 'https://twitter.com/autoelite3d', icon: 'twitter', active: true },
      ];
      localStorage.setItem('socialMedia', JSON.stringify(defaultSocial));
      setSocialMedia(defaultSocial);
    }

    // 3. Cargar Slides del Carrusel
    const storedCarousel = localStorage.getItem('carouselItems');
    if (storedCarousel) {
      setCarouselItems(JSON.parse(storedCarousel));
    } else {
      const defaultCarousel = [
        { id: '1', title: 'Vehículos Premium de Vanguardia', subtitle: 'Descubre nuestra colección exclusiva con renders interactivos en 3D.', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200', cta: 'Ver Colección', active: true, order: 1 },
        { id: '2', title: 'Financiación Flexible Inmediata', subtitle: 'Planes ajustados hasta 84 meses con tasas de interés ultrabajas.', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1200', cta: 'Calcular Plan', active: true, order: 2 }
      ];
      localStorage.setItem('carouselItems', JSON.stringify(defaultCarousel));
      setCarouselItems(defaultCarousel);
    }

    // 4. Cargar Citas
    const storedAppointments = localStorage.getItem('appointments');
    if (storedAppointments) {
      setAppointments(JSON.parse(storedAppointments));
    } else {
      const defaultAppointments = [
        { id: 'app1', name: 'Javier Pérez', email: 'javier@gmail.com', phone: '+34 654 321 098', date: '2026-06-12', time: '11:00', location: 'Showroom Madrid Centro', vehicleTitle: 'BMW X5 xDrive30d', appointmentType: 'test-drive', status: 'approved', createdAt: new Date().toISOString() },
        { id: 'app2', name: 'Sophie Laurent', email: 'sophie@hotmail.fr', phone: '+33 612 345 678', date: '2026-06-15', time: '16:00', location: 'Showroom Barcelona', vehicleTitle: 'Audi A4 Avant', appointmentType: 'viewing', status: 'pending', createdAt: new Date().toISOString() }
      ];
      localStorage.setItem('appointments', JSON.stringify(defaultAppointments));
      setAppointments(defaultAppointments);
    }
  }, []);

  const saveVehiclesState = (updatedVehicles: Vehicle[]) => {
    localStorage.setItem('vehicles', JSON.stringify(updatedVehicles));
    setVehicles(updatedVehicles);
    if (onRefreshVehicles) {
      onRefreshVehicles(); // Sincroniza instantáneamente la pantalla completa del frontend
    }
  };

  const tabs = [
    { id: 'vehicles', label: currentLang === 'es' ? 'Vehículos' : currentLang === 'fr' ? 'Véhicules' : 'Vehicles', icon: Car },
    { id: 'carousel', label: currentLang === 'es' ? 'Carrusel' : currentLang === 'fr' ? 'Carrousel' : 'Carousel', icon: Settings },
    { id: 'social', label: currentLang === 'es' ? 'Redes' : currentLang === 'fr' ? 'Réseaux' : 'Social Channels', icon: Globe },
    { id: 'appointments', label: currentLang === 'es' ? 'Citas Clientes' : currentLang === 'fr' ? 'Rendez-vous' : 'Client Sessions', icon: Calendar },
  ];

  const handleEdit = (item: any, type: string) => {
    setEditingItem({ ...item, type });
    setFormData(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, type: string) => {
    const confirmation = window.confirm(
      currentLang === 'es' ? '¿Estás completamente seguro de eliminar este elemento?' : 'Are you sure you want to delete this element?'
    );
    if (confirmation) {
      if (type === 'vehicle') {
        const next = vehicles.filter(v => v.id !== id);
        saveVehiclesState(next);
      } else if (type === 'social') {
        const next = socialMedia.filter(s => s.id !== id);
        localStorage.setItem('socialMedia', JSON.stringify(next));
        setSocialMedia(next);
      } else if (type === 'carousel') {
        const next = carouselItems.filter(c => c.id !== id);
        localStorage.setItem('carouselItems', JSON.stringify(next));
        setCarouselItems(next);
      } else if (type === 'appointment') {
        const next = appointments.filter(a => a.id !== id);
        localStorage.setItem('appointments', JSON.stringify(next));
        setAppointments(next);
      }
    }
  };

  const handleToggleAppointmentStatus = (id: string) => {
    const updated = appointments.map(app => {
      if (app.id === id) {
        const newStatus = app.status === 'pending' ? 'approved' : app.status === 'approved' ? 'done' : 'pending';
        return { ...app, status: newStatus };
      }
      return app;
    });
    localStorage.setItem('appointments', JSON.stringify(updated));
    setAppointments(updated);
  };

  const handleSave = () => {
    const newId = Date.now().toString();
    
    if (editingItem) {
      // Editar existente
      if (editingItem.type === 'vehicle') {
        // Asegurarse de tener un array de imágenes y features
        const formattedData = {
          ...formData,
          price: Number(formData.price || 0),
          year: Number(formData.year || 2020),
          mileage: Number(formData.mileage || 0),
          rating: Number(formData.rating || 5.0),
          images: Array.isArray(formData.images) ? formData.images : (formData.images || '').split(',').map((s: string) => s.trim()).filter(Boolean),
          features: Array.isArray(formData.features) ? formData.features : (formData.features || '').split(',').map((s: string) => s.trim()).filter(Boolean)
        };
        const next = vehicles.map(v => v.id === editingItem.id ? formattedData : v);
        saveVehiclesState(next);
      } else if (editingItem.type === 'social') {
        const next = socialMedia.map(s => s.id === editingItem.id ? { ...formData } : s);
        localStorage.setItem('socialMedia', JSON.stringify(next));
        setSocialMedia(next);
      } else if (editingItem.type === 'carousel') {
        const next = carouselItems.map(c => c.id === editingItem.id ? { ...formData } : c);
        localStorage.setItem('carouselItems', JSON.stringify(next));
        setCarouselItems(next);
      }
    } else {
      // Crear nuevo
      if (activeTab === 'vehicles') {
        const formattedData = {
          ...formData,
          id: newId,
          price: Number(formData.price || 0),
          year: Number(formData.year || 2022),
          mileage: Number(formData.mileage || 0),
          rating: Number(formData.rating || 5.0),
          images: Array.isArray(formData.images) ? formData.images : (formData.images || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80').split(',').map((s: string) => s.trim()).filter(Boolean),
          features: Array.isArray(formData.features) ? formData.features : (formData.features || '').split(',').map((s: string) => s.trim()).filter(Boolean)
        };
        const next = [...vehicles, formattedData];
        saveVehiclesState(next);
      } else if (activeTab === 'social') {
        const next = [...socialMedia, { id: newId, ...formData, active: true }];
        localStorage.setItem('socialMedia', JSON.stringify(next));
        setSocialMedia(next);
      } else if (activeTab === 'carousel') {
        const next = [...carouselItems, { id: newId, ...formData, order: carouselItems.length + 1, active: true }];
        localStorage.setItem('carouselItems', JSON.stringify(next));
        setCarouselItems(next);
      }
    }
    
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({});
  };

  const renderVehiclesTab = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Car className="h-5 w-5 text-blue-500" />
            {currentLang === 'es' ? 'Listado de Inventario' : 'Inventory Management'}
          </h3>
          <p className="text-white/50 text-xs mt-1">Actualmente tienes {vehicles.length} coches dados de alta.</p>
        </div>
        <button
          onClick={() => {
            setEditingItem(null);
            setFormData({
              title: '',
              price: 25000,
              year: 2021,
              mileage: 20000,
              fuel: 'Gasoline',
              location: 'Madrid',
              rating: 5,
              images: '',
              featured: false,
              brand: '',
              model: '',
              color: 'Black',
              transmission: 'Automatic',
              engine: '2.0L Turbo',
              description: '',
              features: ''
            });
            setIsModalOpen(true);
          }}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg shadow-blue-500/10 transition-all duration-300 cursor-pointer"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>{currentLang === 'es' ? 'Añadir Nuevo Vehículo' : 'Create New Car'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {vehicles.map((v) => (
          <motion.div
            key={v.id}
            layout
            className="p-5 bg-slate-900 border border-white/5 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-extrabold text-white text-base truncate">{v.title}</h4>
                {v.featured && (
                  <span className="bg-yellow-400/10 text-yellow-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-yellow-400/20">
                    Pro Featured
                  </span>
                )}
              </div>
              <div className="flex justify-between items-baseline mb-4 text-xs font-bold">
                <span className="text-lg font-black text-blue-400">€{v.price.toLocaleString()}</span>
                <span className="text-white/40">{v.brand} {v.model}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-[11px] text-white/60 mb-5 p-3.5 bg-white/5 rounded-xl border border-white/5">
                <div>{currentLang === 'es' ? 'Año:' : 'Year:'} <strong className="text-white font-semibold">{v.year}</strong></div>
                <div>{currentLang === 'es' ? 'Km:' : 'Mileage:'} <strong className="text-white font-semibold">{v.mileage.toLocaleString()}</strong></div>
                <div>{currentLang === 'es' ? 'Combustible:' : 'Fuel:'} <strong className="text-white font-semibold">{v.fuel}</strong></div>
                <div>{currentLang === 'es' ? 'Localización:' : 'Location:'} <strong className="text-white font-semibold">{v.location}</strong></div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-white/5">
              <button
                onClick={() => handleEdit(v, 'vehicle')}
                className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors cursor-pointer border border-blue-500/10"
              >
                <Edit className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={() => handleDelete(v.id, 'vehicle')}
                className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors cursor-pointer border border-red-500/10"
              >
                <Trash2 className="h-4.5 w-4.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderCarouselTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Settings className="h-5 w-5 text-indigo-500" />
            {currentLang === 'es' ? 'Banners del Carrusel' : 'Carousel Slides Config'}
          </h3>
          <p className="text-white/50 text-xs mt-1">Configura las diapositivas de inicio dinámicas de la plataforma.</p>
        </div>
        <button
          onClick={() => {
            setEditingItem(null);
            setFormData({
              title: '',
              subtitle: '',
              image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80',
              cta: 'Saber Más'
            });
            setIsModalOpen(true);
          }}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-500/10 transition-all duration-300 cursor-pointer"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>{currentLang === 'es' ? 'Añadir Slide' : 'Add Banner'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {carouselItems.map((item) => (
          <div key={item.id} className="p-5 bg-slate-900 border border-white/5 rounded-2xl flex flex-col justify-between">
            <div className="flex gap-4">
              <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded-xl border border-white/5" />
              <div>
                <h4 className="font-extrabold text-white text-base">{item.title}</h4>
                <p className="text-white/50 text-xs mt-1 line-clamp-1">{item.subtitle}</p>
                <span className="inline-block mt-2 px-2.5 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-bold rounded-full">
                  Button: {item.cta}
                </span>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-white/5">
              <button
                onClick={() => handleEdit(item, 'carousel')}
                className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors cursor-pointer"
              >
                <Edit className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={() => handleDelete(item.id, 'carousel')}
                className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors cursor-pointer"
              >
                <Trash2 className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSocialTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Globe className="h-5 w-5 text-emerald-500" />
            {currentLang === 'es' ? 'Redes Sociales' : 'Social Channels'}
          </h3>
          <p className="text-white/50 text-xs mt-1">Conecta los enlaces de redes sociales globales de AutoElite.</p>
        </div>
        <button
          onClick={() => {
            setEditingItem(null);
            setFormData({ platform: '', url: 'https://', icon: 'globe' });
            setIsModalOpen(true);
          }}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-500/10 transition-all duration-300 cursor-pointer"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>{currentLang === 'es' ? 'Añadir Canal' : 'Add Channel'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {socialMedia.map((s) => (
          <div key={s.id} className="p-5 bg-slate-900 border border-white/5 rounded-2xl flex flex-col justify-between">
            <div>
              <h4 className="font-extrabold text-white text-base">{s.platform}</h4>
              <p className="text-white/40 text-xs mt-1 break-all truncate">{s.url}</p>
            </div>
            <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-white/5">
              <button
                onClick={() => handleEdit(s, 'social')}
                className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors cursor-pointer"
              >
                <Edit className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={() => handleDelete(s.id, 'social')}
                className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors cursor-pointer"
              >
                <Trash2 className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAppointmentsTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Calendar className="h-5 w-5 text-amber-500" />
          {currentLang === 'es' ? 'Sesiones Reservadas por Clientes' : 'Customer Session Logs'}
        </h3>
        <p className="text-white/50 text-xs mt-1">
          Gestiona las reservas de visualización, pruebas de conducción y peritajes técnicos deportivos.
        </p>
      </div>

      {appointments.length === 0 ? (
        <div className="text-center py-10 border border-white/5 bg-slate-900 rounded-2xl">
          <Info className="h-10 w-10 text-white/30 mx-auto mb-3" />
          <p className="text-white/50 text-sm font-semibold">
            {currentLang === 'es' ? 'No hay citas registradas en la base de datos local.' : 'No customer sessions registered.'}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/5 bg-slate-900">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="bg-slate-800 text-white/60 text-xs font-bold border-b border-white/5 uppercase tracking-wider">
                <th className="p-4">{currentLang === 'es' ? 'Cliente' : 'Customer'}</th>
                <th className="p-4">Contacto</th>
                <th className="p-4">{currentLang === 'es' ? 'Coche' : 'Vehicle'}</th>
                <th className="p-4">{currentLang === 'es' ? 'Fecha y Hora' : 'Date / Time'}</th>
                <th className="p-4">Showroom</th>
                <th className="p-4">Tipo</th>
                <th className="p-4">Estado</th>
                <th className="p-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((app) => (
                <tr key={app.id} className="border-b border-white/5 hover:bg-white/5 text-white/80 transition-colors">
                  <td className="p-4 font-bold text-white">{app.name}</td>
                  <td className="p-4">
                    <div>{app.email}</div>
                    <div className="text-white/40 text-xs mt-0.5">{app.phone}</div>
                  </td>
                  <td className="p-4 text-xs font-semibold">{app.vehicleTitle}</td>
                  <td className="p-4 font-mono text-xs">{app.date} @ {app.time}</td>
                  <td className="p-4 uppercase text-xs text-white/50 font-semibold">{app.location.replace('showroom-', '')}</td>
                  <td className="p-4 font-bold text-blue-400 capitalize">{app.appointmentType.replace('-', ' ')}</td>
                  <td className="p-4">
                    <button
                      onClick={() => handleToggleAppointmentStatus(app.id)}
                      className={`px-3 py-1 font-extrabold text-[10px] rounded-full border cursor-pointer uppercase ${
                        app.status === 'approved' 
                          ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                          : app.status === 'done'
                            ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                            : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                      }`}
                    >
                      {app.status}
                    </button>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDelete(app.id, 'appointment')}
                      className="p-1 px-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/10 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderModal = () => {
    if (!isModalOpen) return null;

    const isVehicle = editingItem?.type === 'vehicle' || (!editingItem && activeTab === 'vehicles');
    const isCarousel = editingItem?.type === 'carousel' || (!editingItem && activeTab === 'carousel');
    const isSocial = editingItem?.type === 'social' || (!editingItem && activeTab === 'social');

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
        <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-effect rounded-2xl shadow-xl border border-white/10 p-6">
          <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
            <h3 className="text-lg font-black text-white">
              {editingItem ? 'Editar' : 'Añadir'} {isVehicle ? 'Vehículo' : isCarousel ? 'Slide' : 'Canal'}
            </h3>
            <button onClick={() => setIsModalOpen(false)} className="text-white/50 hover:text-white cursor-pointer">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="space-y-4">
            {isVehicle && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/60 font-bold block mb-1">Título comercial</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                      value={formData.title || ''}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="BMW M4 Competition"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/60 font-bold block mb-1">Precio (€)</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                      value={formData.price || ''}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs text-white/60 font-bold block mb-1">Año</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                      value={formData.year || ''}
                      onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/60 font-bold block mb-1">Kilometraje (km)</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                      value={formData.mileage || ''}
                      onChange={(e) => setFormData({ ...formData, mileage: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/60 font-bold block mb-1">Rating</label>
                    <input
                      type="number"
                      step="0.1"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                      value={formData.rating || ''}
                      onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/60 font-bold block mb-1">Marca</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                      value={formData.brand || ''}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      placeholder="BMW"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/60 font-bold block mb-1">Modelo</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                      value={formData.model || ''}
                      onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                      placeholder="M4"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/60 block mb-1 font-bold">Combustible</label>
                    <select
                      className="w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-white text-sm"
                      value={formData.fuel || ''}
                      onChange={(e) => setFormData({ ...formData, fuel: e.target.value })}
                    >
                      <option value="Gasoline">Gasolina</option>
                      <option value="Diesel">Diésel</option>
                      <option value="Hybrid">Híbrido</option>
                      <option value="Electric">Eléctrico</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-white/60 block mb-1 font-bold">Ubicación</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                      value={formData.location || ''}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Madrid"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/60 block mb-1 font-bold">Transmisión</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                      value={formData.transmission || ''}
                      onChange={(e) => setFormData({ ...formData, transmission: e.target.value })}
                      placeholder="Automático DSG 7"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/60 block mb-1 font-bold font-bold">Motor</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                      value={formData.engine || ''}
                      onChange={(e) => setFormData({ ...formData, engine: e.target.value })}
                      placeholder="2.0 TSI de 245 CV"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-white/60 block mb-1 font-bold">URL de las Imágenes (separadas por coma)</label>
                  <textarea
                    rows={2}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm resize-none"
                    value={Array.isArray(formData.images) ? formData.images.join(', ') : formData.images || ''}
                    onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                    placeholder="https://image1.jpg, https://image2.jpg"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/60 block mb-1 font-bold">Equipamiento destacado (separados por coma)</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                    value={Array.isArray(formData.features) ? formData.features.join(', ') : formData.features || ''}
                    onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                    placeholder="GPS, Cuero, Techo Solar"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/60 block mb-1 font-bold">Descripción detallada</label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm resize-none"
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured || false}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="h-4 w-4 rounded border-white/15 bg-white/5 text-blue-500"
                  />
                  <label htmlFor="featured" className="text-xs text-white font-bold select-none cursor-pointer">
                    Destacar en Portada (Premium Showcase)
                  </label>
                </div>
              </>
            )}

            {isCarousel && (
              <>
                <div>
                  <label className="text-xs text-white/60 block mb-1 font-bold">Título comercial</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs text-white/60 block mb-1 font-bold font-bold">Subtítulo secundario</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                    value={formData.subtitle || ''}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs text-white/60 block mb-1 font-bold">Imagen URL de Banner (1200x600 px)</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                    value={formData.image || ''}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs text-white/60 block mb-1 font-bold">Texto del botón CTA</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                    value={formData.cta || ''}
                    onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
                  />
                </div>
              </>
            )}

            {isSocial && (
              <>
                <div>
                  <label className="text-xs text-white/60 block mb-1 font-bold">Plataforma social</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                    value={formData.platform || ''}
                    onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                    placeholder="Tik Tok"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/60 block mb-1 font-bold">URL de tu Perfil Público</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                    value={formData.url || ''}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    placeholder="https://tiktok.com/@autoelite"
                  />
                </div>
              </>
            )}
          </div>

          <div className="flex gap-3 justify-end pt-4 mt-6 border-t border-white/5">
            <button
              onClick={() => setIsModalOpen(false)}
              className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl cursor-pointer"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-blue-500/10 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Guardar Cambios
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Side Tabs navigation inside Admin Card */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-60 shrink-0">
          <div className="glass-effect rounded-2xl p-3 flex lg:flex-col gap-1.5 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 text-xs md:text-sm font-bold rounded-xl transition-all duration-300 w-full whitespace-nowrap cursor-pointer ${
                    isSelected 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10' 
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 glass-effect rounded-2xl p-6 min-h-[480px]">
          {activeTab === 'vehicles' && renderVehiclesTab()}
          {activeTab === 'carousel' && renderCarouselTab()}
          {activeTab === 'social' && renderSocialTab()}
          {activeTab === 'appointments' && renderAppointmentsTab()}
        </div>
      </div>

      {renderModal()}
    </div>
  );
};

export default AdminPanel;
