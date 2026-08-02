const ContactMessage = require('../models/ContactMessage');

exports.submitContactForm = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    // If no DB connection, simulate success
    if (!process.env.MONGO_URI) {
      console.log('Received contact message (memory-only):', { name, email, message });
      return res.status(201).json({ success: true, message: 'Message received (simulated)' });
    }

    const newMessage = await ContactMessage.create({
      name,
      email,
      message
    });

    res.status(201).json({
      success: true,
      data: newMessage
    });
  } catch (error) {
    next(error);
  }
};
