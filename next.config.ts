import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    MONGODB_URL: process.env.MONGODB_URL,
  },
    images:{
      remotePatterns:[
        
          {hostname:"lh3.googleusercontent.com"},
          {hostname:"images.unsplash.com"},
          {hostname:"plus.unsplash.com"},
          {hostname:"res.cloudinary.com" }
      ]
    }
  
};

export default nextConfig;
