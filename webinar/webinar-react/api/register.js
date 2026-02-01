import clientPromise from './lib/mongodb.js';

export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { name, dob, email, whatsapp, status, college, year } = req.body;

        // Validation
        if (!name || !dob || !email || !whatsapp || !status) {
            return res.status(400).json({ error: 'All required fields must be filled' });
        }

        // Email validation (Gmail only)
        const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: 'Only Gmail addresses are allowed' });
        }

        // WhatsApp validation (Indian format)
        const whatsappRegex = /^[6-9]\d{9}$/;
        if (!whatsappRegex.test(whatsapp)) {
            return res.status(400).json({ error: 'Invalid WhatsApp number. Must be a valid Indian mobile number' });
        }

        // Student validation
        if (status === 'Student' && (!college || !year)) {
            return res.status(400).json({ error: 'College name and year are required for students' });
        }

        // Connect to MongoDB
        const client = await clientPromise;
        const db = client.db('webinar_platform');
        const collection = db.collection('registrations');

        // Check for duplicate email
        const existingRegistration = await collection.findOne({ email: email.toLowerCase() });
        if (existingRegistration) {
            return res.status(409).json({ error: 'This email is already registered' });
        }

        // Check seat availability (limit to 100 seats)
        const totalRegistrations = await collection.countDocuments();
        if (totalRegistrations >= 100) {
            return res.status(400).json({ error: 'Sorry, all seats are full!' });
        }

        // Insert registration
        const registration = {
            name,
            dob,
            email: email.toLowerCase(),
            whatsapp,
            status,
            college: status === 'Student' ? college : null,
            year: status === 'Student' ? year : null,
            createdAt: new Date(),
        };

        await collection.insertOne(registration);

        return res.status(201).json({
            success: true,
            message: 'Registration successful!',
            data: {
                name,
                email,
            },
        });
    } catch (error) {
        console.error('Registration error:', error);
        return res.status(500).json({ error: 'Internal server error. Please try again.' });
    }
}
