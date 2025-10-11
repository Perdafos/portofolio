# Use Node.js LTS version as the base image
FROM node:20-bullseye-slim

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
# Clean install for production
RUN npm clean-install

# Copy project files
COPY . .

# Build the project
RUN npm run build

# Expose port 8080
EXPOSE 8080

# Start the preview server
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "8000"]
