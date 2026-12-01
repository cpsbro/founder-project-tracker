const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', {fatal:true});
export function toBase64(bytes){let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s)}
export function fromBase64(s){return Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0))}
export const encodeText=s=>toBase64(encoder.encode(s));
export const decodeText=s=>decoder.decode(fromBase64(s));
const iterations=600000;
const aad=encoder.encode('founder-project-tracker/v1');
async function derive(pass,salt,usage){const material=await crypto.subtle.importKey('raw',encoder.encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,[usage])}
export async function encrypt(data,pass){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const key=await derive(pass,salt,'encrypt');const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad},key,encoder.encode(JSON.stringify(data)));return {version:1,algorithm:'AES-256-GCM',kdf:'PBKDF2-SHA256',iterations,salt:toBase64(salt),iv:toBase64(iv),ciphertext:toBase64(new Uint8Array(ct))}}
export async function decrypt(env,pass){if(!env||env.version!==1||env.algorithm!=='AES-256-GCM'||env.kdf!=='PBKDF2-SHA256'||env.iterations!==iterations)throw Error('Unsupported encrypted file format.');const salt=fromBase64(env.salt),iv=fromBase64(env.iv),ct=fromBase64(env.ciphertext);if(salt.length!==16||iv.length!==12||ct.length<16)throw Error('Invalid encrypted data.');try{const key=await derive(pass,salt,'decrypt');const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad},key,ct);return JSON.parse(decoder.decode(clear))}catch{throw Error('Unable to decrypt. Check your passphrase or the saved file.')}}
