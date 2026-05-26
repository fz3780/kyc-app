-- -------------------
-- CREACIÓN DE LA BBDD
-- -------------------

CREATE DATABASE kyc_db;

USE kyc_db;

-- -------------------------------
-- TABLAS PARA EL MÓDULO PRINCIPAL
-- -------------------------------

CREATE TABLE countries (
	id int IDENTITY(1,1) NOT NULL,
	name varchar(80) NOT NULL,
	isoCode varchar(3) NOT NULL, -- ej. PAN, COL
	phoneCode varchar(10) NOT NULL, -- '+507'
	
	CONSTRAINT PK_countries PRIMARY KEY (id),
	CONSTRAINT UQ_countries_name UNIQUE (name),
	CONSTRAINT UQ_countries_isoCode UNIQUE (isoCode)
);

/* DATA DE EJEMPLO
id: 1
name: 'Panamá'
isoCode: 'PAN'
phoneCode: '+507'
*/

CREATE TABLE clients (
	id int IDENTITY(1,1) NOT NULL,
	countryId int NOT NULL,
	
	name nvarchar(120) NOT NULL,
	dni varchar(60) NOT NULL,
	economicActivity varchar(160) NOT NULL,
	sourceOfFunds varchar(160) NOT NULL,
	estimatedMonthlyAmount decimal(18, 2) NOT NULL,

	-- Campos agregados. Se usarán para lanzar la alerta de 'DATOS INCOMPLETOS'
	email VARCHAR(100) NULL,
	phone VARCHAR(30) NULL,
	birthDate date NULL,
	
	CONSTRAINT PK_clients PRIMARY KEY (id),
	CONSTRAINT UQ_clients_dni UNIQUE (dni),
	
	CONSTRAINT FK_clients_countries FOREIGN KEY (countryId) REFERENCES countries(id)
);

/* DATA DE EJEMPLO
id: 1
countryId: 1

name: 'Fabián Zambrano'
dni: '1-222-3333'
economicActivity: "Desarrollador Full-Stack"
sourceOfFunds: "Salario"
estimatedMonthlyAmount: 2500.00

email: NULL
phone: '1234-5678'
birthDate: '2000-01-01'
*/

CREATE TABLE risks_levels (
	id int IDENTITY(1,1) NOT NULL,
	name varchar(15) NOT NULL, -- 1: Bajo, 2: Medio, 3: Alto
	
	CONSTRAINT PK_risks_levels PRIMARY KEY(id),
	CONSTRAINT UQ_risks_levels_name UNIQUE (name)
);

/* DATA DE EJEMPLO
id: 1
name: 'Bajo'
*/

CREATE TABLE risks (
	id int IDENTITY(1, 1) NOT NULL,
	clientId int NOT NULL,
	riskLevelId int NOT NULL,
	
	evaluatedAt datetime DEFAULT getdate() NOT NULL,
	
	CONSTRAINT PK_risks PRIMARY KEY (id),
	
	CONSTRAINT FK_risks_clients FOREIGN KEY (clientId) REFERENCES clients(id) ON DELETE CASCADE,
	CONSTRAINT FK_risks_risks_levels FOREIGN KEY (riskLevelId) REFERENCES risks_levels(id)
);

/* DATA DE EJEMPLO
id: 1
clientId: 1
riskLevel: 1

evaluatedAt: 2026-05-24 09:30:00
*/

CREATE TABLE risks_alert_types (
	id int IDENTITY(1,1),
	type varchar(50) NOT NULL, -- 'PAGO_EFECTIVO_ALTO', 'DATOS_INCOMPLETOS', 'USO_DE_TERCEROS'
	
	CONSTRAINT PK_risks_alert_types PRIMARY KEY(id),
	CONSTRAINT UQ_risks_alert_types_type UNIQUE(type)
);

/* DATA EJEMPLO
id: 1
type: 'PAGO_EFECTIVO_ALTO'
*/

CREATE TABLE risk_alerts (
	id int IDENTITY(1, 1) NOT NULL,
	clientId int NOT NULL,
	riskAlertTypeId int NOT NULL,
	
	message nvarchar(255) NOT NULL,
	isActive bit DEFAULT 1 NOT NULL,
	
	createdAt datetime DEFAULT getdate() NOT NULL,
	
	CONSTRAINT PK_risk_alerts PRIMARY KEY (id),
	
	CONSTRAINT FK_risk_alerts_clients FOREIGN KEY (clientId) REFERENCES clients(id) ON DELETE CASCADE,
	CONSTRAINT FK_risk_alerts_risks_alert_types FOREIGN KEY (riskAlertTypeId) REFERENCES risks_alert_types(id)
);

