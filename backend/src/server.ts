import { app } from './app';
import { envConfig } from './config/env.config';

const startServer = (): void => {
  const { PORT } = envConfig;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log(`API endpoint: http://localhost:${PORT}/api/analyze`);
  });
};

startServer();

