# Use official Node.js LTS Alpine
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install only production dependencies
RUN npm install --production

# Copy application code
COPY . .

# Expose port (match your .env PORT or default)
EXPOSE 8000

# Set NODE_ENV to production by default
ENV NODE_ENV=production

# Start the server
CMD ["node", "server.js"]
