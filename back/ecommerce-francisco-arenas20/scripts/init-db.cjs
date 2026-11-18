require('dotenv').config({path:'.env.development',quiet:true});
const {Client}=require('pg');
(async()=>{const c=new Client({connectionString:process.env.DATABASE_URL});await c.connect();
try {const r=await c.query("select count(*)::int as n from information_schema.tables where table_schema='public' and table_type='BASE TABLE'");if(r.rows[0].n)throw new Error('La base contiene tablas; usa una migraci?n para modificarla.');}finally{await c.end()}
const {DataSource}=require('typeorm');const db=new DataSource({...require('../dist/config/typeorm').typeOrmConfig(),synchronize:true});await db.initialize();await db.destroy();console.log('Tablas inicializadas.');})().catch(e=>{console.error(e.message);process.exitCode=1});
