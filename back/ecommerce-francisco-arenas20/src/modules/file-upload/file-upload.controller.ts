import { Controller, FileTypeValidator, MaxFileSizeValidator, Param, ParseFilePipe, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileUploadService } from './file-upload.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '../auth/guards/auth.guards';

@Controller('file')
export class FileUploadController {
  constructor(private readonly fileUploadService: FileUploadService) {}


@Post('uploadImage/:id')
@UseGuards(AuthGuard)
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
