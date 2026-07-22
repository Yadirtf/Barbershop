# 💈 IMPERIUM BARBER | Sistema de Gestión Integral de Barbería & Visagismo

![Licencia](https://img.shields.io/badge/Estado-Maqueta_Interactiva_V2.0-F59E0B?style=for-the-badge)
![Tecnologías](https://img.shields.io/badge/Tecnologías-HTML5_--_CSS3_--_JS_Vanilla_--_LocalStorage-6366F1?style=for-the-badge)

**Imperium Barber** es un sistema web integral diseñado a la medida de la barbería profesional de **Brayan (Fundador)**, orientado a automatizar el agendamiento de citas, erradicar las ausencias de clientes (*No-Shows*), aumentar la fidelización y destacar el servicio de autor mediante asesoría estética de **Visagismo Capilar**.

---

## 🎯 Problemas Principales que Resuelve el Sistema

1. **Erradicación del Caos de Agenda por WhatsApp (Anti No-Show)**:
   - *Problema*: Escribir manualmente a 10-15 personas al día por WhatsApp consume tiempo valioso y genera huecos vacíos en la agenda cuando los clientes olvidan avisar que no asistirán.
   - *Solución*: **Notificación Automática 15 Minutos Antes**. El sistema solicita reconfirmar o cancelar la cita. Si el cliente cancela o indica que no asistirá, **el cupo se libera de inmediato** en la agenda web para otros clientes.
   - *WhatsApp en 1-Clic*: Plantilla pre-configurada para enviar recordatorios personalizados por WhatsApp con un solo botón.

2. **Regla de Agendamiento Único Anti-Spam (Protección de Disponibilidad)**:
   - *Problema*: Un cliente podría acaparar múltiples franjas horarias al mismo tiempo, bloqueando el calendario e impidiendo que otros clientes puedan agendar.
   - *Solución*: **Restricción Estricta de 1 Cita Activa**. El sistema valida que un cliente solo pueda tener **1 cita activa** (`confirmada` o `pendiente`). Si intenta agendar nuevamente, el formulario se deshabilita y se le notifica que debe completar o cancelar su cita actual para liberar la opción de agendamiento.

3. **Estrategia de Fidelización Gamificada ($N$ Cortes = 1 Corte Gratis)**:
   - *Problema*: Dificultad para mantener clientes recurrentes sin usar tarjetas de papel propensas a extravío.
   - *Solución*: Tarjeta de sellos digital en la cuenta del cliente. El administrador ajusta la meta de cortes ($N$). Al acumularlos, el sistema genera automáticamente un **Cupón de Corte GRATIS** canjeable en su siguiente reserva.

3. **Asesoría de Visagismo Capilar en Foto & Lenguaje Cotidiano (Factor Diferenciador)**:
   - *Problema*: Explicaciones técnicas complicadas que el cliente no entiende o no puede visualizar.
   - *Solución*: **Galería de Visagismo Visual**. Diagnóstico de rostros (*Ovalado, Cuadrado, Redondo, Diamante*) explicado en lenguaje sencillo y amigable, acompañado de fotos de cortes de pelo reales, recomendaciones por contextura física (delgada, robusta, etc.), guía de perfilado de barba y qué estilos evitar.

---

## 👑 Arquitectura de Roles & Permisos (Aislamiento Estricto)

### 1. Panel de Administración (`admin.html`)
- **Dueño de la Barbería (Brayan)**:
  - Resumen ejecutivo de métricas clave (Citas de hoy, ingresos estimados, barberos activos, clientes totales).
  - **Gestión de Personal**: Creación de nuevas cuentas para los barberos de su equipo.
  - **Configuración de Fidelización**: Ajuste dinámico de la meta de cortes ($N$) para regalar 1 corte gratis.
  - **Agenda Global con Filtros Multidimensionales**: Clasificación por barbero específico y por estado de cita (*Confirmadas, Pendientes, Canceladas, Completadas*).
  - *Menú Nav*: `[ Panel Admin ]`, `[ Agenda Barberos ]`, `[ Visagismo Capilar ]`.

### 2. Agenda del Barbero Staff (`barber.html`)
- **Barberos Colaboradores (Mateo, Carlos, etc.)**:
  - Vista restringida a su agenda personal del día.
  - Píldoras de filtro por estado con contadores en tiempo real.
  - Botón directo de **WhatsApp Confirmar** en 1 clic.
  - Marcar citas como completadas.
  - *Menú Nav*: `[ Mi Agenda ]`, `[ Visagismo Studio ]`.

### 3. Portal del Cliente (`client.html`)
- **Clientes de la Barbería**:
  - Registro fácil con nombre, apellido, celular/correo y contraseña.
  - Tarjeta de fidelidad digital con sellos dorados y barra de progreso.
  - Agendamiento en 3 clics y seguimiento de reservas.
  - *Menú Nav*: `[ Agendar Cita ]`, `[ Visagismo Studio ]`.

### 4. Asistente de Visagismo (`visagismo.html`)
- Módulo morfológico interactivo con guías estéticas de cortes recomendados y estilos a evitar.

---

## 🎨 Diseño UI/UX & Psicología del Color

El sistema utiliza la paleta **Slate Navy & Warm Gold**, diseñada para reducir el cansancio visual durante largas jornadas en la barbería y transmitir prestigio en teléfonos móviles:

- **Fondo Base (`#0F172A` - Slate Navy)**: Descansa la vista en celulares y monitores.
- **Superficie de Tarjetas (`#1E293B` / `#334155`)**: Contenedores elevados con sombras tridimensionales.
- **Acento Dorado Ámbar (`#F59E0B`)**: Destaca elementos VIP, botones de reserva y sellos de recompensa.
- **Iconografía Nítida Lucide**: Sustitución total de emojis por iconos vectoriales SVG de alta definición.
- **Notificaciones Toast & Modales**: Reemplazo completo de alertas nativas por tarjetas emergentes elegantes.

---

## 📂 Estructura de Archivos del Proyecto

```
Barbershop/
├── index.html            # Redirección inteligente de entrada
├── login.html            # Pantalla independiente de Inicio de Sesión
├── register.html         # Pantalla independiente de Registro de Clientes
├── admin.html           # Panel de Administración de Brayan (Fundador)
├── barber.html          # Agenda Operativa de Barberos de Staff
├── client.html          # Portal de Agendamiento & Fidelidad de Clientes
├── visagismo.html       # Estudio de Visagismo & Recomendaciones de Autor
├── css/
│   └── styles.css       # Sistema de Diseño Slate Navy & Warm Gold (Vanilla CSS)
└── js/
    ├── mock-data.js     # Datos semilla iniciales (Barberos, Clientes, Citas, Servicios)
    ├── store.js         # Motor reactivo de persistencia en LocalStorage
    ├── auth.js          # Control de acceso por roles y registro
    ├── booking.js       # Generador de horarios libres e integración de WhatsApp
    ├── loyalty.js       # Cálculo de sellos y cupones de corte gratis
    ├── visagismo.js     # Guías morfológicas de rostro
    └── common.js        # Layout responsivo, Toasts, Modales y Widget de demostración
```

---

## 🚀 Cómo Ejecutar y Probar la Maqueta

1. **Abrir Servidor Local**:
   Puedes servir la carpeta o ejecutar un servidor HTTP simple:
   ```bash
   python -m http.server 8080
   ```
2. **Acceder desde el Navegador**:
   - Inicio / Login: `http://localhost:8080/login.html`
   - Panel de Brayan (Admin): `http://localhost:8080/admin.html`
   - Agenda Barbero: `http://localhost:8080/barber.html`
   - Portal Cliente: `http://localhost:8080/client.html`
   - Estudio de Visagismo: `http://localhost:8080/visagismo.html`

3. **Herramientas de Demostración Integradas**:
   - **Widget Flotante (`⚡ PROBAR COMO`)**: Ubicado en la esquina inferior derecha de todas las pantallas para cambiar entre roles en 1 clic durante la presentación.
   - **Simulador de Alerta 15m (`🔔 Alerta 15m`)**: Prueba el flujo emergente de confirmación de asistencia del cliente.
   - **Limpieza de Caché (`🔄 Reiniciar Demo`)**: Restablece los datos de la barbería a su estado original de fábrica.

---

## 📌 Hoja de Ruta para Desarrollo en Producción (Siguiente Fase)

- [ ] Integración con backend Node.js / PostgreSQL o Firebase.
- [ ] Webhook automático de WhatsApp API / Twilio para alertas SMS 15m reales a celulares.
- [ ] Módulo de Punto de Venta (POS) e impresión de recibos de pago.
- [ ] Reportes analíticos mensuales en PDF para el administrador.