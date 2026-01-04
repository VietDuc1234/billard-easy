import { Controller, Post, UseInterceptors, UploadedFile, Body } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AnalysisService } from './analysis.service';

@Controller('analyze')
export class AnalysisController {
  constructor(private readonly analysisService: AnalysisService) {}

  @Post()
  @UseInterceptors(FileInterceptor('image'))
  async analyze(
    @UploadedFile() file: Express.Multer.File,
    @Body('request') request: string,
  ) {
    if (!file) return { error: "Image is required" };
    
    // Gọi Service xử lý
    const data = await this.analysisService.analyzeShot(file, request || "Find the best shot");
    
    return { success: true, data };
  }
}