# Módulo Básico de Debida Diligencia KYC - Detalles Generales

Bienvenido a mi repositorio, donde encontrarás tanto el Front-end (NextJS) como el Back-end (NestJS).

## Puntos a detallar

Durante el desarrollo de la aplicación, me enfrenté a varios retos:
1. `Prisma` sacó recientemente una actualización que trajo cambios y estos no me permitían correr el backend con Nest. Después de varios intentos, la única solución que me funcionó fue bajar a la versión anterior, en concreto la 6.16.2. Por tanto, si accede a un archivo propiamente de `Prisma`, es posible que le muestre algún error (la extensión de `Prisma en VSCode` fue actualizada y el linter genera errores porque se basa en la nueva actualización).
2. Traté de incorporar en el `SEED` (del lado de Postman) a un `analista` y `administrador de sistema`, pero no conté con que Better Auth maneja un ID de forma interna, además de que lo asigna de forma automática, incluso llegando a usar el correo como una llave primaria. Como solución, opté por crear una `pantalla de REGISTRO` del lado del Front-end para que Better Auth hiciera el registro internamente.

## Cambios en la Base de Datos

1. Organicé el Query con ejemplos de data ficticia, para así saber rápidamente cómo luce.
2. Realicé cambios en algunas tablas, en las que modifiqué el tipo de dato pasando de `NVARCHAR` a `VARCHAR`. Lo hice debido a que consideré que estos campos no llegarían a utilizar caracteres especiales, de modo que se pudiera ahorrar más espacio. Hubo algunos campos como `nombre` en donde los dejé tal cual estaban, ya que cabía la posibilidad de que tuvieran caracteres especiales, como `â`, `ä`, `ǎ`, entre otros.
3. Coloqué las `FK` respectivas para hacer referencia a los registros.
4. Hice pequeñas modificaciones en cuanto a la longitud de ciertos tipos de datos, ya que llegué a considerar que tal vez no requirieran de tanto espacio.
5. Agregué `NOT NULL` en varios campos y agregué algunos como `email`, `phone`, `birthdate` en la tabla de `clients` y, a su vez, al ser estos datos no requeridos, me permitían lanzar la alerta de `DATOS_INCOMPLETOS`.
6. Creé las siguientes tablas: `risks_levels` y `risks_alert_types`, que permiten centralizar por medio de `ID` los tipos de alertas `PAGO_EFECTIVO_ALTO`, `DATOS_INCOMPLETOS`, `USO_DE_TERCEROS` y los niveles de riesgo `Bajo`, `Medio`, `Alto`, para así evitar repetir el string.