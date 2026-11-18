import { registerAs } from "@nestjs/config";
import { config as dotenvConfig } from "dotenv";
import { DataSource, DataSourceOptions } from "typeorm";
import { enviroment } from "./enviroment";
// dotenvConfig({ path: ".env.development" });

const config = {
  type: "postgres",
  ...(process.env.DATABASE_URL ? { url: process.env.DATABASE_URL } : {}),
  database: enviroment.DB_NAME,
  host: process.env.DATABASE_URL ? undefined : enviroment.DB_HOST || 'localhost',
  port: process.env.DATABASE_URL ? undefined : Number(enviroment.DB_PORT || 5432),
  username: enviroment.DB_USERNAME,
  password: enviroment.DB_PASSWORD,
  entities: ["dist/**/*.entity{.ts,.js}"],
  migrations: ["dist/migrations/*{.ts,.js}"],
  autoLoadEntities: true,
  logging: false,
  synchronize: process.env.DB_SYNCHRONIZE === 'true',
  ssl: process.env.DB_SSL === 'true' ? true : false,
  dropSchema: false, //false en Produccion
};

export const typeOrmConfig = registerAs("typeorm", () => config);


