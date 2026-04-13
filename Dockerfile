FROM node:18 AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install

COPY . .
RUN npm run build --configuration FoodOrderingPlatform.Client

# Stage 2: Serve with simple server
FROM node:18

WORKDIR /app

RUN npm install -g serve

COPY --from=build /app/dist/food-ordering-platform.client/browser ./dist

EXPOSE 80

CMD ["serve", "-s", "dist", "-l", "80"]