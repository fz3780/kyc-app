# Módulo Básico de Debida Diligencia KYC - Front-end

## Pasos para levantar la app

1. Clonar el repositorio.
2. Descargar los `node_modules` mediante el comando:
> yarn

3. Si no se ha levantado el contenedor de Docker con la imagen de la base de datos SQL Server, ejecutar el siguiente comando:
```
docker run -e 'ACCEPT_EULA=Y' \
  -e 'SA_PASSWORD=YourStrong!Passw0rd' \
  -p 1433:1433 \
  --name mssql-lite \
  -d mcr.microsoft.com/mssql/server:2022-latest
```

4. Agregar el archivo `.env` con las siguientes variables:
```
DATABASE_URL="sqlserver://localhost:1433;database=kyc_db;user=sa;password=YourStrong!Passw0rd;encrypt=true;trustServerCertificate=true;"

BETTER_AUTH_SECRET="clave_SECRETA_clave_SECRETA_clave_SECRETA" 
BETTER_AUTH_URL="http://localhost:3000"

## URL del backend
NEXT_PUBLIC_API_URL="http://localhost:3001/api"
```

5. Ejecutar `yarn dev` y se podrá acceder a la aplicación mediante `http://localhost:3000`.
6. **¡Nota importante!**: Para acceder al menú principal (*dashboard*), se requiere crear un usuario previamente a través de la interfaz.