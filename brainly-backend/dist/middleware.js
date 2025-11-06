import { JWT_SECRET } from "./config.js";
import jwt from "jsonwebtoken";
export const usermiddleware = (req, res, next) => {
    const header = req.headers["authorization"];
    const decoded = jwt.verify(header, JWT_SECRET);
    if (decoded) {
        // @ts-ignore
        req.userId = decoded.id;
        next();
    }
    else {
        res.status(403).json({
            message: "you are not logged in"
        });
    }
};
//# sourceMappingURL=middleware.js.map