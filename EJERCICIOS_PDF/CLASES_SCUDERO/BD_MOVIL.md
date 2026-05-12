# Módulo: Bases de Datos para Aplicaciones Móviles

Resumen de las tecnologías clave para el desarrollo mobile según la cátedra.

---

## 🔥 1. Firebase (Google)
**Tipo:** NoSQL (Realtime DB / Cloud Firestore).

- **Fortalezas:** Autenticación integrada, notificaciones push (FCM), sincronización automática online/offline.
- **Diferencia:** 
  - **Realtime DB:** Un solo árbol JSON gigante. Ideal para chats simples.
  - **Cloud Firestore:** Basado en colecciones y documentos. Consultas más potentes y escalables.

---

## 📦 2. SQLite
**Tipo:** Relacional (SQL), embebida.

- **Fortalezas:** Estándar de la industria, no requiere servidor, cumplimiento ACID, multiplataforma.
- **Cuándo usar:** Cuando necesitás relaciones complejas en local y los datos son muy estructurados.

---

## 💎 3. Realm (MongoDB)
**Tipo:** Orientada a Objetos.

- **Fortalezas:** Reemplazo moderno de SQLite. Los datos se guardan como objetos nativos (clases). Sincronización en tiempo real ultra rápida.
- **Diferencia técnica:** Usa archivos mapeados en memoria (mmap) para ser mucho más rápido que SQLite en lecturas/escrituras.

---

## ⚖️ Cuadro Comparativo
| Tecnología | Modelo | Offline Support | Complejidad |
| :--- | :--- | :--- | :--- |
| **Firebase** | Documentos | ✅ (Sync) | Baja |
| **SQLite** | Tablas (Relacional) | ✅ (Local) | Media |
| **Realm** | Objetos | ✅ (Local/Sync) | Baja/Media |
