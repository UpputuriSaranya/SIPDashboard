import jwt from 'jsonwebtoken';

const secret: string = process.env.JWT_SECRET || "edchbelwvhidbhieyfrwiugvfbyvrwiuhFSclzknq";

export function signJwt(payload: string | object | Buffer): string | undefined {
    try {
        const token = jwt.sign(payload, secret, { expiresIn: '1h' });
        return token;
    } catch (err) {
        console.error(err);
        return undefined;
    }
}

export function verifyJwt(token: string): any {
    try {
        const payload = jwt.verify(token, secret);
        return payload;
    } catch (err) {
        console.error(err);
        return null;
    }
}