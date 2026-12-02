import {randomBytes,createCipheriv,createDecipheriv,createHash,scrypt,timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
const derive=promisify(scrypt);
export const token=()=>randomBytes(32).toString('hex');
export const digest=v=>createHash('sha256').update(v).digest('hex');
export async function hash(p){const salt=randomBytes(16);const h=await derive(p,salt,64,{N:131072,r:8,p:1,maxmem:160*1024*1024});return `scrypt$${salt.toString('hex')}$${h.toString('hex')}`;}
export async function verify(p,h){const [,s,v]=h.split('$');const actual=await derive(p,Buffer.from(s,'hex'),64,{N:131072,r:8,p:1,maxmem:160*1024*1024});return timingSafeEqual(actual,Buffer.from(v,'hex'));}
export function vault(key){if(key.length!==32)throw Error('Llave inválida');return {encrypt(v,aad){const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',key,iv);c.setAAD(Buffer.from(aad));const d=Buffer.concat([c.update(v,'utf8'),c.final()]);return [iv,c.getAuthTag(),d].map(x=>x.toString('base64')).join('.');},decrypt(v,aad){const [iv,tag,d]=v.split('.').map(x=>Buffer.from(x,'base64'));const c=createDecipheriv('aes-256-gcm',key,iv);c.setAAD(Buffer.from(aad));c.setAuthTag(tag);return Buffer.concat([c.update(d),c.final()]).toString('utf8');}};}
