# Informe de seguridad — estado local
Flujo: navegador → proxy TLS (propuesto) → servidor Node → SQLite privado. Usuario no confiable; servidor autoriza cada operación. Administrador no puede leer notas ajenas por su rol.

| OWASP | Mitigación | Evidencia / pendiente |
|---|---|---|
| A01 | Consultas por propietario, roles servidor, sin solicitudes URL externas | prueba API IDOR y rol |
| A02 | CSP, HSTS en producción, mismo origen, errores genéricos | código; escaneo pendiente |
| A03 | Sin dependencias npm externas, lockfile, Dependabot | CI; audit remoto pendiente |
| A04 | scrypt, AES-GCM, IV 12 bytes, tag 16 bytes, SHA-256 para tokens | pruebas crypto; discrepancia Argon2id/bcrypt |
| A05 | SQL parametrizado, límites de entrada, textContent | código; ZAP pendiente |
| A06 | máximo 100 notas, 5000 caracteres, límites de cuerpo y concurrencia | código |
| A07 | sesión opaca aleatoria, expiración, 5 intentos por cuenta | prueba login/logout; fuerza bruta pendiente |
| A08 | JSON validado, sin CDN ni JWT, CI | workflow |
| A09 | eventos JSON y panel, alerta al quinto fallo | código; alertas externas pendientes |
| A10 | errores genéricos, timeout HTTP y SQLite, salida ante rechazo no manejado | código; pruebas de fallo pendientes |

STRIDE: suplantación → hash lento y sesión; manipulación → GCM con contexto; repudio → bitácora; divulgación → cifrado y propiedad; denegación → cuotas; elevación → rol servidor. Riesgos: operador con acceso a llave y BD, agotamiento de recursos, límites en memoria, ausencia de rotación, recuperación manual. Perder la llave implica perder acceso al contenido cifrado; para rotar, mantener llave antigua, versionar registros y recifrar transaccionalmente con nueva llave e IV nuevo, verificar y retirar antigua tras backup.

Verificación pendiente: npm audit en red, ZAP baseline solo contra instancia propia, securityheaders.com, SSL Labs, prueba de fuerza bruta, captura de BD con datos ficticios. No se atribuyen resultados no ejecutados.
