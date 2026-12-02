import {randomBytes} from 'node:crypto';
import {writeFileSync} from 'node:fs';
try {writeFileSync('.env',`DATA_ENCRYPTION_KEY=${randomBytes(32).toString('base64')}\nNODE_ENV=development\nPORT=3000\n`,{flag:'wx',mode:0o600});console.log('Configuración creada.');} catch(e){if(e.code!=='EEXIST')throw e;console.log('.env existente conservado');}
