import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
const referenceName = 'ai_hallucination_hunter_definitive_arcade_mvp.html';
const referencePlugin = () => ({
    name: 'reference-html',
    configureServer(server) {
        server.middlewares.use(`/${referenceName}`, (_req, res) => {
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(fs.readFileSync(path.resolve(process.cwd(), referenceName), 'utf8'));
        });
    },
    generateBundle() {
        this.emitFile({ type: 'asset', fileName: referenceName, source: fs.readFileSync(path.resolve(process.cwd(), referenceName), 'utf8') });
    }
});
export default defineConfig({ plugins: [referencePlugin(), react()] });
