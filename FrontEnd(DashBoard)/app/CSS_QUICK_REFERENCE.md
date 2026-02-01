# Quick CSS Reference Guide

## CSS Variables (Global Colors & Spacing)

### Primary Colors
```css
--primary-color: #667eea;
--primary-dark: #764ba2;
--primary-light: #a78bfa;
--secondary-color: #f59e0b;
```

### Neutral Colors
```css
--dark-bg: #0f1419;
--dark-bg-secondary: #1a202c;
--light-bg: #f5f7fb;
--white: #ffffff;
--text-primary: #1f2937;
--text-secondary: #6b7280;
--text-light: #9ca3af;
--border-color: #e5e7eb;
```

### Shadows
```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
--shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
```

### Radius
```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-full: 9999px;
```

### Transitions
```css
--transition-fast: 0.2s ease;
--transition-normal: 0.3s ease;
--transition-slow: 0.5s ease;
```

## Common Utility Classes

### Spacing
```html
<!-- Padding -->
<div class="p-1 p-2 p-3 p-4 p-5 p-6">
<div class="px-4 py-2">  <!-- Horizontal/Vertical -->

<!-- Margin -->
<div class="m-1 m-2 m-3 m-4 m-5 m-6">
<div class="mx-auto">  <!-- Center -->
<div class="my-4">     <!-- Top & Bottom -->

<!-- Gap/Gap -->
<div class="gap-2 gap-3 gap-4">
```

### Display & Layout
```html
<!-- Flexbox -->
<div class="d-flex flex-row items-center justify-between gap-4">
<div class="d-flex flex-col">

<!-- Grid -->
<div class="d-grid">

<!-- Alignment -->
class="items-start items-center items-end"
class="justify-start justify-center justify-end justify-between"
```

### Text
```html
<!-- Size -->
<p class="text-sm text-base text-lg text-xl text-2xl">

<!-- Weight -->
<p class="font-light font-normal font-medium font-bold font-black">

<!-- Color -->
<p class="text-primary text-secondary text-dark text-light">

<!-- Alignment -->
<p class="text-left text-center text-right">

<!-- Transform -->
<p class="uppercase lowercase capitalize">

<!-- Truncate -->
<p class="truncate">  <!-- Single line -->
<p class="line-clamp-1">  <!-- Line clamp (1-3) -->
```

### Colors
```html
<!-- Background -->
<div class="bg-primary bg-secondary bg-light bg-dark">

<!-- Text -->
<p class="text-primary text-danger text-success text-warning">

<!-- Gradient -->
<div class="bg-gradient">
```

### Borders & Radius
```html
<!-- Border -->
<div class="border border-t border-b border-l border-r">

<!-- Border Color -->
<div class="border-primary border-danger">

<!-- Radius -->
<div class="rounded rounded-sm rounded-lg rounded-xl rounded-full">
```

### Shadows
```html
<div class="shadow">      <!-- Box shadow -->
<div class="shadow-sm">
<div class="shadow-md">
<div class="shadow-lg">
<div class="shadow-xl">
<div class="shadow-2xl">
```

### Interactive Elements
```html
<!-- Buttons -->
<button class="btn btn-primary btn-secondary btn-danger">
<button class="btn-sm btn-lg btn-block">

<!-- Cards -->
<div class="card">
  <div class="card-header">
  <div class="card-body">
  <div class="card-footer">

<!-- Badges -->
<span class="badge badge-primary badge-success badge-danger">

<!-- Alerts -->
<div class="alert alert-success alert-danger alert-warning">
```

### Responsive Classes
```html
<!-- Mobile First -->
<div class="p-2 md:p-4 lg:p-6">
<h1 class="text-lg md:text-2xl lg:text-3xl">

<!-- Hidden on specific screens -->
<div class="md:hidden">  <!-- Hide on tablet+ -->
<div class="lg:hidden">  <!-- Hide on desktop+ -->
<div class="sm:hidden">  <!-- Hide on mobile+ -->
```

### Opacity & Transform
```html
<div class="opacity-0 opacity-25 opacity-50 opacity-75 opacity-100">
<div class="scale-75 scale-90 scale-100 scale-110 scale-125">
<div class="hover:scale-105">  <!-- On hover -->
<div class="hover:shadow-lg">
<div class="hover:translate-y--1">  <!-- Lift up -->
```

## Common CSS Patterns

### Professional Card
```css
.card {
  background: white;
  padding: 1.5rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Button Styling
```css
.btn {
  padding: 12px 24px;
  border-radius: var(--radius-lg);
  font-weight: 700;
  transition: all var(--transition-normal);
  cursor: pointer;
  border: none;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
```

### Form Input
```css
input {
  border: 1.5px solid var(--border-color);
  padding: 12px 16px;
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.12);
}
```

### Gradient Background
```css
.gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
```

## Responsive Design Tips

### Mobile-First Approach
```css
/* Default (Mobile) */
.element {
  font-size: 0.9rem;
  padding: 1rem;
}

/* Tablet (768px+) */
@media (min-width: 768px) {
  .element {
    font-size: 1rem;
    padding: 1.5rem;
  }
}

/* Desktop (1024px+) */
@media (min-width: 1024px) {
  .element {
    font-size: 1.1rem;
    padding: 2rem;
  }
}
```

### Breakpoints Reference
```
Mobile:       max-width: 575px
Tablet:       576px - 767px
Medium:       768px - 1023px
Desktop:      1024px+
```

## Animation Examples

### Fade In
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-out;
}
```

### Slide In
```css
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slideInUp {
  animation: slideInUp 0.3s ease-out;
}
```

### Hover Lift
```css
.element:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  transition: all var(--transition-normal);
}
```

## Color Combinations

### Primary with Hover
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);

&:hover {
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
}
```

### Danger State
```css
background: #dc2626;
color: white;
box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);
```

### Success State
```css
background: #059669;
color: white;
box-shadow: 0 4px 12px rgba(5, 150, 105, 0.3);
```

## Best Practices Checklist

✅ Always use CSS variables for colors
✅ Apply transitions to interactive elements
✅ Include :hover states on all buttons
✅ Use shadows for visual depth
✅ Maintain consistent spacing
✅ Test on mobile devices
✅ Use semantic HTML with CSS
✅ Include focus states for accessibility
✅ Use flexbox for layouts
✅ Keep font hierarchy consistent

## Common Issues & Solutions

**Issue**: Button doesn't feel interactive
**Solution**: Add hover, active, and disabled states with transitions

**Issue**: Form looks flat
**Solution**: Add box-shadow and focus states with color change

**Issue**: Layout breaks on mobile
**Solution**: Use responsive classes and test with dev tools

**Issue**: Colors don't meet accessibility
**Solution**: Check contrast ratio with tools, use WCAG AA colors

---

**Last Updated**: January 30, 2026
**Version**: 2.0
