import mongoose, { Schema } from "mongoose";
const ObjectId = mongoose.Types.ObjectId;
mongoose.connect("mongodb://localhost:27017/brainly");
const UserSchema = new Schema({
    username: { type: String },
    password: String
});
export const UserModel = mongoose.model("User", UserSchema);
const contenttype = ['audio', 'video', 'image', 'article', 'youtube'];
const ContentSchema = new Schema({
    link: { type: String, require: true },
    source: { type: String, enum: contenttype, require: true },
    title: { type: String, require: true },
    tag: [{ type: ObjectId, ref: 'Tag' }],
    userId: { type: ObjectId, ref: 'User', require: true }
});
export const ContentModel = mongoose.model("Content", ContentSchema);
const LinkSchema = new Schema({
    hash: String,
    userId: { type: ObjectId, ref: "User", require: true, unique: true }
});
export const LinkModel = mongoose.model("Share", LinkSchema);
//# sourceMappingURL=db.js.map