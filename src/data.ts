import { Hammer, Tractor, Coffee, Target, Bird, Home, Tent } from 'lucide-react';
import { POI } from './types';

export const poiData: POI[] = [
  // ==========================================
  // KATEGORI: WISATA (type: 'wisata')
  // ==========================================
  {
    id: 'blacksmith',
    type: 'wisata', 
    title: 'Pandai Besi',
    category: 'Budaya',
    icon: Hammer,
    x: 25,
    y: 30,
    distance: '2.5 km',
    time: '45 min',
    description: 'Pusat kerajinan pandai besi tradisional Desa Sugihmukti. Melihat langsung proses pembuatan alat-alat pertanian dan perkakas secara turun-temurun.',
    price: 'Rp 10.000',
    hours: '08:00 - 16:00 WIB', 
    image: 'https://images.unsplash.com/photo-1535015093122-eb1287958ce7?w=500&q=80',
    video: 'https://www.youtube.com/embed/QuUpPZ0w_eY'
  },
  {
    id: 'goat_farm',
    type: 'wisata',
    title: 'Peternakan Kambing',
    category: 'Peternakan',
    icon: Tractor,
    x: 40,
    y: 45,
    distance: '1.2 km',
    time: '20 min',
    description: 'Kunjungi peternakan kambing yang dikelola oleh warga desa. Wisata edukasi yang sangat cocok untuk anak-anak dan keluarga.',
    price: 'Rp 10.000',
    hours: '08:00 - 16:00 WIB', 
    image: 'https://images.unsplash.com/photo-1524024973431-2ad916746881?w=500&q=80',
    video: 'https://www.youtube.com/embed/QuUpPZ0w_eY'
  },
  {
    id: 'coffee_farm',
    type: 'wisata',
    title: 'Kebun Kopi',
    category: 'Perkebunan',
    icon: Coffee,
    x: 30,
    y: 60,
    distance: '3.0 km',
    time: '55 min',
    description: 'Perkebunan kopi lokal khas Sugihmukti. Nikmati suasana sejuk sambil belajar proses budidaya hingga panen biji kopi pilihan.',
    price: 'Rp 10.000',
    hours: '08:00 - 16:00 WIB', 
    image: 'https://images.unsplash.com/photo-1524350876685-274059332603?w=500&q=80',
    video: 'https://www.youtube.com/embed/QuUpPZ0w_eY'
  },
  {
    id: 'martial_arts',
    type: 'wisata',
    title: 'Pencak Silat',
    category: 'Budaya',
    icon: Target,
    x: 65,
    y: 35,
    distance: '1.8 km',
    time: '30 min',
    description: 'Padepokan pencak silat tempat para pemuda desa berlatih seni bela diri tradisional warisan leluhur.',
    price: 'Rp 10.000',
    hours: '08:00 - 16:00 WIB', 
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=500&q=80',
    video: 'https://www.youtube.com/embed/QuUpPZ0w_eY'
  },
  {
    id: 'birdwatching',
    type: 'wisata',
    title: 'bird watching',
    category: 'Wisata',
    icon: Bird,
    x: 75,
    y: 70,
    distance: '4.5 km',
    time: '1.5 jam',
    description: 'Spot terbaik untuk aktivitas bird watching. Nikmati kicauan dan keindahan burung-burung endemik pegunungan di habitat aslinya.',
    price: 'Rp 10.000',
    hours: '08:00 - 16:00 WIB', 
    image: 'https://images.unsplash.com/photo-1522926193341-e9ff0f5fc6c8?w=500&q=80',
    video: 'https://www.youtube.com/embed/QuUpPZ0w_eY'
  },

  // ==========================================
  // KATEGORI: VILA & HOMESTAY 
  // ==========================================
  {
    id: 'vila-puncak',
    type: 'vila',
    title: 'Vila Puncak Sugihmukti',
    category: 'Vila',
    icon: Home,
    x: 55,
    y: 30,
    distance: '1.5 km',
    time: '15 min',
    description: 'Vila keluarga dengan pemandangan langsung ke lembah teh.',
    price: 'Rp 850.000 / malam',
    hours: 'Check-in 14:00 WIB', 
    image: 'https://images.unsplash.com/photo-1582719478250-c894e4dc240e?w=500&q=80',
    video: 'https://www.youtube.com/embed/QuUpPZ0w_eY'
  },
  {
    id: 'homestay-warga',
    type: 'homestay',
    title: 'Homestay Mang Oman',
    category: 'Homestay',
    icon: Tent, 
    x: 65,
    y: 60,
    distance: '500 m',
    time: '5 min',
    description: 'Rasakan pengalaman hidup bersama warga asli desa Sugihmukti. Termasuk sarapan pagi tradisional.',
    price: 'Rp 200.000 / malam',
    hours: '24 Jam', 
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=500&q=80',
    video: 'https://www.youtube.com/embed/QuUpPZ0w_eY'
  }
];