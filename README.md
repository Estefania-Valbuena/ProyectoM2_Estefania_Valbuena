# MiniBlog API — Proyecto Módulo M2

API RESTful desarrollada con **Node.js**, **Express** y **PostgreSQL** para la gestión integral de autores y publicaciones de un blog. Implementa una arquitectura modular en capas (rutas, servicios y manejo centralizado de errores), consultas SQL parametrizadas y pruebas automatizadas de integración con **Jest** y **Supertest**.

---

## Tabla de contenidos

1. [Tecnologías utilizadas](#tecnologías-utilizadas)
2. [Requisitos previos](#requisitos-previos)
3. [Instalación y configuración](#instalación-y-configuración)
4. [Estructura del proyecto](#estructura-del-proyecto)
5. [Endpoints de la API](#endpoints-de-la-api)
6. [Manejo de errores](#manejo-de-errores)
7. [Pruebas automatizadas y cobertura](#pruebas-automatizadas-y-cobertura)
8. [Autora y transparencia en el desarrollo](#autora-y-transparencia-en-el-desarrollo)

---

## Tecnologías utilizadas

- **Entorno de ejecución:** Node.js
- **Framework web:** Express
- **Base de datos:** PostgreSQL (`pg` con pool de conexiones y consultas parametrizadas `$1, $2...`)
- **Variables de entorno:** `dotenv`
- **Testing y cobertura:** Jest + Supertest

---

## Requisitos previos

- **Node.js** v18 o superior
- **PostgreSQL** instalado y en ejecución
- **Git**

---

## Instalación y configuración

1. **Clona el repositorio e ingresa a la carpeta del proyecto:**
   ```bash
   git clone [https://github.com/Estefania-Valbuena/ProyectoM2_Estefania_Valbuena.git](https://github.com/Estefania-Valbuena/ProyectoM2_Estefania_Valbuena.git)
   cd ProyectoM2_Estefania-Valbuena