/* DATA EJEMPLO
id: 1
clientId: 1
riskAlertTypeId: 2
message: 'El cliente no posee correo electrónico.'
isActive: 1
createdAt: 2026-05-24 08:00:00
*/

-- ----------------------------
-- TABLAS PARA LA AUTENTICACIÓN
-- ----------------------------

CREATE TABLE [user] (
	id varchar(36) NOT NULL,
	name nvarchar(255) NOT NULL,
	email varchar(255) NOT NULL,
	emailVerified bit DEFAULT 1 NOT NULL, -- Se cambió de smallint a bit
	
	[image] varchar(MAX) NULL,
	[role] varchar(MAX) NOT NULL, -- admin, analista
	
	banned smallint NULL,
	banReason varchar(MAX) NULL,
	banExpires datetime2(3) NULL,
	
	createdAt datetime2(3) DEFAULT getdate() NOT NULL,
	updatedAt datetime2(3) DEFAULT getdate() NOT NULL,
	
	CONSTRAINT PK_user PRIMARY KEY (id),
	CONSTRAINT UQ_user_email UNIQUE (email)
);

/* DATA EJEMPLO
id: '...'
name: 'Fabian Zambrano2'
email: 'fabian.zambrano@dominio.com'
emailVerified: 1
image: NULL
role: 'analista'
banned: 0
banReason: NULL
banExpires: NULL
createdAt: 2026-05-01 08:00:00
updatedAt: 2026-05-01 08:00:00
*/

CREATE TABLE verification (
	id varchar(36) NOT NULL,
	identifier varchar(MAX) NOT NULL,
	value varchar(MAX) NOT NULL,
	
	expiresAt datetime2(3) NOT NULL,	
	createdAt datetime2(3) DEFAULT getdate() NOT NULL,
	updatedAt datetime2(3) DEFAULT getdate() NOT NULL,
	
	CONSTRAINT PK_verification PRIMARY KEY (id)
);

/* DATA EJEMPLO
id: '...'
identifier: 'fabian.zambrano@dominio.com'
value: '...'

expiresAt: 2026-05-24 24:00:00
createdAt: 2026-05-24 11:10:00
updatedAt: 2026-05-24 11:12:00
*/

CREATE TABLE account (
	id varchar(36) NOT NULL,
	accountId varchar(MAX) NOT NULL,
	providerId varchar(MAX) NOT NULL,
	userId varchar(36) NOT NULL,
	accessToken varchar(MAX) NULL,
	refreshToken varchar(MAX) NULL,
	idToken varchar(MAX) NULL,
	accessTokenExpiresAt datetime2(3) NULL,
	refreshTokenExpiresAt datetime2(3) NULL,
	[scope] varchar(MAX) NULL,
	password varchar(MAX) NULL,
	
	createdAt datetime2(3) DEFAULT getdate() NOT NULL,
	updatedAt datetime2(3) NOT NULL,
	
	CONSTRAINT PK_account PRIMARY KEY (id),
	CONSTRAINT FK_account_userId FOREIGN KEY (userId) REFERENCES [user](id) ON DELETE CASCADE
);

/* DATA DE EJEMPLO
id: '...'
accountId: "fabian.zambrano@dominio.com"
providerId: "..."
userId: "..."
accessToken, refreshToken, idToken: NULL
accessTokenExpiresAt, refreshTokenExpiresAt: NULL
scope: NULL
password: '..."
createdAt: 2026-05-01 08:00:00
updatedAt: 2026-05-01 08:00:00
*/

CREATE TABLE [session] (
	id varchar(36) NOT NULL,
	expiresAt datetime2(3) NOT NULL,
	token varchar(255) NOT NULL,
	createdAt datetime2(3) DEFAULT getdate() NOT NULL,
	updatedAt datetime2(3) NOT NULL,
	ipAddress varchar(MAX) NULL,
	userAgent varchar(MAX) NULL,
	userId varchar(36) NOT NULL,
	impersonatedBy varchar(MAX) NULL,
	
	CONSTRAINT PK_session PRIMARY KEY (id),
	CONSTRAINT UQ_session_token UNIQUE (token),
	
	CONSTRAINT FK_session_user FOREIGN KEY (userId) REFERENCES [user](id) ON DELETE CASCADE
); 

/* DATA EJEMPLO
id: '...'
expiresAt: '2026-06-24 24:00:00'
token: '...'
createdAt: '2026-05-24 12:00:00'
updatedAt: '2026-05-24 12:00:00'
ipAddress: '127.0.0.1'
userAgent: '...'
userId: '...'
impersonatedBy: null
*/