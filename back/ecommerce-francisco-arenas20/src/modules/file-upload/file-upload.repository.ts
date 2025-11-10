import { Injectable } from '@nestjs/common';
import { UploadApiResponse, v2 as cloudinary } from 'cloudinary';
import toStream = require('buffer-to-stream');
import { enviroment } from 'src/config/enviroment';

@Injectable()
export class FileUploadRepository {
// constructor() {
//     // 👇 Configura Cloudinary aquí
//     cloudinary.config({
//       cloud_name: enviroment.CLOUDINARY_CLOUD_NAME,
//       api_key: enviroment.CLOUDINARY_API_KEY,
//       api_secret: enviroment.CLOUDINARE_API_SECRET, // Verifica que diga CLOUDINARY_API_SECRET
//     });
    
//     console.log('✅ Cloudinary configurado en FileUploadRepository');
// }



  async uploadImage(file: Express.Multer.File): Promise<UploadApiResponse> {
    return new Promise((resolve, reject) => {
      const upload = cloudinary.uploader.upload_stream(
        { resource_type: 'auto' },
        (error, result) => {
          if (error) {
            reject(new Error(`Upload result is undefined: ${error.message}`));
          } else if (!result) {
            reject(new Error('Upload result is undefined'));
          } else {
            resolve(result);
          }
        }
      );

      toStream(file.buffer).pipe(upload);
    });
  }
}