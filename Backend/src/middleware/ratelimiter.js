import ratelimit from "../config/upstash.js"

const rateLimiter= async (req,res,next)=>{
    try {
        const {success} =await ratelimit.limit("my-key-limit");

        if(!success){
            return res.status(429).json({message :"too many request,try again later"
            })
        }
        next()

        
    } catch (error) {
        console.log("ratelimiter error");
        next(error).json({message:"too many request"});
        
    }

}
export default rateLimiter