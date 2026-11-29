import Inquiry from '../models/Inquiry.js';
import { getDbStatus } from '../config/db.js';

const demoInquiries = [];

export const createInquiry = async (req, res) => {
  try {
    const { type, propertyId, propertyTitle, name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required.',
      });
    }

    if (!getDbStatus()) {
      const saved = {
        _id: `inq-${Date.now()}`,
        type: type || 'property',
        propertyId,
        propertyTitle,
        name,
        email,
        phone,
        subject,
        message,
        createdAt: new Date().toISOString(),
      };
      demoInquiries.push(saved);
      return res.status(201).json({
        success: true,
        mode: 'demo',
        message: 'Your inquiry has been received. An advisor will contact you shortly.',
        data: saved,
      });
    }

    const inquiry = await Inquiry.create({
      type: type || 'property',
      propertyId,
      propertyTitle,
      name,
      email,
      phone,
      subject,
      message,
    });

    return res.status(201).json({
      success: true,
      mode: 'mongodb',
      message: 'Your inquiry has been received. An advisor will contact you shortly.',
      data: inquiry,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
