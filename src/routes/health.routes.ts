import { Router } from 'express';
import { env } from '../config/env';
import { successResponse } from '../utils/api-response';

const router = Router();

router.get('/ping', (req, res) => {
  res.status(200).json(
    successResponse('Pong!', {
      service: env.SERVICE_NAME,
      timestamp: new Date().toISOString(),
    }),
  );
});

router.get('/health', (req, res) => {
  res.status(200).json(
    successResponse('Service is healthy', {
      service: env.SERVICE_NAME,
      status: 'UP',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    }),
  );
});

export default router;
