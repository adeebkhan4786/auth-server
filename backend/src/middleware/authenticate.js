
import { jwtVerify, decodeJwt } from 'jose';
import { keycloakConfig } from '../config/keycloak.js';

export const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Access token is required'
            });
        }

        const token = authHeader.split(' ')[1];

        // const decodedToken = decodeJwt(token);

        // console.log("JWT AUDIENCE:", decodedToken.aud);
        // console.log("JWT ISSUER:", decodedToken.iss);
        // console.log("JWT PAYLOAD:", decodedToken);

        // Verify JWT signature and claims
        const { payload } = await jwtVerify(
            token,
            keycloakConfig.jwks,
            {
                issuer: keycloakConfig.issuer,
                audience: keycloakConfig.audience,
                algorithms: ['RS256']
            }
        );

        // Attach authenticated user to request
        req.user = {
            id: payload.sub,
            username: payload.preferred_username,
            email: payload.email,
            roles: payload.realm_access?.roles || []
        };

        next();

    } catch (error) {
        console.error('Authentication error:', error.message);

        return res.status(401).json({
            success: false,
            message: 'Invalid or expired access token'
        });
    }
};
