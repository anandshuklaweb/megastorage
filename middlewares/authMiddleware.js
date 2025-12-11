import Session from "../models/sessionModel.js";
import User from "../models/userModel.js";

// Middleware to check if user is authenticated
export default async function checkAuth(req, res, next) {
  const { sid } = req.signedCookies;

  if (!sid) {
    res.clearCookie("sid");
    return res.status(401).json({ error: "Not logged in!" });
  }

  const session = await Session.findById(sid);

  if (!session) {
    res.clearCookie("sid");

    return res.status(401).json({ error: "Not logged in!" });
  }

  const user = await User.findOne({ _id: session.userId }).lean();

  if (!user) {
    res.clearCookie("sid");

    return res.status(401).json({ error: "Not logged in!" });
  }

  req.user = user;

  next();
}
