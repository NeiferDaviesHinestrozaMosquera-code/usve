'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  BarChart3,
  Calendar,
  MessageSquare,
  Globe,
  Palette,
  Shield
} from 'lucide-react';

interface Vehicle {
  id: string;
  title: string;
  price: number;
  year: number;
  mileage: number;
  fuel: string;
  location: string;
  rating: number;
  images: string[];
  featured: boolean;
  description: string;
  brand: string;
  model: string;
  color: string;
  transmission: string;
  engine: string;
  features: string[];
}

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

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('vehicles');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [socialMedia, setSocialMedia] = useState<SocialMedia[]>([]);
  const [carouselItems, setCarouselItems] = useState<CarouselItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});

  // Datos de ejemplo
  useEffect(() => {
    setVehicles([
      {
        id: '1',
        title: 'BMW X5 xDrive30d',
        price: 45000,
        year: 2020,
        mileage: 45000,
        fuel: 'Diésel',
        location: 'Madrid',
        rating: 4.8,
        images: ['/images/N57tTFvYizP7.jpg'],
        featured: true,
        description: 'Excelente SUV premium con todas las comodidades.',
        brand: 'BMW',
        model: 'X5',
        color: 'Negro',
        transmission: 'Automático',
        engine: '3.0L Turbo Diesel',
        features: ['GPS', 'Cuero', 'Techo Solar', 'Cámara Trasera']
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
        images: ['/images/9jutZXntMccC.jpg'],
        featured: false,
        description: 'Familiar deportivo con gran espacio y rendimiento.',
        brand: 'Audi',
        model: 'A4 Avant',
        color: 'Blanco',
        transmission: 'Manual',
        engine: '2.0L TFSI',
        features: ['GPS', 'Climatizador', 'Sensores']
      }
    ]);

    setSocialMedia([
      { id: '1', platform: 'Facebook', url: 'https://facebook.com/autoelite', icon: 'facebook', active: true },
      { id: '2', platform: 'Instagram', url: 'https://instagram.com/autoelite', icon: 'instagram', active: true },
      { id: '3', platform: 'Twitter', url: 'https://twitter.com/autoelite', icon: 'twitter', active: true },
      { id: '4', platform: 'LinkedIn', url: 'https://linkedin.com/company/autoelite', icon: 'linkedin', active: false }
    ]);

    setCarouselItems([
      {
        id: '1',
        title: 'Vehículos Premium',
        subtitle: 'Descubre nuestra colección exclusiva',
        image: '/images/hero-bg.jpg',
        cta: 'Ver Colección',
        active: true,
        order: 1
      },
      {
        id: '2',
        title: 'Financiación Flexible',
        subtitle: 'Hasta 84 meses sin intereses',
        image: '/images/financing-bg.jpg',
        cta: 'Calcular Cuota',
        active: true,
        order: 2
      }
    ]);
  }, []);

  const tabs = [
    { id: 'vehicles', label: 'Vehículos', icon: Car },
    { id: 'carousel', label: 'Carrusel', icon: BarChart3 },
    { id: 'social', label: 'Redes Sociales', icon: Globe },
    { id: 'appointments', label: 'Citas', icon: Calendar },
    { id: 'users', label: 'Usuarios', icon: Users },
    { id: 'settings', label: 'Configuración', icon: Settings }
  ];

  const handleEdit = (item: any, type: string) => {
    setEditingItem({ ...item, type });
    setFormData(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, type: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este elemento?')) {
      switch (type) {
        case 'vehicle':
          setVehicles(vehicles.filter(v => v.id !== id));
          break;
        case 'social':
          setSocialMedia(socialMedia.filter(s => s.id !== id));
          break;
        case 'carousel':
          setCarouselItems(carouselItems.filter(c => c.id !== id));
          break;
      }
    }
  };

  const handleSave = () => {
    const newId = Date.now().toString();
    
    if (editingItem) {
      // Editar elemento existente
      switch (editingItem.type) {
        case 'vehicle':
          setVehicles(vehicles.map(v => v.id === editingItem.id ? { ...formData } : v));
          break;
        case 'social':
          setSocialMedia(socialMedia.map(s => s.id === editingItem.id ? { ...formData } : s));
          break;
        case 'carousel':
          setCarouselItems(carouselItems.map(c => c.id === editingItem.id ? { ...formData } : c));
          break;
      }
    } else {
      // Crear nuevo elemento
      switch (activeTab) {
        case 'vehicles':
          setVehicles([...vehicles, { ...formData, id: newId }]);
          break;
        case 'social':
          setSocialMedia([...socialMedia, { ...formData, id: newId }]);
          break;
        case 'carousel':
          setCarouselItems([...carouselItems, { ...formData, id: newId }]);
          break;
      }
    }
    
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({});
  };

  const renderVehiclesTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-gray-900">Gestión de Vehículos</h3>
        <button
          onClick={() => {
            setEditingItem(null);
            setFormData({
              title: '',
              price: 0,
              year: new Date().getFullYear(),
              mileage: 0,
              fuel: 'Gasolina',
              location: 'Madrid',
              rating: 5,
              images: [],
              featured: false,
              description: '',
              brand: '',
              model: '',
              color: '',
              transmission: 'Manual',
              engine: '',
              features: []
            });
            setIsModalOpen(true);
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Agregar Vehículo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {vehicles.map((vehicle) => (
          <motion.div
            key={vehicle.id}
            layout
            className="surface rounded-xl p-6 hover-lift"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold text-lg text-gray-900">{vehicle.title}</h4>
                <p className="text-gray-600">{vehicle.brand} {vehicle.model}</p>
                <p className="text-2xl font-bold text-blue-600">€{vehicle.price.toLocaleString()}</p>
              </div>
              {vehicle.featured && (
                <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                  Destacado
                </span>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
              <div>Año: {vehicle.year}</div>
              <div>Km: {vehicle.mileage.toLocaleString()}</div>
              <div>Combustible: {vehicle.fuel}</div>
              <div>Ubicación: {vehicle.location}</div>
            </div>

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => handleEdit(vehicle, 'vehicle')}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Edit className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDelete(vehicle.id, 'vehicle')}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="h-4 w-4" />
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
        <h3 className="text-2xl font-bold text-gray-900">Gestión de Carrusel</h3>
        <button
          onClick={() => {
            setEditingItem(null);
            setFormData({
              title: '',
              subtitle: '',
              image: '',
              cta: '',
              active: true,
              order: carouselItems.length + 1
            });
            setIsModalOpen(true);
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Agregar Slide</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {carouselItems.map((item) => (
          <motion.div
            key={item.id}
            layout
            className="surface rounded-xl p-6 hover-lift"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold text-lg text-gray-900">{item.title}</h4>
                <p className="text-gray-600">{item.subtitle}</p>
                <p className="text-sm text-blue-600 mt-2">{item.cta}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">Orden: {item.order}</span>
                {item.active ? (
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                    Activo
                  </span>
                ) : (
                  <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">
                    Inactivo
                  </span>
                )}
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => handleEdit(item, 'carousel')}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Edit className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDelete(item.id, 'carousel')}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderSocialTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-gray-900">Redes Sociales</h3>
        <button
          onClick={() => {
            setEditingItem(null);
            setFormData({
              platform: '',
              url: '',
              icon: '',
              active: true
            });
            setIsModalOpen(true);
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Agregar Red Social</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {socialMedia.map((social) => (
          <motion.div
            key={social.id}
            layout
            className="surface rounded-xl p-6 hover-lift"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold text-lg text-gray-900">{social.platform}</h4>
                <p className="text-gray-600 text-sm break-all">{social.url}</p>
              </div>
              {social.active ? (
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                  Activo
                </span>
              ) : (
                <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">
                  Inactivo
                </span>
              )}
            </div>

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => handleEdit(social, 'social')}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Edit className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDelete(social.id, 'social')}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderModal = () => {
    if (!isModalOpen) return null;

    const isVehicle = activeTab === 'vehicles' || editingItem?.type === 'vehicle';
    const isCarousel = activeTab === 'carousel' || editingItem?.type === 'carousel';
    const isSocial = activeTab === 'social' || editingItem?.type === 'social';

    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto surface rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 surface border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">
                  {editingItem ? 'Editar' : 'Agregar'} {
                    isVehicle ? 'Vehículo' : 
                    isCarousel ? 'Slide' : 
                    isSocial ? 'Red Social' : 'Elemento'
                  }
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="h-6 w-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {isVehicle && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Título del vehículo"
                      value={formData.title || ''}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="input-field"
                    />
                    <input
                      type="number"
                      placeholder="Precio"
                      value={formData.price || ''}
                      onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                      className="input-field"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Marca"
                      value={formData.brand || ''}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      className="input-field"
                    />
                    <input
                      type="text"
                      placeholder="Modelo"
                      value={formData.model || ''}
                      onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                      className="input-field"
                    />
                    <input
                      type="number"
                      placeholder="Año"
                      value={formData.year || ''}
                      onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                      className="input-field"
                    />
                  </div>
                  <textarea
                    placeholder="Descripción"
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="input-field resize-none"
                    rows={3}
                  />
                </>
              )}

              {isCarousel && (
                <>
                  <input
                    type="text"
                    placeholder="Título"
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Subtítulo"
                    value={formData.subtitle || ''}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Texto del botón"
                    value={formData.cta || ''}
                    onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
                    className="input-field"
                  />
                </>
              )}

              {isSocial && (
                <>
                  <input
                    type="text"
                    placeholder="Plataforma (ej: Facebook)"
                    value={formData.platform || ''}
                    onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                    className="input-field"
                  />
                  <input
                    type="url"
                    placeholder="URL"
                    value={formData.url || ''}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    className="input-field"
                  />
                </>
              )}

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="btn-secondary"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>Guardar</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="surface border-b border-gray-200 p-6">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Panel de Administración</h1>
              <p className="text-gray-600 mt-1">Gestiona todo el contenido de tu plataforma</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Admin</span>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <Shield className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-64">
            <div className="surface rounded-xl p-4">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="surface rounded-xl p-6">
              {activeTab === 'vehicles' && renderVehiclesTab()}
              {activeTab === 'carousel' && renderCarouselTab()}
              {activeTab === 'social' && renderSocialTab()}
              {activeTab === 'appointments' && (
                <div className="text-center py-12">
                  <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Gestión de Citas</h3>
                  <p className="text-gray-600">Funcionalidad en desarrollo</p>
                </div>
              )}
              {activeTab === 'users' && (
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Gestión de Usuarios</h3>
                  <p className="text-gray-600">Funcionalidad en desarrollo</p>
                </div>
              )}
              {activeTab === 'settings' && (
                <div className="text-center py-12">
                  <Settings className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Configuración</h3>
                  <p className="text-gray-600">Funcionalidad en desarrollo</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {renderModal()}
    </div>
  );
};

export default AdminPanel;

