🎱 billard.easy
Make the hard shots simple.AI-Powered Billiards Physics Engine | 2D Blueprint Interface📖 Giới thiệu (Introduction)
billard.easy là một ứng dụng web hỗ trợ tính toán đường đi của bi (đặc biệt là các cú cân băng/kick shots và a băng/bank shots) dựa trên hình ảnh thực tế.Khác với các ứng dụng 3D phức tạp, billard.easy đi theo phong cách 2D Blueprint (Bản vẽ kỹ thuật): Tối giản, chính xác và tập trung vào dữ liệu. Hệ thống sử dụng Google Gemini Vision AI để phân tích hình ảnh bàn bi-a và đưa ra giải pháp hình học ngay lập tức mà không cần lưu trữ dữ liệu (Stateless).🚀 Tính năng cốt lõi (Key Features)👁️ AI Vision Analysis: Tự động nhận diện vị trí bi cái, bi mục tiêu và loại bàn từ ảnh chụp (Top-down view).📐 Geometry Engine: Tính toán đường cân băng (1 băng, 2 băng) dựa trên vật lý và hệ thống nút số.⚡ Super Fast Stack: Chạy trên nền tảng Bun (nhanh hơn Node.js gấp nhiều lần) và đóng gói gọn nhẹ bằng Docker.🎨 Blueprint UI: Giao diện tối (Dark mode) với các đường kẻ vector (SVG/Canvas) sắc nét, không hiệu ứng rườm rà.🛡️ Privacy First: Không sử dụng Database. Ảnh được xử lý và hủy ngay sau khi trả kết quả.🛠️ Công Nghệ Sử Dụng (Tech Stack)Dự án được xây dựng theo kiến trúc Monorepo:Thành phầnCông nghệVai tròRuntimeBunJavaScript Runtime siêu tốc cho cả Frontend & Backend.BackendNestJSXây dựng API Proxy để giao tiếp với AI.FrontendNext.js 14React Framework.StylingTailwind CSS v4Thiết kế giao diện Blueprint hiện đại.AI ModelGoogle Gemini 1.5 FlashXử lý thị giác máy tính & tính toán logic (Free Tier).DevOpsDocker & ComposeMôi trường phát triển nhất quán "Build once, run anywhere".🏗️ Kiến trúc hệ thống (Architecture)Luồng xử lý dữ liệu (Data Flow):Đoạn mãgraph LR
    User[User Upload Image] -->|Client| Web[Next.js Frontend]
    Web -->|POST Image| API[Bun + NestJS API]
    API -->|Prompt + Image| AI[Google Gemini API]
    AI -->|JSON Coordinates| API
    API -->|Response| Web
    Web -->|Render 2D Lines| User
⚙️ Cài đặt & Chạy dự án (Installation)Bạn chỉ cần cài đặt Docker và Docker Compose. Không cần cài Node.js hay Bun trên máy gốc.Bước 1: Clone dự ánBashgit clone https://github.com/your-username/billard-easy.git
cd billard-easy
Bước 2: Cấu hình biến môi trườngTạo file .env tại thư mục gốc và điền API Key của bạn (Lấy miễn phí tại Google AI Studio).Đoạn mã# .env
GEMINI_API_KEY=AIzaSy...YourKeyHere
NODE_ENV=development
Bước 3: Khởi chạy (The Magic Command)

Bash
```bash
docker-compose up --build
```

Sau khi chạy xong:

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

---

GHI CHÚ: Tôi đã thêm một scaffold minimal cho `apps/web` (Next.js) và `apps/api` (simple Express API returning sample coordinates). Files you can check:

- `apps/web/package.json`, `apps/web/pages/index.js`, `apps/web/Dockerfile`
- `apps/api/package.json`, `apps/api/index.js`, `apps/api/Dockerfile`

Tạo file `.env` từ `.env.example` và điền `GEMINI_API_KEY` để sau này tích hợp Google Gemini.

GHI CHÚ (Frontend):

- **Tailwind CSS (v4)** đã được thêm vào `apps/web` (configs: `tailwind.config.cjs`, `postcss.config.cjs`, `styles/globals.css`). Tôi đã khóa cấu hình để hỗ trợ Next.js 14 (bao gồm `app/`, `pages/`, `components/`, `src/` trong `content`).

  - Install locally (Node):
    - cd `apps/web`
    - npm install --save-dev tailwindcss@4 postcss autoprefixer
    - npm run build:css    # build once
    - npm run dev:css      # run the watcher during development (optional)

  - With Bun (recommended for Docker):
    - cd `apps/web`
    - bun add -d tailwindcss@4 postcss autoprefixer
    - bun run build:css

- **Image upload + renderer**: `pages/index.tsx` có form upload ảnh gửi tới `/api/ai/coordinates` và một SVG renderer hiển thị `balls` từ response.
- **Bun runtime**: Dockerfile của `apps/web` đã đổi sang Bun (`oven/bun`). Nếu muốn tiếp tục dùng Node.js, đổi Dockerfile về `node:20` and run `npm install`.

- **TypeScript**: Frontend converted to TypeScript. Files added/converted:
  - `tsconfig.json`, `next-env.d.ts`
  - `pages/_app.tsx`, `pages/index.tsx`
  - `components/*.tsx` (BilliardTable, ChatBox, Header)
  - Updated `package.json` devDependencies (`typescript`, `@types/*`).

NOTE: run `npm install` inside `apps/web` (or use Bun) to fetch TypeScript + types before running dev server.

---
📂 Cấu trúc thư mục (Project Structure)Plaintextbillard-easy/
├── 📂 apps/
│   ├── 📂 web/             # Next.js Frontend
│   │   ├── Dockerfile
│   │   └── ...
│   └── 📂 api/             # NestJS Backend
│       ├── 📂 src/ai/      # Logic gọi Google Gemini
│       ├── Dockerfile
│       └── ...
├── docker-compose.yml      # Orchestration
└── README.md
🔮 Roadmap[x] Phase 1: Khởi tạo dự án, Dockerize, tích hợp Gemini Vision cơ bản.[ ] Phase 2: Cải thiện Prompt để AI nhận diện chính xác các nút số (Diamond System).[ ] Phase 3: Vẽ đường kẻ tương tác (Canvas API) trên Frontend.[ ] Phase 4: Triển khai lên VPS + Cloudflare.🤝 Đóng góp (Contributing)Dự án này là mã nguồn mở. Mọi đóng góp về thuật toán hình học hoặc tối ưu Prompt AI đều được hoan nghênh.
Build with 🎱 by Ethan Mai & Billards AI Engine