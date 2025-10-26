import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import cookieParser from 'cookie-parser'
import { router } from './routes/index.js'

const port = process.env.PORT || 3001
const app = express()
app.use(cookieParser())
app.use(express.json())
app.use(
	cors({
		origin: 'http://localhost:5173',
		credentials: true,
		methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
		allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'],
	}),
)

app.use(express.static('D:/+JS+/React/Blog/dist/'))
app.use('/', router)

mongoose
	.connect(process.env.DB_CONNECTION_STRING)
	.then(() => {
		app.listen(port, () => {
			console.log(`Server running on http://localhost:${port}`)
		})
	})
	.catch((err) => console.error(err))
