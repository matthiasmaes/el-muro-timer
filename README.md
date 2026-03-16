# How long since Jonas did not talk about el muro

Simple web app that shows a shared counter titled:

> How long since Jonas did not talk about el muro

The timer can be reset with a button and the timestamp is stored on the server, so it persists across page refreshes and browser sessions (as long as the server container keeps its data).

## Local development (without Docker)

1. Install Node.js 18+ (Node 20 recommended).
2. From the project folder, install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. Open the app in your browser:

   ```text
   http://localhost:3000
   ```

## Running with Docker

1. Build the image:

   ```bash
   docker build -t the-wall-counter .
   ```

2. Run the container:

   ```bash
   docker run -d -p 3000:3000 --name the-wall-counter the-wall-counter
   ```

3. Open the app at:

   ```text
   http://localhost:3000
   ```

The last-reset timestamp is stored in `data.json` inside the container. If you want that to persist even when recreating containers, mount a volume:

```bash
docker run -d -p 3000:3000 \
  -v /absolute/path/on/host/data.json:/app/data.json \
  --name the-wall-counter the-wall-counter
```

