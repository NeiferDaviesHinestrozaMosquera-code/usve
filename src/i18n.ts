export interface TranslationDict {
  navigation: {
    home: string;
    vehicles: string;
    sell: string;
    financing: string;
    contact: string;
    publishVehicle: string;
    search: string;
    favorites: string;
    profile: string;
  };
  hero: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    searchPlaceholder: string;
    location: string;
    searchButton: string;
    advancedFilters: string;
    priceRange: string;
    yearRange: string;
    mileageRange: string;
  };
  categories: {
    sedan: string;
    suv: string;
    sports: string;
    family: string;
    available: string;
  };
  stats: {
    vehicles: string;
    satisfaction: string;
    rating: string;
  };
  vehicles: {
    featured: string;
    featuredHighlight: string;
    featuredDescription: string;
    viewDetails: string;
    contact: string;
    viewAll: string;
    scheduleAppointment: string;
  };
  technology: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    "3dTitle": string;
    "3dDescription": string;
    "360View": string;
    highResolution: string;
    realTimeInteraction: string;
    explore3D: string;
  };
  features: {
    verification: {
      title: string;
      description: string;
    };
    fastProcess: {
      title: string;
      description: string;
    };
    warranty: {
      title: string;
      description: string;
    };
    community: {
      title: string;
      description: string;
    };
  };
  numbersSection: {
    title: string;
    subtitle: string;
    vehiclesSold: string;
    satisfaction: string;
    averageHours: string;
    rating: string;
  };
  appointment: {
    title: string;
    appointmentType: string;
    viewing: string;
    testDrive: string;
    inspection: string;
    paperwork: string;
    fullName: string;
    phone: string;
    email: string;
    preferredDate: string;
    preferredTime: string;
    location: string;
    additionalMessage: string;
    cancel: string;
    schedule: string;
    sending: string;
    success: string;
    successMessage: string;
  };
  locations: {
    madrid: string;
    barcelona: string;
    valencia: string;
    seville: string;
  };
  fuel: {
    diesel: string;
    gasoline: string;
    hybrid: string;
    electric: string;
  };
  common: {
    year: string;
    mileage: string;
    price: string;
    loading: string;
    error: string;
    success: string;
  };
}

export type Lang = 'es' | 'en' | 'fr';

