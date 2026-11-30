
import { createRemoteJWKSet } from 'jose';

const issuer = process.env.KEYCLOAK_ISSUER;

export const keycloakConfig = {
    issuer,
    audience: process.env.KEYCLOAK_AUDIENCE,

    jwks: createRemoteJWKSet(
        new URL(
            `${issuer}/protocol/openid-connect/certs`
        )
    )
};
