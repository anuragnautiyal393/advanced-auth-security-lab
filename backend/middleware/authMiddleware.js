
import jwt from 'jsonwebtoken';

const requireAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    const bearerToken = authHeader?.startsWith('Bearer ')
        ? authHeader.split(' ')[1]
        : null;

    const cookieToken = req.cookies?.jwt;

    const token = bearerToken || cookieToken;

    if (!token) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decodedToken) => {
        if (err) {
            return res.status(401).json({
                message: 'Invalid or expired token'
            });
        }

        req.userId = decodedToken.id;
        next();
    });
};

export default {
    requireAuth
};
