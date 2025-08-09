import ratelimit  from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try {
        const key = req.ip + req.path; // or use req.params.userId for user-based limit
        //here we are using the key to limit the rate of requests
        // in a real-world-app you'd like to put the userId or ipAddress as your key   
        const {success} = await ratelimit.limit("my-rate-limit");
        if(!success) {
            return res.status(429).json({message: "Too many requests, please try again later."});
        }
        next();
    } catch (error) {
        console.group("Rate Limit Error", error);
        next(error);
    }
}
export default rateLimiter;