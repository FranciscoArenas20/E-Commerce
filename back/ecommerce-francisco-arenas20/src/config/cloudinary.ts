import {v2 as Cloudinary} from "cloudinary"
import { enviroment } from "./enviroment"

export const CloudinaryConfig = {
    provide: "CLOUDINARY",
    useFactory: () => {
        return Cloudinary.config({
            cloud_name: enviroment.CLOUDINARY_CLOUD_NAME,
            api_key: enviroment.CLOUDINARY_API_KEY,
            api_secret: enviroment.CLOUDINARE_API_SECRET
        })

        
    } 
    
} 
