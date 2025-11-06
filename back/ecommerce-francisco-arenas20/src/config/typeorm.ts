import { registerAs } from "@nestjs/config";
import { config as dotenvConfig } from "dotenv";
import { DataSource, DataSourceOptions } from "typeorm";
import { enviroment } from "./enviroment";
// dotenvConfig({ path: ".env.development" });

const config = {
  type: "postgres",
  database: enviroment.DB_NAME,
  host: enviroment.DB_HOST || 'localhost',
  port: enviroment.DB_PORT || 5432,
  username: enviroment.DB_USERNAME,
  password: enviroment.DB_PASSWORD,
  entities: ["dist/**/*.entity{.ts,.js}"],
  migrations: ["dist/migrations/*{.ts,.js}"],
  autoLoadEntities: true,
  logging: false,
  synchronize: true,
  dropSchema: false, //false en Produccion
};

export const typeOrmConfig = registerAs("typeorm", () => config);


