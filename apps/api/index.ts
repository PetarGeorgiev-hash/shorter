import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
const app: Express = express();
const port = process.env.PORT || 3000;
const appName = process.env.APP_NAME || "api";

app.use(
  cors({
    origin: "http://localhost",
  })
);

app.get("/api", (req: Request, res: Response) => {
  res.send(`Hello World! from ${appName}`);
});

app.get("/api/health", (_, res) => {
  res.json({
    ok: true,
    app: appName,
  });
});

app.listen(port, () => {
  console.log(`Server ${appName} is running on port ${port}`);
});
