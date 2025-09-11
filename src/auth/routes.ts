import { Router } from 'express'
import bcrypt from 'bcrypt'
import jwt, { SignOptions } from 'jsonwebtoken'
import prisma from '../prisma/prisma'
import dotenv from 'dotenv'

dotenv.config()

const router = Router()

const jwtOptions: SignOptions = {
  expiresIn: '1d'
}

// Registro
router.post('/register', async (req, res) => {
  const { email, password, role, name } = req.body
  if (!email || !password) {
    return res.status(400).json({ error: 'Email y password requeridos' })
  }

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    return res.status(409).json({ error: 'Usuario ya registrado' })
  }

  const hashed = await bcrypt.hash(password, 10)

  const user = await prisma.user.create({
    data: {
      email,
      password: hashed,
      role: role ?? 'USER',
      name
    }
  })

  res.status(201).json({ message: 'Usuario creado', user: { id: user.id, email: user.email } })
})

//Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body
  const user = await prisma.user.findUnique({ where: { email } })

  if (!user) {
    return res.status(401).json({ error: 'Credenciales incorrectas' })
  }

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) {
    return res.status(401).json({ error: 'Credenciales incorrectas' })
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET || 'default_secret',
    jwtOptions
  )

  res.json({ access_token: token, user: { id: user.id, email: user.email, name: user.name, role: user.role} })
})

export default router