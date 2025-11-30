# 🧵 TextilManager - Configuración Base

**Usuario Superadmin**
- Email: laura@admin.com  
- Password: admin123  
- Rol: superadmin

**Base de datos**
- Nombre: textilmanager  
- Tablas principales: usuarios, negocios, productos, clientes, ventas, detalleventas  
- Relación principal: negocioId

**Configuración de backend**
- Sequelize con MySQL
- bcrypt para contraseñas
- JWT para autenticación
- .env → JWT_SECRET configurado

**Rutas principales**
- POST /api/login → login de usuario
- POST /api/negocios → creación de negocio (solo superadmin)
- CRUD de usuarios, productos, clientes y ventas

**Comandos útiles**
```bash
npm run dev
