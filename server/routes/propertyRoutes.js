import express from 'express';
import { getProperties, getPropertyById, getAgents } from '../controllers/propertyController.js';

const router = express.Router();

router.get('/agents', getAgents);
router.get('/', getProperties);
router.get('/:id', getPropertyById);

export default router;
