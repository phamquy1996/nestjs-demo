import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHome(): string {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Enterprise NestJS Banking API (TypeScript + MySQL)</title>
        <style>
            body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                background: linear-gradient(135deg, #0f172a 0%, #4c0519 100%);
                color: #f8fafc;
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0;
            }
            .card {
                background: rgba(76, 5, 25, 0.75);
                backdrop-filter: blur(16px);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 20px;
                padding: 40px;
                max-width: 600px;
                text-align: center;
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
            }
            .badge {
                background: #e0234e;
                color: #ffffff;
                font-weight: bold;
                padding: 6px 16px;
                border-radius: 20px;
                font-size: 14px;
                display: inline-block;
                margin-bottom: 20px;
            }
            h1 { font-size: 26px; margin-bottom: 12px; }
            p { color: #cbd5e1; font-size: 15px; line-height: 1.6; }
            .btn-group {
                display: flex;
                gap: 12px;
                justify-content: center;
                margin-top: 24px;
                flex-wrap: wrap;
            }
            .btn {
                padding: 10px 20px;
                border-radius: 10px;
                font-weight: 600;
                font-size: 14px;
                text-decoration: none;
                transition: transform 0.2s;
            }
            .btn-primary { background: #e0234e; color: white; }
            .btn-secondary { background: rgba(255, 255, 255, 0.1); color: #f8fafc; border: 1px solid rgba(255, 255, 255, 0.2); }
            .btn:hover { transform: translateY(-2px); }
            .tech-stack {
                display: flex;
                gap: 8px;
                justify-content: center;
                margin-top: 20px;
                font-size: 13px;
                color: #94a3b8;
            }
            .tech-tag {
                background: rgba(255, 255, 255, 0.08);
                padding: 4px 10px;
                border-radius: 6px;
            }
        </style>
    </head>
    <body>
        <div class="card">
            <div class="badge">🦁 NestJS 10 Enterprise API</div>
            <h1>NestJS + TypeORM MySQL API đang hoạt động! ⚡</h1>
            <p>Hệ thống Backend Ngân hàng số chuẩn Module Clean Architecture (Controller -> Service -> TypeORM Repository -> MySQL).</p>
            
            <div class="tech-stack">
                <span class="tech-tag">TypeScript 5</span>
                <span class="tech-tag">NestJS 10</span>
                <span class="tech-tag">TypeORM MySQL</span>
                <span class="tech-tag">Class Validator</span>
            </div>

            <div class="btn-group">
                <a href="/api/accounts" class="btn btn-primary">📋 Danh sách Tài khoản (/api/accounts)</a>
            </div>
        </div>
    </body>
    </html>
    `;
  }
}
