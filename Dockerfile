# Step 1: Use a Node.js 18 base image
FROM node:18

# Step 2: Set working directory inside the container
WORKDIR /app

# Step 3: Copy the package.json and package-lock.json
COPY package*.json ./

# Step 4: Set environment variable to skip postinstall
ENV npm_config_ignore_scripts=true

# Step 5: Install dependencies
RUN npm install


COPY public /app/public


# Step 6: Copy the rest of the application code
COPY . .

# Step 7: Build the Next.js app
RUN npm run build

# Step 8: Expose the port that the app runs on
EXPOSE 3002

# Step 9: Command to start the app
CMD ["npm", "run", "start"]
