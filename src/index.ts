import { bootstrap } from './app.controller.js';

const PORT =   5000;

(async () => {
  const app = await bootstrap();

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
})();
