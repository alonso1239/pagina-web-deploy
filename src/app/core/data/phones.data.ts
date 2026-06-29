import type { Phone } from '../models/phone.model';

export const PHONES_DATA: Phone[] = [
  {
    id: 1,
    year: 2008,
    name: 'HTC Dream (T-Mobile G1)',
    androidVersion: 'Android 1.0',
    androidName: '',
    description:
      'El primer teléfono Android del mundo. Con su teclado físico QWERTY y pantalla táctil resistiva, marcó el inicio de una nueva era en la telefonía móvil.',
    features: ['Teclado QWERTY físico', 'Google Maps integrado', 'Android Market', 'Gmail nativo'],
    highlight: 'El nacimiento de Android',
  },
  {
    id: 2,
    year: 2010,
    name: 'Nexus One',
    androidVersion: 'Android 2.1',
    androidName: 'Eclair',
    description:
      'El primer teléfono Nexus de Google. Estableció el estándar de Android puro con hardware de alta gama y una experiencia de usuario sin capas adicionales.',
    features: ['Pantalla AMOLED 3.7"', 'Snapdragon 1GHz', 'Flash para cámara', 'Reconocimiento de voz mejorado'],
    highlight: 'La era Nexus comienza',
  },
  {
    id: 3,
    year: 2012,
    name: 'Samsung Galaxy S3',
    androidVersion: 'Android 4.0',
    androidName: 'Ice Cream Sandwich',
    description:
      'El dispositivo que consolidó a Android como plataforma dominante a nivel mundial. Inteligente, elegante y poderoso, conquistó a millones de usuarios.',
    features: ['Super AMOLED 4.8"', 'S Beam (NFC)', 'Smart Stay', 'Procesador quad-core Exynos'],
    highlight: 'Android conquista el mundo',
  },
  {
    id: 4,
    year: 2013,
    name: 'Nexus 5',
    androidVersion: 'Android 4.4',
    androidName: 'KitKat',
    description:
      'Fabricado por LG para Google, el Nexus 5 ofreció el hardware más potente del momento a un precio accesible. El favorito de los desarrolladores.',
    features: ['Full HD 4.95"', 'Snapdragon 800', 'OK Google siempre activo', 'HDR+ en cámara'],
    highlight: 'Power para todos',
  },
  {
    id: 5,
    year: 2016,
    name: 'Google Pixel',
    androidVersion: 'Android 7.1',
    androidName: 'Nougat',
    description:
      'Google lanzó su propia línea de hardware. El Pixel fue el primer teléfono diseñado de punta a punta por Google, integrando el Asistente de Google por primera vez.',
    features: ['Google Assistant integrado', 'Cámara #1 DxOMark', 'Fotos ilimitadas en Google Photos', 'Updates 3 años garantizados'],
    highlight: 'Google entra al hardware',
  },
  {
    id: 6,
    year: 2019,
    name: 'Samsung Galaxy S10',
    androidVersion: 'Android 9.0',
    androidName: 'Pie',
    description:
      'La décima generación de Galaxy S trajo pantalla Infinity-O con agujero de cámara, lector de huellas ultrasónico bajo la pantalla y triple cámara trasera.',
    features: ['Hole-punch display 6.1"', 'Triple cámara trasera', 'In-display ultrasonic fingerprint', 'Snapdragon 855'],
    highlight: 'Una década de Galaxy',
  },
  {
    id: 7,
    year: 2021,
    name: 'Google Pixel 6',
    androidVersion: 'Android 12',
    androidName: '',
    description:
      'Google presentó su propio chip Tensor, diseñado específicamente para IA y Machine Learning. Marcó el inicio de una nueva era de smartphones inteligentes.',
    features: ['Google Tensor chip propio', 'Material You design', 'Magic Eraser', 'Pantalla 90Hz AMOLED'],
    highlight: 'IA en el chip',
  },
  {
    id: 8,
    year: 2024,
    name: 'Samsung Galaxy S24 Ultra',
    androidVersion: 'Android 14',
    androidName: '',
    description:
      'El buque insignia más avanzado del momento con Galaxy AI integrada, S Pen rediseñado y la cámara más potente de la industria. La IA generativa llegó al bolsillo.',
    features: ['Galaxy AI integrado', 'S Pen con IA', 'Cámara 200MP con zoom 100x', 'Snapdragon 8 Gen 3'],
    highlight: 'La era de la IA generativa',
  },
];
