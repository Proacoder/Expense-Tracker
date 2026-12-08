
# Use Node.js 24
FROM node:26-alpine

# Set the working directory
WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY src ./src

# Expose the application port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
