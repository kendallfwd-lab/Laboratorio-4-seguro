# SecureVault
Aplicación académica de notas privadas. Requiere Node.js 22.13+ (SQLite nativo). No requiere dependencias externas.

## Inicio local
```sh
npm ci
npm run setup
npm start
```
Abrir http://localhost:3000. Registrar una cuenta. Para crear un administrador, registrar otra cuenta y ejecutar `node --env-file-if-exists=.env src/admin.js promote correo@ejemplo.com`.
Para recuperar una cuenta, el operador debe verificar la identidad por un canal independiente y ejecutar `node --env-file-if-exists=.env src/admin.js recover correo@ejemplo.com`; entregar el código de forma privada. En la web elegir «Usar código». No existe envío automático de correo. Solo para pruebas locales aisladas se puede activar LOCAL_RECOVERY=1; nunca en un servidor compartido.

## Variables
DATA_ENCRYPTION_KEY, NODE_ENV, PORT, APP_ORIGIN, DB_PATH, LOCAL_RECOVERY. La llave se genera una vez; conservar copia segura. No subir .env ni data/.

## Producción propuesta
Contenedor no root, volumen persistente privado para data/, proxy HTTPS administrado con TLS 1.2/1.3, red privada que impida acceso directo al puerto Node. El proxy debe sobrescribir X-Forwarded-Proto, no aceptar el valor del cliente. Configurar APP_ORIGIN con URL HTTPS exacta, NODE_ENV=production y llave desde secretos. El limitador IP usa la dirección del socket (compartida tras proxy); adaptar a infraestructura confiable antes de tráfico real. Configurar reinicio automático, backups cifrados, monitorización y despliegue tras CI. SQLite requiere una sola instancia y volumen persistente. No hay URL publicada.

## Diferencias frente al PDF
Se eligió Node HTTP y SQLite nativos porque el registro npm no fue accesible en el entorno de creación. Se usa scrypt N=2^17,r=8,p=1 en lugar de Argon2id/bcrypt: alternativa de hash lento, pero no satisface literalmente la rúbrica. Cabeceras y validación manuales sustituyen Helmet/Zod. Recuperación por operador, no correo. No hay MFA ni rotación automatizada. No hay auditoría remota ni escaneos de producción realizados. No usar con datos reales antes de revisión independiente.

## Pruebas
`npm test` ejecuta pruebas de criptografía y API. Resultados en docs/test-results.txt. Revisar docs/seguridad.md.
