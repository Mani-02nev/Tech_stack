import clientPromise from './lib/mongodb.js';

export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const client = await clientPromise;
        const db = client.db('webinar_platform');
        const collection = db.collection('registrations');

        const totalRegistrations = await collection.countDocuments();
        const totalSeats = 100;
        const availableSeats = totalSeats - totalRegistrations;

        return res.status(200).json({
            totalSeats,
            registeredSeats: totalRegistrations,
            availableSeats: availableSeats > 0 ? availableSeats : 0,
            isFull: availableSeats <= 0,
        });
    } catch (error) {
        console.error('Seats check error:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}
