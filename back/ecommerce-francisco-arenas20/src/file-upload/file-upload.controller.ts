import { Controller, FileTypeValidator, MaxFileSizeValidator, Param, ParseFilePipe, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileUploadService } from './file-upload.service';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('file')
export class FileUploadController {
  constructor(private readonly fileUploadService: FileUploadService) {}


@Post('uploadImage/:id')
@UseInterceptors(FileInterceptor('file'))
async postImage(@Param("id") productID: string, @UploadedFile(
  new ParseFilePipe({
    validators: [
      new MaxFileSizeValidator({
        maxSize: 200000,
        message: 'Supera el peso máximo de 200kb',
      }),
      new FileTypeValidator({
        fileType: /(\.jpg|\.jpeg|\.png|\.svg|\.webp)/,
      }),
    ],
  }),
) file: Express.Multer.File ){

    return this.fileUploadService.uploadImage(file, productID)
}
}
