# Animasi Website Ufuk Hijau Energi

## Overview
Website ini menggunakan Framer Motion untuk animasi yang smooth dan professional di setiap halaman.

## Jenis Animasi

### 1. Page Transitions
Setiap halaman memiliki animasi fade in saat pertama kali dimuat:
- Fade in dengan slide dari bawah
- Duration: 0.5 detik
- Easing: anticipate

### 2. Hero Section (Beranda)
- Konten kiri: Slide in dari kiri dengan fade
- Gambar kanan: Slide in dari kanan dengan fade
- Floating circle: Animasi bounce infinite

### 3. Services Section
- Cards muncul dengan stagger effect (berurutan)
- Hover effect: Card naik sedikit (translateY)
- Delay antar card: 0.1 detik

### 4. Benefits Section
- Image kiri: Slide in dari kiri
- Stats card: Scale animation dengan spring effect
- Benefit items: Slide in dari kanan dengan stagger
- Hover: Slide ke kanan sedikit

### 5. Portfolio Section
- Cards: Scale animation dengan stagger
- Hover: Card naik dengan shadow lebih besar
- Delay: 0.1 detik per item

### 6. Advantages Section
- Content: Slide in dari kiri
- Image: Slide in dari kanan
- Cards: Stagger animation dengan scale on hover
- Modal: Fade in dengan backdrop blur

### 7. Testimonials Section
- Header: Container variants dengan stagger children
- Cards: Item variants dengan slide up
- Hover: Card naik sedikit
- Delay: 0.15 detik per testimonial

### 8. About Page
- Hero content: Slide in dari kiri
- Hero image: Slide in dari kanan
- Values cards: Stagger animation dengan hover lift
- Timeline: Slide in dari kiri dengan stagger

### 9. Contact Page
- Header: Container variants
- Form: Slide in dari kiri
- Contact info: Slide in dari kanan

### 10. 404 Page
- Content: Scale animation
- Elements: Sequential fade in

## Komponen Animasi

### PageTransition
Wrapper untuk setiap halaman dengan animasi transisi.

### Variants yang Tersedia
1. `containerVariants` - Untuk parent dengan stagger children
2. `itemVariants` - Untuk child items dengan fade + slide up
3. `slideInVariants` - Slide dari berbagai arah (left, right, up, down)
4. `scaleVariants` - Scale animation dengan fade

## Viewport Triggers
- Animasi trigger saat element masuk viewport
- Margin: -50px hingga -100px untuk trigger lebih awal
- Once: true (animasi hanya sekali)

## Performance
- Menggunakan `whileInView` untuk lazy animation
- Transform dan opacity untuk performa optimal
- Hardware acceleration otomatis oleh Framer Motion

## Customization
Untuk mengubah animasi, edit file:
- `src/components/PageTransition.tsx` - Variants dan wrapper
- `src/index.css` - CSS animations tambahan
- Individual page files - Timing dan delays
