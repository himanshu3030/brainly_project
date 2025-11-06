import express from "express";
import { ContentModel, LinkModel, UserModel } from "./db.js";
import Jwt from "jsonwebtoken";
const app = express();
import { JWT_SECRET } from "./config.js";
import { usermiddleware } from "./middleware.js";
import { random } from "./utilities.js";
import cors from 'cors';
app.use(cors());
app.use(express.json());
app.post("/api/v1/signup", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    try {
        await UserModel.create({
            username: username,
            password: password
        });
        res.json({
            message: "you are signed up"
        });
    }
    catch (e) {
        res.status(411).json({
            message: "dublicate user name",
        });
    }
});
app.post("/api/v1/signin", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const UserExist = await UserModel.findOne({
        username,
        password
    });
    if (UserExist) {
        const token = Jwt.sign({
            id: UserExist._id
        }, JWT_SECRET);
        res.json({
            username: UserExist?.username,
            password: UserExist?.password,
            message: "you are signed in",
            token: token
        });
    }
    else {
        res.status(403).json({
            message: "Invalide username or password"
        });
    }
});
app.post("/api/v1/addcontent", usermiddleware, async (req, res) => {
    const title = req.body.title;
    const link = req.body.link;
    const source = req.body.source;
    await ContentModel.create({
        title: title,
        link: link,
        source: source,
        // @ts-ignore
        userId: req.userId,
    });
    res.json({
        message: "content added"
    });
});
app.get("/api/v1/contents", usermiddleware, async (req, res) => {
    // @ts-ignore
    const userId = req.userId;
    const content = await ContentModel.findOne({
        userId: userId
    }).populate("userId", "username");
    res.json({
        content
    });
});
app.delete("/api/v1/content", usermiddleware, async (req, res) => {
    const contentId = req.body.contentId;
    await ContentModel.deleteOne({
        contentId: contentId,
        // @ts-ignore
        userId: req.userId
    });
    res.json({
        message: "content Deleted"
    });
});
app.post("/api/v1/share", usermiddleware, async (req, res) => {
    const share = req.body.share;
    try {
        if (share) {
            const existingLink = await LinkModel.findOne({
                // @ts-ignore
                userId: req.userId
            });
            if (existingLink) {
                res.json({
                    hash: existingLink.hash
                });
            }
            const hash = random(10);
            await LinkModel.create({
                hash: hash,
                // @ts-ignore
                userId: req.userId
            });
            res.json({
                message: "Updated shared Link",
                hash
            });
        }
        else {
            await LinkModel.deleteOne({
                // @ts-ignore
                userId: req.userId
            });
            res.json({
                message: "Link removed"
            });
        }
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Something went wrong"
        });
    }
});
app.get("/api/v1/:shareLink", async (req, res) => {
    const hash = req.params.shareLink;
    const link = await LinkModel.findOne({
        hash
    });
    if (!link) {
        res.status(411).json({
            message: "Invalid Link"
        });
    }
    const content = await ContentModel.find({
        userId: link?.userId
    });
    const user = await UserModel.findOne({
        _id: link?.userId
    });
    if (!content) {
        return res.status(411).json({
            msg: "content not found"
        });
    }
    if (!user) {
        return res.status(411).json({
            msg: "User not found",
            content
        });
    }
    res.json({
        username: user.username,
        content
    });
});
app.listen(3000, () => {
    console.log("listning to port 3000");
});
//# sourceMappingURL=index.js.map