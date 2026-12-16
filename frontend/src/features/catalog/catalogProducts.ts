import accessoriesImage from '../../assets/icons/accesorios.png';
import defensesImage from '../../assets/icons/Defensa.png';
import otherProductsImage from '../../assets/icons/otros-productos.png';
import partsImage from '../../assets/icons/Refacciones.png';
import rimsImage from '../../assets/icons/rines.png';
import spoilersImage from '../../assets/icons/Spoilers.png';

export const catalogProducts = [
  {
    id: 'kit-refacciones-mantenimiento',
    name: 'Kit de refacciones para mantenimiento',
    category: 'refacciones',
    vehicles: ['combis', 'urvans'],
    image: partsImage,
    description:
      'Piezas de muestra para mantenimiento y reparación de tu vehículo.',
    price: 1250,
  },
  {
    id: 'rines-deportivos',
    name: 'Rines deportivos',
    category: 'rines',
    vehicles: ['otros'],
    image: rimsImage,
    description:
      'Dale una apariencia deportiva a tu proyecto con este juego de rines.',
    price: 8900,
  },
  {
    id: 'spoiler-deportivo',
    name: 'Spoiler deportivo',
    category: 'spoilers',
    vehicles: ['otros'],
    image: spoilersImage,
    description:
      'Accesorio exterior de muestra para complementar el estilo de tu auto.',
    price: 3850,
  },
  {
    id: 'juego-defensas-combi',
    name: 'Juego de defensas para Combi',
    category: 'defensas',
    vehicles: ['combis'],
    image: defensesImage,
    description:
      'Juego de defensas de muestra con acabado clásico para Volkswagen Combi.',
    price: 4200,
  },
  {
    id: 'accesorios-interior-vocho',
    name: 'Accesorios para interior',
    category: 'accesorios',
    vehicles: ['vochos'],
    image: accessoriesImage,
    description:
      'Accesorios interiores de muestra para personalizar tu Volkswagen Vocho.',
    price: 980,
  },
  {
    id: 'otros-productos-automotrices',
    name: 'Accesorios para tu proyecto',
    category: 'otros',
    vehicles: ['combis', 'urvans', 'vochos', 'otros'],
    image: otherProductsImage,
    description:
      'Una selección de productos automotrices para distintos proyectos.',
    price: 1650,
  },
] as const;
