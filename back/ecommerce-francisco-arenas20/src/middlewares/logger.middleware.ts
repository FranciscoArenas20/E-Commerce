import { Injectable, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";

@Injectable()
export class LoggerMiggleware implements NestMiddleware{
    use(req: Request, res: Response, next: NextFunction) {
        console.log(`Estas ejecutando un metodo con MiddleWare desde AppModule ${req.method}`,     
        );
        next();
    }
} 

export function LoggerGlobal(req: Request, res: Response, next: NextFunction){
    console.log(`Estas Ejecutando un metodo ${req.method} en la ruta ${req.url}`)
    next();
}

export function LoggerTimeGlobal(req: Request, res: Response, next: NextFunction){
    const timestamp = new Date()
    console.log(`Esta es la hora de la solicitud`, timestamp)
    next();
}