export const translations: Record<Lang, TranslationDict> = {
  es: {
    navigation: {
      home: "Inicio",
      vehicles: "Vehículos",
      sell: "Vender",
      financing: "Financiación",
      contact: "Contacto",
      publishVehicle: "Publicar Vehículo",
      search: "Buscar",
      favorites: "Favoritos",
      profile: "Perfil"
    },
    hero: {
      title: "Encuentra tu",
      titleHighlight: "vehículo perfecto",
      subtitle: "La plataforma más avanzada para comprar y vender vehículos usados. Tecnología de vanguardia, precios justos y experiencia excepcional.",
      searchPlaceholder: "Buscar por marca, modelo o año...",
      location: "Ubicación",
      searchButton: "Buscar",
      advancedFilters: "Filtros avanzados",
      priceRange: "Precio: €5,000 - €50,000",
      yearRange: "Año: 2018+",
      mileageRange: "Km: < 100,000"
    },
    categories: {
      sedan: "Sedán",
      suv: "SUV",
      sports: "Deportivo",
      family: "Familiar",
      available: "disponibles"
    },
    stats: {
      vehicles: "Vehículos disponibles",
      satisfaction: "Satisfacción del cliente",
      rating: "Valoración promedio"
    },
    vehicles: {
      featured: "Vehículos",
      featuredHighlight: "Destacados",
      featuredDescription: "Descubre nuestra selección de vehículos premium, cuidadosamente verificados y listos para su nuevo propietario.",
      viewDetails: "Ver Detalles",
      contact: "Contactar",
      viewAll: "Ver Todos los Vehículos",
      scheduleAppointment: "Agendar Cita"
    },
    technology: {
      title: "Tecnología de",
      titleHighlight: "Vanguardia",
      subtitle: "Revolucionamos la experiencia de compra y venta de vehículos con tecnología avanzada, procesos automatizados y una interfaz intuitiva.",
      "3dTitle": "Visualización 3D Interactiva",
      "3dDescription": "Explora cada vehículo en detalle con nuestra tecnología de visualización 3D. Rota, acerca y examina cada aspecto antes de tomar tu decisión.",
      "360View": "Vista 360° completa",
      highResolution: "Detalles de alta resolución",
      realTimeInteraction: "Interacción en tiempo real",
      explore3D: "Explorar Tecnología 3D"
    },
    features: {
      verification: {
        title: "Verificación Completa",
        description: "Cada vehículo pasa por una inspección de 150 puntos antes de ser listado."
      },
      fastProcess: {
        title: "Proceso Rápido",
        description: "Compra o vende tu vehículo en menos de 24 horas con nuestro proceso optimizado."
      },
      warranty: {
        title: "Garantía Premium",
        description: "Todos nuestros vehículos incluyen garantía extendida y soporte post-venta."
      },
      community: {
        title: "Comunidad Activa",
        description: "Únete a más de 50,000 usuarios satisfechos en nuestra plataforma."
      }
    },
    numbersSection: {
      title: "Números que Hablan",
      subtitle: "Nuestra trayectoria de éxito respaldada por datos reales",
      vehiclesSold: "Vehículos Vendidos",
      satisfaction: "Satisfacción",
      averageHours: "Horas Promedio",
      rating: "Valoración"
    },
    appointment: {
      title: "Agendar Cita",
      appointmentType: "Tipo de cita",
      viewing: "Ver vehículo",
      testDrive: "Prueba de manejo",
      inspection: "Inspección técnica",
      paperwork: "Trámites de compra",
      fullName: "Nombre completo",
      phone: "Teléfono",
      email: "Email",
      preferredDate: "Fecha preferida",
      preferredTime: "Hora preferida",
      location: "Ubicación",
      additionalMessage: "Mensaje adicional (opcional)",
      cancel: "Cancelar",
      schedule: "Agendar Cita",
      sending: "Enviando...",
      success: "¡Cita Agendada!",
      successMessage: "Hemos recibido tu solicitud. Te contactaremos pronto para confirmar los detalles."
    },
    locations: {
      madrid: "Madrid",
      barcelona: "Barcelona",
      valencia: "Valencia",
      seville: "Sevilla"
    },
    fuel: {
      diesel: "Diésel",
      gasoline: "Gasolina",
      hybrid: "Híbrido",
      electric: "Eléctrico"
    },
    common: {
      year: "Año",
      mileage: "Kilometraje",
      price: "Precio",
      loading: "Cargando...",
      error: "Error",
      success: "Éxito"
    }
  },
  en: {
    navigation: {
      home: "Home",
      vehicles: "Vehicles",
      sell: "Sell",
      financing: "Financing",
      contact: "Contact",
      publishVehicle: "Publish Vehicle",
      search: "Search",
      favorites: "Favorites",
      profile: "Profile"
    },
    hero: {
      title: "Find your",
      titleHighlight: "perfect vehicle",
      subtitle: "The most advanced platform for buying and selling used vehicles. State-of-the-art technology, fair pricing, and exceptional experience.",
      searchPlaceholder: "Search by make, model or year...",
      location: "Location",
      searchButton: "Search",
      advancedFilters: "Advanced filters",
      priceRange: "Price: €5,000 - €50,000",
      yearRange: "Year: 2018+",
      mileageRange: "Mileage: < 100,000 km"
    },
    categories: {
      sedan: "Sedan",
      suv: "SUV",
      sports: "Sports",
      family: "Family",
      available: "available"
    },
    stats: {
      vehicles: "Available vehicles",
      satisfaction: "Client satisfaction",
      rating: "Average rating"
    },
    vehicles: {
      featured: "Featured",
      featuredHighlight: "Vehicles",
      featuredDescription: "Discover our premium selection of vehicles, carefully verified and ready for their new owners.",
      viewDetails: "View Details",
      contact: "Contact",
      viewAll: "View All Vehicles",
      scheduleAppointment: "Schedule Appointment"
    },
    technology: {
      title: "Cutting-edge",
      titleHighlight: "Technology",
      subtitle: "We revolutionize the vehicle buying and selling experience with advanced tech, automated workflows, and an intuitive UI.",
      "3dTitle": "Interactive 3D Visualizer",
      "3dDescription": "Explore every vehicle model in-depth using our 3D technology. Rotate, zoom in, and examine every single angle before making your choice.",
      "360View": "Complete 360° view",
      highResolution: "High resolution details",
      realTimeInteraction: "Real-time interaction",
      explore3D: "Explore 3D Technology"
    },
    features: {
      verification: {
        title: "Complete Verification",
        description: "Every vehicle goes through an exhaustive 150-point inspection before being listed."
      },
      fastProcess: {
        title: "Rapid Process",
        description: "Buy or sell your car in less than 24 hours with our optimized process."
      },
      warranty: {
        title: "Premium Warranty",
        description: "All our vehicles include extended warranty coverage and premium post-sales support."
      },
      community: {
        title: "Active Community",
        description: "Join more than 50,000 satisfied users on our modern platform."
      }
    },
    numbersSection: {
      title: "Numbers That Speak",
      subtitle: "Our successful track record backed by robust raw data",
      vehiclesSold: "Cars Sold",
      satisfaction: "Satisfaction",
      averageHours: "Average Hours",
      rating: "Rating"
    },
    appointment: {
      title: "Schedule Appointment",
      appointmentType: "Appointment type",
      viewing: "View car",
      testDrive: "Test drive",
      inspection: "Technical inspection",
      paperwork: "Purchase paperwork",
      fullName: "Full name",
      phone: "Phone",
      email: "Email",
      preferredDate: "Preferred date",
      preferredTime: "Preferred time",
      location: "Location",
      additionalMessage: "Additional message (optional)",
      cancel: "Cancel",
      schedule: "Schedule Appointment",
      sending: "Booking...",
      success: "Booking Success!",
      successMessage: "We have received your schedule request. We will contact you shortly to confirm."
    },
    locations: {
      madrid: "Madrid",
      barcelona: "Barcelona",
      valencia: "Valencia",
      seville: "Seville"
    },
    fuel: {
      diesel: "Diesel",
      gasoline: "Gasoline",
      hybrid: "Hybrid",
      electric: "Electric"
    },
    common: {
      year: "Year",
      mileage: "Mileage",
      price: "Price",
      loading: "Loading...",
      error: "Error",
      success: "Success"
    }
  },
  fr: {
    navigation: {
      home: "Accueil",
      vehicles: "Véhicules",
      sell: "Vendre",
      financing: "Financement",
      contact: "Contact",
      publishVehicle: "Publier un Véhicule",
      search: "Rechercher",
      favorites: "Favoris",
      profile: "Profil"
    },
    hero: {
      title: "Trouvez votre",
      titleHighlight: "véhicule idéal",
      subtitle: "La plateforme de choix pour l'achat et la vente de voitures d'occasion. Technologie haut de gamme et prix équitables.",
      searchPlaceholder: "Rechercher par marque, modèle...",
      location: "Localisation",
      searchButton: "Recherche",
      advancedFilters: "Filtres avancés",
      priceRange: "Prix: 5 000 € - 50 000 €",
      yearRange: "Année: 2018+",
      mileageRange: "Km: < 100 000"
    },
    categories: {
      sedan: "Berline",
      suv: "SUV",
      sports: "Sportive",
      family: "Familiale",
      available: "disponibles"
    },
    stats: {
      vehicles: "Voitures disponibles",
      satisfaction: "Satisfaction client",
      rating: "Note moyenne"
    },
    vehicles: {
      featured: "Véhicules",
      featuredHighlight: "Sélectionnés",
      featuredDescription: "Découvrez notre sélection de véhicules premium, soigneusement inspectés pour vous.",
      viewDetails: "Voir Détails",
      contact: "Contacter",
      viewAll: "Voir tous les Véhicules",
      scheduleAppointment: "Prendre RDV"
    },
    technology: {
      title: "Technologie de",
      titleHighlight: "Pointe",
      subtitle: "Révolutionner l'expérience d'achat automobile grâce au rendu 3D haute performance.",
      "3dTitle": "Visualisation 3D Interactive",
      "3dDescription": "Découvrez notre outil interactif exclusif. Tournez le modèle, zoomez et inspectez chaque recoin.",
      "360View": "Rendu 360° complet",
      highResolution: "Haute résolution de détails",
      realTimeInteraction: "Interaction en temps réel",
      explore3D: "Explorer la 3D"
    },
    features: {
      verification: {
        title: "Inspection Complète",
        description: "Chaque véhicule passe par un test rigoureux de 150 points techniques."
      },
      fastProcess: {
        title: "Processus Rapide",
        description: "Vendez ou achetez votre véhicule en moins de 24 heures chrono."
      },
      warranty: {
        title: "Garantie Premium",
        description: "Tous nos véhicules bénéficient d'une garantie et d'un support dédié."
      },
      community: {
        title: "Communauté Active",
        description: "Rejoignez plus de 50 000 conducteurs satisfaits sur notre portail."
      }
    },
    numbersSection: {
      title: "Les Chiffres Parlent",
      subtitle: "Une solide réputation soutenue par des résultats authentiques",
      vehiclesSold: "Voitures Vendues",
      satisfaction: "Satisfaction",
      averageHours: "Délai Moyen",
      rating: "Évaluation"
    },
    appointment: {
      title: "Prendre RDV",
      appointmentType: "Objectif du rendez-vous",
      viewing: "Découverte statique",
      testDrive: "Essai routier",
      inspection: "Contrôle technique",
      paperwork: "Formalités administratives",
      fullName: "Nom complet",
      phone: "Téléphone",
      email: "Adresse e-mail",
      preferredDate: "Date souhaitée",
      preferredTime: "Heure souhaitée",
      location: "Lieu",
      additionalMessage: "Message libre (optionnel)",
      cancel: "Annuler",
      schedule: "Planifier mon RDV",
      sending: "Enregistrement...",
      success: "Rendez-vous réservé !",
      successMessage: "Nous avons bien reçu votre demande de planification. À très vite !"
    },
    locations: {
      madrid: "Madrid",
      barcelona: "Barcelone",
      valencia: "Valence",
      seville: "Séville"
    },
    fuel: {
      diesel: "Diesel",
      gasoline: "Essence",
      hybrid: "Hybride",
      electric: "Électrique"
    },
    common: {
      year: "Année",
      mileage: "Kilométrage",
      price: "Prix",
      loading: "Chargement...",
      error: "Erreur",
      success: "Succès"
    }
  }
};
