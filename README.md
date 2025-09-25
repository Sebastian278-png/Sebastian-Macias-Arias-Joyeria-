# 📦 Joyería Inventario

Proyecto de práctica - Gestión de inventario de joyas (Tipo D).

## 🚀 Instalación

1. Crear la base de datos en MySQL:
```sql
CREATE DATABASE joyeria;
USE joyeria;
SOURCE schema.sql;
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar el proyecto:
```bash
node src/index.js
```

## 📌 Funcionalidades

- Agregar joya (`agregarJoya`)
- Buscar joya (`buscarJoya`)
- Listar joyas (`listarJoyas`)
- Actualizar stock (`actualizarStock`)
- Eliminar joya (`eliminarJoya`)
