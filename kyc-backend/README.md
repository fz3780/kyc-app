# Módulo Básico de Debida Diligencia KYC - Back-end

## Pasos para levantar el servidor

1. Clonar el repositorio.
2. Descargar los `node_modules` mediante el comando:
> yarn

3. Levantar el contenedor de Docker que contiene la imagen de la base de datos SQL Server:
```
docker run -e 'ACCEPT_EULA=Y' \
  -e 'SA_PASSWORD=YourStrong!Passw0rd' \
  -p 1433:1433 \
  --name mssql-lite \
  -d mcr.microsoft.com/mssql/server:2022-latest
```

4. Una vez levantado Docker, crear el archivo `.env` y agregar lo siguiente:
> DATABASE_URL="sqlserver://localhost:1433;database=kyc_db;user=sa;password=YourStrong!Passw0rd;encrypt=true;trustServerCertificate=true;"

5. Abrir el archivo `kyc_db.sql` para crear la base de datos y las tablas. Al no hacer uso del comando `GO`, se debe ejecutar tabla por tabla.

6. Correr la app mediante el comando `yarn start:dev`.
7. Se habilitará la siguiente URL para hacer peticiones: `http://localhost:3001/api`.
8. Para facilitar la prueba rápida de los endpoints, puede acceder a la siguiente URL de Postman donde están disponibles:
> https://www.postman.com/fabzam1102/workspace/api-team

9. **¡Nota importante!**: Es necesario que ejecute el endpoint (en Postman) que se encuentra en `/seed/runSeed`. De esa forma se cargará la data necesaria para mostrar los países.