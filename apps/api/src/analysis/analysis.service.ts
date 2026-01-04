import { Injectable, OnModuleInit } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AnalysisService implements OnModuleInit {
  private genAI: GoogleGenerativeAI;

  // Sử dụng ConfigService để lấy biến môi trường chuẩn nhất trong NestJS
  constructor(private configService: ConfigService) {}

  onModuleInit() {
    // Lấy API Key từ ConfigService
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');

    console.log("------------------------------------------------");
    console.log("🔌 [SERVICE] Khởi tạo AnalysisService...");
    
    if (!apiKey) {
      console.error("❌ [CRITICAL] Không tìm thấy GEMINI_API_KEY trong .env!");
      // Fallback hoặc throw error nếu cần
    } else {
      console.log(`✅ [SERVICE] Đã tìm thấy API Key: ******${apiKey.slice(-4)}`);
      // Khởi tạo GoogleGenerativeAI
      this.genAI = new GoogleGenerativeAI(apiKey);
    }
  }

  async analyzeShot(imageFile: Express.Multer.File, userRequest: string) {
    if (!this.genAI) {
      throw new Error("Google AI chưa được khởi tạo do thiếu API Key.");
    }

    console.log("🚀 [DEBUG] Đang gửi request phân tích...");

    // 1. Chọn Model (Sử dụng model Flash mới nhất)
    const model = this.genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
    });

    // 2. Chuẩn bị ảnh
    const imagePart = {
      inlineData: {
        data: imageFile.buffer.toString('base64'),
        mimeType: imageFile.mimetype,
      },
    };

    // 3. Prompt
    const prompt = `
      You are a professional Billiards Instructor AI.
      Analyze this top-down view of a pool table.
      User Request: "${userRequest}"

      Tasks:
      1. Identify the Cue Ball (White) and the Target Ball based on the request.
      2. Calculate the best geometric path (Kick/Bank/Cut) to pocket the ball.
      3. Determine the specific 'Aim Point' on the cushion (rail) if it's a kick/bank shot.
      
      Output Schema (JSON ONLY):
      {
        "shot_type": "String",
        "confidence": 0-100,
        "instructions": "String",
        "technical_advice": { "force": "String", "spin": "String" },
        "coordinates": {
          "cue_ball": { "x": 0, "y": 0 },
          "target_ball": { "x": 0, "y": 0 },
          "aim_point": { "x": 0, "y": 0 },
          "pocket": { "x": 0, "y": 0 }
        }
      }
    `;

    try {
      const result = await model.generateContent([prompt, imagePart]);
      const response = await result.response;
      const text = response.text();

      console.log("🤖 AI Raw Response:", text.substring(0, 100) + "..."); // Log ngắn gọn

      // Clean JSON
      const cleanText = text.replace(/```json|```/g, '').trim();
      return JSON.parse(cleanText);

    } catch (error) {
      console.error("❌ [ERROR] Lỗi Google Gemini:", error.message);
      throw new Error("Failed to analyze shot: " + error.message);
    }
  }
}