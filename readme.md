# Brawl Stars - Patrones de Diseno (Segundo Parcial)

Este proyecto consiste en un simulador modular e interactivo basado en el juego Brawl Stars, desarrollado con TypeScript y ejecutado sobre Deno. 

El ovjetivo principal es aplicar de manera coherente y coordinada cuatro patrones de diseno (tres creacionales y uno estructural) para resolver esenarios comunes de logica de videojuegos, manteniendo un codigo limpio, escalable y desacoplado.

---

## Arquitectura del Proyecto

El sistema esta dividido en modulos independientes para garantizar la separacion de responsabilidades y evitar el acoplamiento:

* `singleton.ts` - Contiene el patron Singleton para la gestion del lobby.
* `factory.ts` - Implementa el patron Factory Method para la creacion de personajes.
* `builder.ts` - Implementa el patron Builder para armar composiciones tacticas de equipos.
* `adapter.ts` - Implementa el patron Adapter para conectar servicios externos de estadisticas.
* `main.ts` - Punto de entrada principal que coordina el flujo interactivo por consola.

---

## Patrones de Diseno Implementados

### 1. Singleton (MatchRoom)
Garantiza que exista una unica instancia global de la sala de juego (MatchRoom) controlando el estado del mapa, modo y ciclo de la partida. Su constructor privado bloquea instanciaciones duplicadas.

### 2. Factory Method (BrawlerSelector)
Define una interfaz comun (Brawler) y delega la responsabilidad de instanciar las clases concretas (TankBrawler, AssassinBrawler, SupportBrawler, ControlBrawler) a subclases creadoras especializadas, cumpliendo con el principio de Abierto/Cerrado.

### 3. Builder (TeamBuilder)
Permite construir paso a paso configuraciones complejas de equipos de juego (BrawlTeam) mediante una interfaz fluida (return this), abstrayendo las asignaciones por defecto a traves de un director (TeamManager).

### 4. Adapter (BrawlAdapter)
Actua como un intermediario estructural que traduce una interfaz externa e incompatible (ExternalBrawlStatsAPI) hacia los metodos locales definidos por la aplicacion, protegiendo al nucleo del sistema de cambios en librerias de terceros.

---

## Requisitos y Ejecucion

El proyecto utiliza Deno como entorno de ejecucion seguro para TypeScript.

Para iniciar el simulador interactivo con recarga automatica en modo desarrollo, ejecuta el siguiente comando en tu terminal:

```bash
deno --watch main.ts